/**
 * Blue page wipe (SPEC §7, Motion3-Seitenwechsel "a"): an accent panel with
 * halftone-dot edges (same dot recipe as the reveal sweep band) slides over
 * the viewport (420ms), the page swaps behind it, then the panel leaves
 * (500ms), ~920ms in total. Back navigation mirrors the direction.
 *
 * Transform-only (translateX of one GPU layer), easing is the site's
 * `--ease-sweep` token (read from CSS, shared with the reveal sweep).
 *
 * The panel is a child of <html>, which Astro's swap leaves untouched, so it
 * survives the DOM swap. The loader of the navigation waits for the cover
 * animation. After the swap the page stays covered until it is ready (fonts
 * loaded, first-viewport images decoded, two frames painted); meanwhile
 * `wipe-hold` on <html> keeps the new page's reveal sweeps paused, so they
 * start together with the uncover instead of running unseen under the panel.
 * Reduced motion: nothing is shown, navigation is instant.
 *
 * Task 5.3b: when localStorage `ph4-transition` names one of three
 * alternatives (set by `?transition=<name>` or /test/transitions/), the
 * lazily imported src/lib/pageVariants.ts handles the navigation instead.
 * Unset (the default) = this wipe, and the variant code is never loaded.
 */
import { REDUCED_MOTION_QUERY } from './pageInit';

const COVER_MS = 420;
const UNCOVER_MS = 500;
/** A navigation started mid-wipe finishes the cover in at least this long. */
const MIN_RECOVER_MS = 160;
/** Fallback if the `--ease-sweep` token is missing. */
const FALLBACK_EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
/** Waiting for fonts/images under the cover never takes longer than this. */
const READY_TIMEOUT_MS = 800;
/** The panel never stays up longer than this, whatever happens to a navigation. */
const FAILSAFE_MS = 6000;
/** Set on <html> while the covered new page waits; reveals stay paused (transition.css). */
const HOLD_CLASS = 'wipe-hold';

export const WIPE_PANEL_CLASS = 'page-wipe';

export const TRANSITION_STORAGE_KEY = 'ph4-transition';
export const TRANSITION_VARIANTS = ['blatt', 'schriftfeld', 'schalung'] as const;
export type TransitionVariant = (typeof TRANSITION_VARIANTS)[number];

type VariantModule = typeof import('./pageVariants');
let variantModule: VariantModule | undefined;

/** The chosen variant, or undefined for the default blue wipe. */
export function getTransitionVariant(): TransitionVariant | undefined {
  try {
    const value = localStorage.getItem(TRANSITION_STORAGE_KEY);
    return TRANSITION_VARIANTS.find((name) => name === value);
  } catch {
    return undefined;
  }
}

/** Stores the choice (undefined = default wipe) and preloads the variant code. */
export async function setTransitionVariant(name?: TransitionVariant): Promise<void> {
  try {
    if (name) localStorage.setItem(TRANSITION_STORAGE_KEY, name);
    else localStorage.removeItem(TRANSITION_STORAGE_KEY);
  } catch {
    // Storage blocked: the default wipe stays.
  }
  if (name) variantModule = await import('./pageVariants');
}

// `?transition=<name>` sets the key (`wipe` or `standard` clears it).
const requested = new URLSearchParams(location.search).get('transition');
if (requested) {
  void setTransitionVariant(TRANSITION_VARIANTS.find((name) => name === requested));
} else if (getTransitionVariant()) {
  void setTransitionVariant(getTransitionVariant());
}

/** Module state of the single wipe panel. */
const wipe: {
  panel?: HTMLElement;
  covered: boolean;
  backward: boolean;
  /** Bumped per navigation so a stale uncover never runs. */
  run: number;
  failsafe?: number;
} = { covered: false, backward: false, run: 0 };

/** Read at navigation time so a changed OS setting applies without reload. */
const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;

const easing = () =>
  getComputedStyle(document.documentElement).getPropertyValue('--ease-sweep').trim() ||
  FALLBACK_EASE;

