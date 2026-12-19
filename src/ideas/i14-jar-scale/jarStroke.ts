/**
 * I-14 c: a 2px ink stroke travels over the time axis of the sheet in the
 * rhythm of the jar. No interval of its own: the jar script writes its level
 * on every tick (`data-level`), this script counts those ticks and puts the
 * stroke at the same share of the axis as the jar is in its loop. The jar
 * itself is not touched (Q-04 stays open). Under reduced motion the jar
 * stands, and so does the stroke (at the window, the jar's static frame).
 */
import type { PageInitCleanup } from '../../lib/pageInit';
import { JAR_STATIC_TICK, JAR_TICKS_PER_CYCLE, renderJarFrame } from '../../lib/starterJar';

export function initJarStroke(scale: HTMLElement): PageInitCleanup | void {
  const jar = scale.closest<HTMLElement>('[data-starter-jar]');
  const stroke = scale.querySelector<HTMLElement>('[data-jar-stroke]');
  if (!jar || !stroke) return;

  /** What the jar writes at every tick of its loop: "stage|level". */
  let states: string[] | undefined;
  const stateAt = (tick: number) => {
    states ??= Array.from({ length: JAR_TICKS_PER_CYCLE }, (_, index) => {
      const frame = renderJarFrame(index);
      return `${frame.stage}|${frame.level.toFixed(2)}`;
    });
    return states[((tick % JAR_TICKS_PER_CYCLE) + JAR_TICKS_PER_CYCLE) % JAR_TICKS_PER_CYCLE];
  };
  let tick = JAR_STATIC_TICK;

  const follow = () => {
    if (document.documentElement.getAttribute('data-idee-14') !== 'c') return;
    const state = `${jar.dataset.stage}|${jar.dataset.level}`;
    // The next tick as a rule; the same one when the jar starts again after a pause.
    const next = [tick + 1, tick, tick + 2, tick - 1].find(
      (candidate) => stateAt(candidate) === state,
    );
    if (next === undefined) {
      // Lost (should not happen): look the state up in the whole loop.
      const found = Array.from({ length: JAR_TICKS_PER_CYCLE }, (_, index) => index).find(
        (candidate) => stateAt(candidate) === state,
      );
      if (found === undefined) return;
      tick = found;
    } else {
      tick = next % JAR_TICKS_PER_CYCLE;
    }
    stroke.style.left = `${((tick % JAR_TICKS_PER_CYCLE) / JAR_TICKS_PER_CYCLE) * 100}%`;
    stroke.dataset.tick = String(tick);
  };

  const observer = new MutationObserver(follow);
  observer.observe(jar, { attributes: true, attributeFilter: ['data-level'] });
  return () => {
    observer.disconnect();
    stroke.style.removeProperty('left');
  };
}
