/**
 * Reveal motion (SPEC §7 "Fade & Sweep with dotted edge").
 *
 * Elements with `data-reveal="load"` reveal right after init, elements with
 * `data-reveal="enter"` once they enter the viewport (one shared
 * IntersectionObserver, unobserved after the first hit). Revealing sets
 * `data-revealed`; when the sweep has finished `data-reveal-done` is set and
 * every animation style is dropped (see src/styles/reveal.css).
 *
 * The hidden start state only applies while <html> has REVEAL_ARMED_CLASS,
 * which the inline head script in BaseLayout sets before first paint when
 * motion is allowed. Without JS or under reduced motion nothing is hidden.
 */
import { REDUCED_MOTION_QUERY, onEachPageLoad, type PageInitCleanup } from './pageInit';

export const REVEAL_ARMED_CLASS = 'reveal-armed';
/** Set on <html> once this module ran; the head script's failsafe checks it. */
export const REVEAL_READY_ATTRIBUTE = 'data-reveal-ready';
/** Last animation of the sweep (band, see reveal.css); its end marks done. */
const FINAL_ANIMATION = 'reveal-band';

const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
let observer: IntersectionObserver | undefined;

function motionAllowed(): boolean {
  return !reducedMotion.matches && document.documentElement.classList.contains(REVEAL_ARMED_CLASS);
}

function markDone(element: HTMLElement) {
  element.setAttribute('data-reveal-done', '');
}

/** Starts the reveal; returns a cleanup that drops the pending end listener. */
function reveal(element: HTMLElement): PageInitCleanup | void {
  if (element.hasAttribute('data-revealed')) return;
  element.setAttribute('data-revealed', '');
  if (!motionAllowed()) {
    markDone(element);
    return;
  }
  const onEnd = (event: AnimationEvent) => {
    if (event.animationName !== FINAL_ANIMATION) return;
    listeners.abort();
    markDone(element);
  };
  const listeners = new AbortController();
  element.addEventListener('animationend', onEnd, { signal: listeners.signal });
  return () => listeners.abort();
}

/** Cleanups of reveals started by the observer, per element. */
const revealCleanups = new WeakMap<Element, PageInitCleanup>();

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer?.unobserve(entry.target);
        const cleanup = reveal(entry.target as HTMLElement);
        if (cleanup) revealCleanups.set(entry.target, cleanup);
      }
    },
    // Start when the heading is a little inside the viewport, not at the edge.
    { rootMargin: '0px 0px -10% 0px' },
  );
  return observer;
}

/**
 * Whether the element lies wholly in the viewport right now. Such an element
 * reveals at once on load: the observer waits until a heading is a tenth of
 * the viewport inside, so a heading in the lowest tenth of the first screen
 * stayed blank until the first scroll (review HP S3, 2026-12-23: "Erst der
 * Starter" at 430 × 900).
 */
function isWhollyInView(element: HTMLElement): boolean {
  const box = element.getBoundingClientRect();
  return box.height > 0 && box.top >= 0 && box.bottom <= window.innerHeight;
}

/** Binds one `[data-reveal]` element; the cleanup stops pending work. */
function bindReveal(element: HTMLElement): PageInitCleanup | void {
  if (!motionAllowed() || !('IntersectionObserver' in window)) {
    return reveal(element);
  }
  if (element.dataset.reveal === 'load' || isWhollyInView(element)) {
    // Next frame, so the hidden start state has been painted once.
    let cleanup: PageInitCleanup | void;
    const frame = requestAnimationFrame(() => {
      cleanup = reveal(element);
    });
    return () => {
      cancelAnimationFrame(frame);
      cleanup?.();
    };
  }
  getObserver().observe(element);
  return () => {
    observer?.unobserve(element);
    revealCleanups.get(element)?.();
    revealCleanups.delete(element);
  };
}

/**
 * Binds every `[data-reveal]` element now and after every View Transitions
 * navigation (see onEachPageLoad). Call once per page.
 */
export function initReveal() {
  document.documentElement.setAttribute(REVEAL_READY_ATTRIBUTE, '');
  // The swap replaces <html>'s attributes (the head script does not run again):
  // arm and mark ready again before the new page paints.
  document.addEventListener('astro:after-swap', () => {
    const root = document.documentElement;
    if (!reducedMotion.matches) root.classList.add(REVEAL_ARMED_CLASS);
    root.setAttribute(REVEAL_READY_ATTRIBUTE, '');
  });
  onEachPageLoad('[data-reveal]', bindReveal);
}
