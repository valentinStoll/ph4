/**
 * I-11 "Zählwerk": shows the change of a mono value as a movement laid over
 * the new value. The new text stands in the element at once (transparent,
 * still read by screen readers); the movement is `aria-hidden` and removed
 * when it ends, leaving the plain text as before.
 *
 * - a: no rolling. The number jumps over three values in between to the new
 *   one (four steps of 50 ms, like steps(4) over 0.2 s).
 * - b: one window per changed character, the old one leaves upwards, the new
 *   one comes from below (0.35 s, --ease), staggered by 0.05 s from the right
 *   (clock times of I-08 b: from the left). Unchanged characters stand still.
 *
 * Styles: Counter.astro.
 */
import { REDUCED_MOTION_QUERY } from '../../lib/pageInit';

export type CounterVersion = 'a' | 'b';

const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
/** Four steps of 50 ms: steps(4) over the fast beat (0.2 s). */
const STEP_MS = 50;
const STEPS = 4;

/** The version of I-11 that is switched on; null when off or under reduced motion. */
export function counterVersion(): CounterVersion | null {
  const version = document.documentElement.getAttribute('data-idee-11');
  return !reducedMotion.matches && (version === 'a' || version === 'b') ? version : null;
}

/** The value an element stands for: its new value while a change is shown. */
export const shownText = (element: Element) =>
  element.querySelector('.counter__value')?.textContent ?? element.textContent ?? '';

function span(className: string, text = '') {
  const element = document.createElement('span');
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

/** "290 g" → 290 and " g"; "5,5 g" → 5.5; null for anything that is not one number first. */
function parseAmount(text: string) {
  const match = /^(\d+(?:,\d+)?)(.*)$/.exec(text);
  return match ? { number: Number(match[1].replace(',', '.')), rest: match[2] } : null;
}

/** a: old value, three values in between, then `done`. */
function stepNumbers(reel: HTMLElement, from: string, to: string, done: () => void) {
  const start = parseAmount(from);
  const end = parseAmount(to);
  if (!start || !end) return done();
  const decimals = Number.isInteger(start.number) && Number.isInteger(end.number) ? 0 : 1;
  let step = 0;
  const show = () => {
    if (step === STEPS || !reel.isConnected) return done();
    const value = start.number + ((end.number - start.number) * step) / STEPS;
    reel.textContent = `${value.toFixed(decimals).replace('.', ',')}${end.rest}`;
    step += 1;
    window.setTimeout(show, STEP_MS);
  };
  show();
}

/** b: one window per changed character. */
function rollCharacters(
  reel: HTMLElement,
  from: string,
  to: string,
  fromLeft: boolean,
  done: () => void,
) {
  const length = Math.max(from.length, to.length);
  const before = from.padStart(length);
  const pairs: HTMLElement[] = [];
  const slots = [...to.padStart(length)].map((character, index) => {
    if (before[index] === character) return span('counter__slot', character);
    const slot = span('counter__slot');
    const pair = span('counter__pair');
    pair.append(span('', before[index]), span('', character));
    slot.append(pair);
    pairs.push(pair);
    return slot;
  });
  if (!fromLeft) pairs.reverse();
  pairs.forEach((pair, order) => pair.style.setProperty('--counter-order', String(order)));
  reel.append(...slots);
  const finished = pairs.flatMap((pair) =>
    pair.getAnimations().map((animation) => animation.finished),
  );
  Promise.all(finished).then(done, done);
}

/**
 * Lays the change from `from` to `to` over `element` (which stands for `to`
 * from now on) and puts the plain text back when the movement is over.
 */
export function showChange(
  element: HTMLElement,
  from: string,
  to: string,
  version: CounterVersion,
  fromLeft = false,
) {
  const wrap = span('counter');
  const reel = span('counter__reel');
  reel.setAttribute('aria-hidden', 'true');
  wrap.append(span('counter__value', to), reel);
  element.replaceChildren(wrap);
  // A newer change replaces the wrapper; then there is nothing to put back.
  const done = () => {
    if (wrap.isConnected) element.textContent = to;
  };
  if (version === 'a') stepNumbers(reel, from, to, done);
  else rollCharacters(reel, from, to, fromLeft, done);
}
