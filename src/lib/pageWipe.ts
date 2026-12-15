/**
 * Blue page wipe (SPEC §7, Motion3-Seitenwechsel "a"): an accent panel
 * covers the viewport (scaleX 0 → 1 from the left, 420ms), the page swaps
 * behind it, then it uncovers towards the right (420ms), ~920ms in total.
 * Back navigation mirrors the direction.
 *
 * The panel is a child of <html>, which Astro's swap leaves untouched, so it
 * survives the DOM swap. The loader of the navigation waits for the cover
 * animation; the uncover starts on `astro:page-load`. Reduced motion:
 * nothing is shown, navigation is instant.
 */
import { REDUCED_MOTION_QUERY } from './pageInit';

const COVER_MS = 420;
const HOLD_MS = 80;
const UNCOVER_MS = 420;
const EASE = 'cubic-bezier(0.7, 0, 0.2, 1)'; // Motion3 wipe curve
/** The panel never stays up longer than this, whatever happens to a navigation. */
const FAILSAFE_MS = 6000;

export const WIPE_PANEL_CLASS = 'page-wipe';

const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
let panel: HTMLElement | undefined;
let covered = false;
let backward = false;
let failsafe: number | undefined;
let uncoverTimer: number | undefined;

function getPanel(): HTMLElement {
  if (!panel?.isConnected) {
    panel = document.createElement('div');
    panel.className = WIPE_PANEL_CLASS;
    panel.setAttribute('aria-hidden', 'true');
    document.documentElement.append(panel);
  }
  return panel;
}

function hide() {
  window.clearTimeout(failsafe);
  window.clearTimeout(uncoverTimer);
  covered = false;
  if (!panel) return;
  panel.getAnimations().forEach((animation) => animation.cancel());
  panel.style.visibility = 'hidden';
}

function sweep(element: HTMLElement, from: number, to: number, duration: number) {
  return element.animate([{ transform: `scaleX(${from})` }, { transform: `scaleX(${to})` }], {
    duration,
    easing: EASE,
    fill: 'forwards',
  });
}

document.addEventListener('astro:before-preparation', (event) => {
  if (reducedMotion.matches) return;
  hide();
  backward = event.direction === 'back';
  const element = getPanel();
  element.style.visibility = 'visible';
  element.style.transformOrigin = backward ? 'right' : 'left';
  const cover = sweep(element, 0, 1, COVER_MS);
  covered = true;
  failsafe = window.setTimeout(hide, FAILSAFE_MS);
  const load = event.loader;
  event.loader = async () => {
    await Promise.all([load(), cover.finished.catch(() => undefined)]);
  };
});

document.addEventListener('astro:page-load', () => {
  if (!covered || !panel) return;
  const element = panel;
  uncoverTimer = window.setTimeout(() => {
    element.style.transformOrigin = backward ? 'left' : 'right';
    sweep(element, 1, 0, UNCOVER_MS).finished.then(hide, () => undefined);
  }, HOLD_MS);
});
