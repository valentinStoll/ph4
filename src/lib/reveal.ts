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

export const REVEAL_ARMED_CLASS = 'reveal-armed';
/** Set on <html> once this module ran; the head script's failsafe checks it. */
export const REVEAL_READY_ATTRIBUTE = 'data-reveal-ready';
/** Last animation of the sweep (band, see reveal.css); its end marks done. */
const FINAL_ANIMATION = 'reveal-band';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let observer: IntersectionObserver | undefined;

function motionAllowed(): boolean {
  return !reducedMotion.matches && document.documentElement.classList.contains(REVEAL_ARMED_CLASS);
}

function markDone(element: HTMLElement) {
  element.setAttribute('data-reveal-done', '');
}

function reveal(element: HTMLElement) {
  if (element.hasAttribute('data-revealed')) return;
  element.setAttribute('data-revealed', '');
  if (!motionAllowed()) {
    markDone(element);
    return;
  }
  const onEnd = (event: AnimationEvent) => {
    if (event.animationName !== FINAL_ANIMATION) return;
    element.removeEventListener('animationend', onEnd);
    markDone(element);
  };
  element.addEventListener('animationend', onEnd);
}

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer?.unobserve(entry.target);
        reveal(entry.target as HTMLElement);
      }
    },
    // Start when the heading is a little inside the viewport, not at the edge.
    { rootMargin: '0px 0px -10% 0px' },
  );
  return observer;
}

/**
 * Binds every not yet bound `[data-reveal]` element. Idempotent: safe to call
 * on first load and again on every `astro:page-load`.
 */
export function initReveal() {
  document.documentElement.setAttribute(REVEAL_READY_ATTRIBUTE, '');
  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal-bound])');
  for (const element of elements) {
    element.setAttribute('data-reveal-bound', '');
    if (!motionAllowed() || !('IntersectionObserver' in window)) {
      reveal(element);
    } else if (element.dataset.reveal === 'load') {
      // Next frame, so the hidden start state has been painted once.
      requestAnimationFrame(() => reveal(element));
    } else {
      getObserver().observe(element);
    }
  }
}
