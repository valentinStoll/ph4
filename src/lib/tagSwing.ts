/**
 * The swing of the hang tag (src/components/ObjectTag.astro, aesthetics
 * 2307b). The CSS lets the tag go at load; this script
 *   - holds the release of a tag until half of it is in view (the copy of the
 *     tag further down the page on phones starts when it is scrolled to),
 *   - marks the rest after the release (`data-tag-swing="rest"`), so the end
 *     of a nudge never starts the release again,
 *   - nudges the resting tag once more when a pointer comes onto it or it is
 *     tapped (`data-tag-swing="nudge"`); while it swings no nudge acts.
 * Reduced motion: nothing moves, nothing is held.
 */
import { REDUCED_MOTION_QUERY, type PageInitCleanup } from './pageInit';

/** Share of the tag that must be in view before its release starts. */
const SEEN_THRESHOLD = 0.5;
const RELEASE_END = 'object-tag-release-card';
const NUDGE_END = 'object-tag-nudge-card';

export function initTagSwing(tag: HTMLElement): PageInitCleanup | void {
  const card = tag.querySelector<HTMLElement>('.object-tag__card');
  const pendulum = tag.querySelector<HTMLElement>('.object-tag__pendulum');
  if (!card || !pendulum) return;
  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
  const swingAnimations = () => [...pendulum.getAnimations(), ...card.getAnimations()];
  const swinging = () =>
    card.getAnimations().some((animation) => animation.playState === 'running');

  // The release waits at its start until the tag is seen (at load that is at
  // once for a tag in view; the first report of the observer comes within a frame).
  let observer: IntersectionObserver | undefined;
  if (!reducedMotion.matches && 'IntersectionObserver' in window) {
    for (const animation of swingAnimations()) animation.pause();
    observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.intersectionRatio >= SEEN_THRESHOLD)) return;
        observer?.disconnect();
        if (!tag.hasAttribute('data-tag-swing')) {
          for (const animation of swingAnimations()) animation.play();
        }
      },
      { threshold: SEEN_THRESHOLD },
    );
    observer.observe(tag);
  }

  const nudge = (event: PointerEvent) => {
    // A touch also sends pointerenter right before its pointerdown: one nudge.
    if (event.type === 'pointerenter' && event.pointerType === 'touch') return;
    if (reducedMotion.matches || swinging()) return;
    observer?.disconnect();
    tag.setAttribute('data-tag-swing', 'nudge');
  };
  const rest = (event: AnimationEvent) => {
    if (event.animationName === RELEASE_END || event.animationName === NUDGE_END) {
      tag.setAttribute('data-tag-swing', 'rest');
    }
  };
  card.addEventListener('pointerenter', nudge);
  card.addEventListener('pointerdown', nudge);
  card.addEventListener('animationend', rest);
  return () => {
    observer?.disconnect();
    card.removeEventListener('pointerenter', nudge);
    card.removeEventListener('pointerdown', nudge);
    card.removeEventListener('animationend', rest);
    tag.removeAttribute('data-tag-swing');
  };
}
