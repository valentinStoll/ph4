/**
 * The stage of test page /aesthetik/nacht/gesamtbild/: the real pages in two
 * frames, today on the left and the chosen version on the right, scrolling
 * together. On narrow screens and in the view "ganze breite" one frame shows
 * the chosen version. The versions come from ./compose.ts.
 */
import { composeVersion, type ComposeConfig, type VersionKey } from './compose';

export type StagePage = 'start' | 'rezept' | 'starter' | 'mehl';
type StageMode = 'laptop' | 'handy' | 'voll';

export interface StageConfig extends ComposeConfig {
  pages: Record<StagePage, string>;
  labels: Record<VersionKey, string>;
}

/** Width of a framed laptop page, in CSS px. */
const LAPTOP_WIDTH = 1280;
/** Below this width of the screen the stage shows one frame only. */
const TWO_FRAMES_FROM = 900;

export function startStage(stage: HTMLElement): () => void {
  const config = JSON.parse(stage.dataset.config ?? '{}') as StageConfig;
  const todayFrame = stage.querySelector<HTMLIFrameElement>('[data-gb-iframe="today"]');
  const versionFrame = stage.querySelector<HTMLIFrameElement>('[data-gb-iframe="version"]');
  const frames = stage.querySelector<HTMLElement>('[data-gb-frames]');
  const versionLabel = stage.querySelector<HTMLElement>('[data-gb-version-label]');
  if (!todayFrame || !versionFrame || !frames || !versionLabel) return () => {};

  let pageKey: StagePage = 'start';
  let wantedMode: StageMode = 'laptop';
  let version: VersionKey = 'next';
  const wired = new WeakSet<Document>();
  const controller = new AbortController();
  const { signal } = controller;

  const mode = (): StageMode => (window.innerWidth < TWO_FRAMES_FROM ? 'voll' : wantedMode);
  const isShown = (frame: HTMLIFrameElement) =>
    getComputedStyle(frame.closest('[data-gb-frame]') ?? frame).display !== 'none';

  /** The frame "heute" never gets a version. */
  const paint = (frame: HTMLIFrameElement) => {
    const framed = frame.contentDocument;
    if (!framed?.body || framed.location.href === 'about:blank') return;
    composeVersion(framed, frame === todayFrame ? 'heute' : version, config);
  };

  /** Keeps the two frames at the same scroll position. */
  const followScroll = (frame: HTMLIFrameElement) => {
    const other = frame === todayFrame ? versionFrame : todayFrame;
    if (!isShown(frame) || !isShown(other) || frame.dataset.gbPage !== other.dataset.gbPage) return;
    const source = frame.contentWindow;
    const target = other.contentWindow;
    if (!source || !target) return;
    // The versions differ in height: at the end of one page the other shows its end too.
    const end = (view: Window) => view.document.documentElement.scrollHeight - view.innerHeight;
    const wanted = source.scrollY >= end(source) - 1 ? end(target) : source.scrollY;
    if (Math.abs(target.scrollY - wanted) > 1) target.scrollTo(0, wanted);
  };

  /** A framed page loaded: paint it, and paint again after each of its own page changes. */
  const wire = (frame: HTMLIFrameElement) => {
    const framed = frame.contentDocument;
    if (!framed?.body || framed.location.href === 'about:blank') return;
    if (!wired.has(framed)) {
      wired.add(framed);
      // The site swaps its pages without a reload; the swap drops what this page added.
      framed.addEventListener('astro:page-load', () => paint(frame));
      frame.contentWindow?.addEventListener('scroll', () => followScroll(frame), {
        passive: true,
      });
    }
    paint(frame);
  };

  /** Loads the chosen page into a frame, only when the frame is on screen and shows another page. */
  const load = (frame: HTMLIFrameElement) => {
    if (!isShown(frame)) return;
    if (frame.dataset.gbPage === pageKey && frame.getAttribute('src')) return;
    frame.dataset.gbPage = pageKey;
    frame.setAttribute('src', config.pages[pageKey]);
  };

  /** Scale of the two laptop frames: 1280 px must fit the window of a frame. */
  const fit = () => {
    const windowBox = versionFrame.parentElement;
    if (!windowBox || mode() !== 'laptop') return;
    const scale = Math.min(1, windowBox.clientWidth / LAPTOP_WIDTH);
    const height = Math.round(Math.min(window.innerHeight * 0.8, 900 * scale));
    frames.style.setProperty('--gb-scale', scale.toFixed(4));
    frames.style.setProperty('--gb-window-height', `${height}px`);
  };

  const render = () => {
    stage.dataset.mode = mode();
    stage.dataset.page = pageKey;
    stage.dataset.version = version;
    versionLabel.textContent = config.labels[version];
    fit();
    load(versionFrame);
    load(todayFrame);
    paint(versionFrame);
    paint(todayFrame);
  };

  for (const frame of [todayFrame, versionFrame]) {
    frame.addEventListener('load', () => wire(frame), { signal });
  }
  versionFrame.dataset.gbPage = pageKey;

  stage.addEventListener(
    'change',
    (event) => {
      const input = event.target as HTMLInputElement;
      if (input.name === 'gb-page') pageKey = input.value as StagePage;
      if (input.name === 'gb-mode') wantedMode = input.value as StageMode;
      if (input.name === 'gb-version') version = input.value as VersionKey;
      render();
    },
    { signal },
  );

  window.addEventListener('resize', render, { signal });
  const windowBox = versionFrame.parentElement;
  const observer = new ResizeObserver(fit);
  if (windowBox) observer.observe(windowBox);
  signal.addEventListener('abort', () => observer.disconnect());

  wire(versionFrame);
  render();
  return () => controller.abort();
}
