/**
 * Shared wiring of the motion test page (night round, N5): every variant
 * frame (`[data-n5-variant]`, Variant.astro) shows its movement once when it
 * comes into view and again on its replay button. The page switch "ohne
 * bewegung" (`data-n5-still` on the root element) stands in for
 * `prefers-reduced-motion`, so the still alternative of every movement can be
 * seen without changing the system setting.
 */
import { REDUCED_MOTION_QUERY, type PageInitCleanup } from '../../../lib/pageInit';

const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
const STILL_EVENT = 'n5:still';
const REPLAY_EVENT = 'n5:replay';

/** True when nothing may move: the system setting or the switch of the page. */
export const isStill = () =>
  reducedMotion.matches || document.documentElement.dataset.n5Still === 'on';

/** Sets the switch of the page and tells every demo. */
export function setStill(still: boolean) {
  if (still) document.documentElement.dataset.n5Still = 'on';
  else delete document.documentElement.dataset.n5Still;
  document.dispatchEvent(new CustomEvent(STILL_EVENT));
}

/** Runs `onChange` whenever the switch or the system setting changes. */
export function onStillChange(onChange: () => void): PageInitCleanup {
  document.addEventListener(STILL_EVENT, onChange);
  reducedMotion.addEventListener('change', onChange);
  return () => {
    document.removeEventListener(STILL_EVENT, onChange);
    reducedMotion.removeEventListener('change', onChange);
  };
}

/** A token of the site as its value ("0.35s", "linear"). */
export const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

/** A duration token in milliseconds. */
export function tokenMs(name: string): number {
  const value = token(name);
  return value.endsWith('ms') ? parseFloat(value) : parseFloat(value) * 1000;
}

/**
 * Binds a demo to its variant frame: `show` runs once when most of the frame
 * is in view (after a short rest, so the eye is there first; not with
 * `auto: false`) and on every click on the replay button.
 */
export function bindDemo(
  element: HTMLElement,
  show: () => void,
  { auto = true }: { auto?: boolean } = {},
): PageInitCleanup {
  const frame = element.closest<HTMLElement>('[data-n5-variant]');
  if (!frame) return () => undefined;
  let timer: number | undefined;
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      timer = window.setTimeout(show, 500);
    },
    { threshold: 0.6 },
  );
  if (auto) observer.observe(element);
  const onReplay = () => {
    observer.disconnect();
    window.clearTimeout(timer);
    show();
  };
  frame.addEventListener(REPLAY_EVENT, onReplay);
  return () => {
    observer.disconnect();
    window.clearTimeout(timer);
    frame.removeEventListener(REPLAY_EVENT, onReplay);
  };
}

/** The replay button of a variant frame. */
export function initReplayButton(button: HTMLElement): PageInitCleanup {
  const onClick = () =>
    button
      .closest('[data-n5-variant]')
      ?.dispatchEvent(new CustomEvent(REPLAY_EVENT, { bubbles: false }));
  button.addEventListener('click', onClick);
  return () => button.removeEventListener('click', onClick);
}
