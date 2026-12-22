/**
 * Wiring of the test page /aesthetik/nacht/handy/ (night round N7): the frames
 * around the drafts, the switches of a stage and the buttons that wind the
 * clock of the drafts forward. The drafts themselves bring their own scripts.
 */
import type { PageInitCleanup } from '../../../lib/pageInit';
import { whenOf, windForward, woundMinutes, now, onClock } from './clock';
import { FRAME_BASE_CSS, THUMB_BAR_VARIANTS, type ThumbBarVariant } from './thumbBar';

const LANDSCAPE_WIDTH = 844;
const STYLE_ID = 'n7-frame-style';

/** A lying frame is laid out at 844 px and scaled to the room it has. */
function fitLandscape(phone: HTMLElement): () => void {
  const room = phone.querySelector<HTMLElement>('.phone__room');
  if (!room) return () => {};
  const fit = () =>
    phone.style.setProperty('--n7-scale', String(Math.min(1, room.clientWidth / LANDSCAPE_WIDTH)));
  const observer = new ResizeObserver(fit);
  observer.observe(room);
  fit();
  return () => observer.disconnect();
}

/** Writes a style sheet into a framed page of the site, now and after each of its page changes. */
function styleFrame(frame: HTMLIFrameElement, css: () => string, signal: AbortSignal) {
  const wired = new WeakSet<Document>();
  const paint = () => {
    const framed = frame.contentDocument;
    if (!framed?.head) return;
    let style = framed.getElementById(STYLE_ID);
    if (!style) {
      style = framed.createElement('style');
      style.id = STYLE_ID;
      framed.head.append(style);
    }
    style.textContent = css();
    if (!wired.has(framed)) {
      wired.add(framed);
      // The site swaps its pages without a reload; the swap drops foreign styles from the head.
      framed.addEventListener('astro:after-swap', paint);
    }
  };
  frame.addEventListener('load', paint, { signal });
  paint();
  return paint;
}

/** Scrolls a framed recipe page to a step of its work plan, once it has loaded. */
function scrollFrameToStep(frame: HTMLIFrameElement, signal: AbortSignal) {
  const step = frame.dataset.n7Step;
  if (!step) return;
  const scroll = () => {
    const framed = frame.contentDocument;
    const cell = Array.from(
      framed?.querySelectorAll<HTMLElement>('.work-plan__table:not([hidden]) .work-plan__number') ??
        [],
    ).find((candidate) => candidate.textContent?.trim() === step);
    if (!cell || !frame.contentWindow) return;
    const top = cell.getBoundingClientRect().top + frame.contentWindow.scrollY;
    frame.contentWindow.scrollTo({ top: top - 72, behavior: 'instant' });
  };
  frame.addEventListener('load', scroll, { signal });
  if (frame.contentDocument?.readyState === 'complete') scroll();
}

export function initPhonePage(page: HTMLElement): PageInitCleanup {
  const listeners = new AbortController();
  const { signal } = listeners;
  const cleanups: (() => void)[] = [];

  for (const phone of page.querySelectorAll<HTMLElement>('[data-orientation="landscape"]')) {
    cleanups.push(fitLandscape(phone));
  }

  // Every framed real page: no scrollbar. The frame of N7-03 also gets its variant.
  for (const frame of page.querySelectorAll<HTMLIFrameElement>('[data-n7-phone] iframe')) {
    const stage = frame.closest<HTMLElement>('[data-n7-stage]');
    scrollFrameToStep(frame, signal);
    const isThumbBar = frame.closest('[data-n7-thumb-bar]') !== null;
    const variant = () =>
      (stage?.querySelector<HTMLInputElement>('input[name="n7-thumb-bar"]:checked')?.value ??
        'a') as ThumbBarVariant;
    const paint = styleFrame(
      frame,
      () => FRAME_BASE_CSS + (isThumbBar ? THUMB_BAR_VARIANTS[variant()].css : ''),
      signal,
    );
    if (isThumbBar) {
      stage?.addEventListener(
        'change',
        (event) => {
          if ((event.target as HTMLInputElement).name === 'n7-thumb-bar') paint();
        },
        { signal },
      );
    }
  }

  // A switch above a draft: writes its value on the draft (e.g. the kind of clock).
  page.addEventListener(
    'change',
    (event) => {
      const input = event.target as HTMLInputElement;
      const target = input.dataset.n7Sets;
      if (!target) return;
      const stage = input.closest<HTMLElement>('[data-n7-stage]');
      const [selector, attribute] = target.split('@');
      stage?.querySelector<HTMLElement>(selector)?.setAttribute(attribute, input.value);
    },
    { signal },
  );

  // On a phone one frame shows at a time: the draft, or the page of today.
  page.addEventListener(
    'click',
    (event) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>('[data-n7-show]');
      const stage = button?.closest<HTMLElement>('[data-n7-stage]');
      if (!button || !stage) return;
      stage.dataset.show = button.dataset.n7Show;
      for (const other of stage.querySelectorAll<HTMLButtonElement>('[data-n7-show]')) {
        other.setAttribute('aria-pressed', String(other === button));
      }
    },
    { signal },
  );

  // Winding the clock of the drafts forward.
  const readouts = page.querySelectorAll<HTMLElement>('[data-n7-clock-now]');
  const showClock = () => {
    const wound = woundMinutes();
    for (const readout of readouts) {
      readout.textContent =
        wound === 0
          ? `echte zeit, ${whenOf(now())}`
          : `vorgespult auf ${whenOf(now(), Date.now())}`;
    }
  };
  page.addEventListener(
    'click',
    (event) => {
      const button = (event.target as HTMLElement).closest<HTMLElement>('[data-n7-wind]');
      if (button) windForward(Number(button.dataset.n7Wind));
    },
    { signal },
  );
  cleanups.push(onClock(showClock));
  showClock();

  return () => {
    listeners.abort();
    windForward(0);
    cleanups.forEach((cleanup) => cleanup());
  };
}