function getPanel(): HTMLElement {
  if (!wipe.panel?.isConnected) {
    wipe.panel = document.createElement('div');
    wipe.panel.className = WIPE_PANEL_CLASS;
    wipe.panel.setAttribute('aria-hidden', 'true');
    document.documentElement.append(wipe.panel);
  }
  return wipe.panel;
}

function hide() {
  window.clearTimeout(wipe.failsafe);
  wipe.covered = false;
  wipe.run++;
  document.documentElement.classList.remove(HOLD_CLASS);
  if (!wipe.panel) return;
  wipe.panel.getAnimations().forEach((animation) => animation.cancel());
  wipe.panel.style.visibility = 'hidden';
  wipe.panel.style.willChange = '';
}

/** Off-screen resting positions; `side` -1 = left of the viewport, 1 = right. */
const offscreen = (side: -1 | 1) => `translateX(calc(${side * 100}% + ${side} * var(--wipe-edge)))`;

function slide(element: HTMLElement, from: string, to: string, duration: number) {
  return element.animate([{ transform: from }, { transform: to }], {
    duration,
    easing: easing(),
    fill: 'forwards',
  });
}

/** Current horizontal offset of the panel in px (null when hidden or never shown). */
function currentOffset(element: HTMLElement): number | null {
  const style = getComputedStyle(element);
  if (style.visibility === 'hidden') return null;
  return new DOMMatrixReadOnly(style.transform).e;
}

const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/** The swapped-in page is painted with its fonts and first-viewport images. */
async function pageReady() {
  const images = Array.from(document.images).filter((image) => {
    const box = image.getBoundingClientRect();
    return box.bottom > 0 && box.top < window.innerHeight && !image.complete;
  });
  const settled = Promise.allSettled([
    document.fonts.ready,
    ...images.map((image) => image.decode()),
  ]);
  await nextFrame();
  await Promise.race([settled, new Promise((resolve) => setTimeout(resolve, READY_TIMEOUT_MS))]);
  await nextFrame();
}

document.addEventListener('astro:before-preparation', (event) => {
  if (prefersReducedMotion()) return;
  const variant = getTransitionVariant();
  if (variant && variantModule) {
    hide();
    variantModule.coverWithVariant(variant, event);
    return;
  }
  const element = getPanel();
  // A navigation started mid-wipe continues from where the panel is now: it
  // finishes the cover (or slides back in if it was already leaving).
  const offset = currentOffset(element);
  hide();
  wipe.backward = event.direction === 'back';
  const side = wipe.backward ? 1 : -1;
  const travel = window.innerWidth;
  const from = offset === null ? offscreen(side) : `translateX(${offset}px)`;
  const duration =
    offset === null
      ? COVER_MS
      : Math.max(MIN_RECOVER_MS, COVER_MS * Math.min(1, Math.abs(offset) / travel));
  element.style.visibility = 'visible';
  element.style.willChange = 'transform';
  const cover = slide(element, from, 'translateX(0)', duration);
  wipe.covered = true;
  wipe.failsafe = window.setTimeout(hide, FAILSAFE_MS);
  const load = event.loader;
  event.loader = async () => {
    try {
      await Promise.all([load(), cover.finished.catch(() => undefined)]);
    } catch (error) {
      // A failed navigation must not leave the panel covering the page.
      hide();
      throw error;
    }
  };
});

// The swap replaces <html>'s attributes: hold the new page's reveals again.
document.addEventListener('astro:after-swap', () => {
  if (wipe.covered) document.documentElement.classList.add(HOLD_CLASS);
});

document.addEventListener('astro:page-load', async () => {
  if (variantModule?.isVariantActive()) {
    variantModule.uncoverVariant();
    return;
  }
  const element = wipe.panel;
  if (!wipe.covered || !element) return;
  const run = wipe.run;
  await pageReady();
  if (run !== wipe.run || !wipe.covered) return; // another navigation took over
  document.documentElement.classList.remove(HOLD_CLASS);
  const side = wipe.backward ? -1 : 1;
  slide(element, 'translateX(0)', offscreen(side), UNCOVER_MS).finished.then(
    () => {
      if (run === wipe.run) hide();
    },
    () => undefined,
  );
});
