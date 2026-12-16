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
 *
 * Task 5.3b: when localStorage `ph4-transition` names one of three
 * alternatives (set by `?transition=<name>` or /test/transitions/), the
 * lazily imported src/lib/pageVariants.ts handles the navigation instead.
 * Unset (the default) = this wipe, and the variant code is never loaded.
 */
import { REDUCED_MOTION_QUERY } from './pageInit';

const COVER_MS = 420;
const HOLD_MS = 80;
const UNCOVER_MS = 420;
const EASE = 'cubic-bezier(0.7, 0, 0.2, 1)'; // Motion3 wipe curve
/** The panel never stays up longer than this, whatever happens to a navigation. */
const FAILSAFE_MS = 6000;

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
  failsafe?: number;
  uncoverTimer?: number;
} = { covered: false, backward: false };

/** Read at navigation time so a changed OS setting applies without reload. */
const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;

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
  window.clearTimeout(wipe.uncoverTimer);
  wipe.covered = false;
  if (!wipe.panel) return;
  wipe.panel.getAnimations().forEach((animation) => animation.cancel());
  wipe.panel.style.visibility = 'hidden';
}

function sweep(element: HTMLElement, from: number, to: number, duration: number) {
  return element.animate([{ transform: `scaleX(${from})` }, { transform: `scaleX(${to})` }], {
    duration,
    easing: EASE,
    fill: 'forwards',
  });
}

/** Current horizontal scale of the panel (0 when hidden or never shown). */
function currentScale(element: HTMLElement): number {
  if (getComputedStyle(element).visibility === 'hidden') return 0;
  return new DOMMatrixReadOnly(getComputedStyle(element).transform).a;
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
  // A navigation started mid-wipe continues from where the panel is now.
  const startScale = currentScale(element);
  hide();
  wipe.backward = event.direction === 'back';
  element.style.visibility = 'visible';
  element.style.transformOrigin = wipe.backward ? 'right' : 'left';
  const cover = sweep(element, startScale, 1, COVER_MS);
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

document.addEventListener('astro:page-load', () => {
  if (variantModule?.isVariantActive()) {
    variantModule.uncoverVariant();
    return;
  }
  const element = wipe.panel;
  if (!wipe.covered || !element) return;
  wipe.uncoverTimer = window.setTimeout(() => {
    element.style.transformOrigin = wipe.backward ? 'left' : 'right';
    sweep(element, 1, 0, UNCOVER_MS).finished.then(hide, () => undefined);
  }, HOLD_MS);
});
