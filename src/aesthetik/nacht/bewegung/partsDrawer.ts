/**
 * N5-04 "Das Blatt am Finger" (night round): three ways to open the
 * Stückliste of the phone.
 *
 * - `tap` (today): a tap on the bar opens the sheet in 0.35 s, linear; a tap
 *   closes it in 0.2 s (--ease-sweep).
 * - `drag`: the same, and the bar can be pulled. The sheet follows the finger
 *   one to one. Let go: it goes on in the direction of the finger (faster
 *   than 0.4 px/ms) or to the nearer end, at the speed of the finger and at
 *   least 1.2 px/ms, straight, and stops hard.
 * - `lid`: pulled the same way, but the list lies still at its place and the
 *   bar rides up like a lid: the rows are uncovered where they will stand,
 *   so they can be read while the finger moves.
 *
 * The dimming follows the opening. Without motion the sheet stands open or
 * closed in one step; pulling still follows the finger (that is the finger,
 * not an animation) and jumps to its end on release.
 */
import type { PageInitCleanup } from '../../../lib/pageInit';
import { bindDemo, isStill, token, tokenMs } from './demo';

/** A release faster than this goes on in its direction (px per ms). */
export const FLICK_PX_PER_MS = 0.4;
/** Slowest travel after a release (px per ms). */
export const RELEASE_PX_PER_MS = 1.2;
/** The travel after a release takes between these (ms). */
export const RELEASE_MIN_MS = 80;
export const RELEASE_MAX_MS = 250;
/** A pointer that moved less than this was a tap (px). */
const TAP_PX = 6;

export function initPartsDrawer(phone: HTMLElement): PageInitCleanup {
  const mode = phone.dataset.n5Drawer;
  const bar = phone.querySelector<HTMLButtonElement>('[data-n5-bar]');
  const list = phone.querySelector<HTMLElement>('[data-n5-list]');
  const scrim = phone.querySelector<HTMLElement>('[data-n5-scrim]');
  const arrow = phone.querySelector<HTMLElement>('[data-n5-arrow]');
  if (!bar || !list || !scrim) return () => undefined;
  const pulls = mode === 'drag' || mode === 'lid';
  let open = 0;
  let travel: Animation | null = null;
  let pull: {
    id: number;
    y: number;
    from: number;
    moved: number;
    track: [number, number][];
  } | null = null;
  let swallowClick = false;

  const height = () => list.offsetHeight;
  const measure = () => phone.style.setProperty('--n5-list', `${height()}px`);
  measure();
  const resize = new ResizeObserver(measure);
  resize.observe(list);

  const setState = (isOpen: boolean) => {
    phone.dataset.n5State = isOpen ? 'open' : 'closed';
    bar.setAttribute('aria-expanded', String(isOpen));
    list.inert = !isOpen;
    if (arrow) arrow.textContent = isOpen ? ' ↓' : ' ↑';
  };

  /** Where the sheet stands right now (also in the middle of a travel). */
  const position = () => Number(getComputedStyle(phone).getPropertyValue('--n5-open')) || 0;

  const stand = (value: number) => {
    travel?.cancel();
    travel = null;
    open = value;
    phone.style.setProperty('--n5-open', String(value));
  };

  const go = (target: 0 | 1, duration: number, easing: string) => {
    const from = position();
    stand(target);
    setState(target === 1);
    if (isStill() || duration <= 0 || from === target) return;
    const frames: PropertyIndexedKeyframes = { '--n5-open': [String(from), String(target)] };
    travel = phone.animate(frames, { duration, easing });
  };

  /** The site: opening arrives (--dur-panel, linear), closing makes room faster (--dur-half, sweep). */
  const toggle = () => {
    if (open === 1) go(0, tokenMs('--dur-half'), token('--ease-sweep'));
    else go(1, tokenMs('--dur-panel'), 'linear');
  };

  const onClick = () => {
    if (swallowClick) {
      swallowClick = false;
      return;
    }
    toggle();
  };
  const onScrim = () => go(0, tokenMs('--dur-half'), token('--ease-sweep'));
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open === 1) {
      go(0, tokenMs('--dur-half'), token('--ease-sweep'));
      bar.focus();
    }
  };

  const onDown = (event: PointerEvent) => {
    if (!pulls || event.button !== 0) return;
    const from = position();
    stand(from);
    pull = { id: event.pointerId, y: event.clientY, from, moved: 0, track: [] };
    bar.setPointerCapture(event.pointerId);
  };
  const onMove = (event: PointerEvent) => {
    if (!pull || event.pointerId !== pull.id) return;
    const dy = event.clientY - pull.y;
    pull.moved = Math.max(pull.moved, Math.abs(dy));
    if (pull.moved < TAP_PX) return;
    const value = Math.min(1, Math.max(0, pull.from - dy / height()));
    open = value;
    phone.style.setProperty('--n5-open', String(value));
    pull.track.push([event.timeStamp, event.clientY]);
    if (pull.track.length > 6) pull.track.shift();
  };
  const onUp = (event: PointerEvent) => {
    if (!pull || event.pointerId !== pull.id) return;
    const { moved, track } = pull;
    pull = null;
    if (moved < TAP_PX) return; // a tap: the click toggles
    swallowClick = true;
    window.setTimeout(() => (swallowClick = false), 0);
    // Speed of the finger over its last samples, upwards positive (px per ms).
    const first = track[0];
    const last = track[track.length - 1];
    const speed =
      first && last && last[0] > first[0] ? (first[1] - last[1]) / (last[0] - first[0]) : 0;
    const target: 0 | 1 =
      Math.abs(speed) > FLICK_PX_PER_MS ? (speed > 0 ? 1 : 0) : open >= 0.5 ? 1 : 0;
    const distance = Math.abs(target - open) * height();
    const duration = Math.min(
      RELEASE_MAX_MS,
      Math.max(RELEASE_MIN_MS, distance / Math.max(Math.abs(speed), RELEASE_PX_PER_MS)),
    );
    go(target, distance < 1 ? 0 : duration, 'linear');
  };

  bar.addEventListener('click', onClick);
  scrim.addEventListener('click', onScrim);
  phone.addEventListener('keydown', onKey);
  bar.addEventListener('pointerdown', onDown);
  bar.addEventListener('pointermove', onMove);
  bar.addEventListener('pointerup', onUp);
  bar.addEventListener('pointercancel', onUp);
  setState(false);

  // The demo: the sheet opens, on the next run it closes.
  const stopDemo = bindDemo(phone, toggle);

  return () => {
    stopDemo();
    resize.disconnect();
    travel?.cancel();
    bar.removeEventListener('click', onClick);
    scrim.removeEventListener('click', onScrim);
    phone.removeEventListener('keydown', onKey);
    bar.removeEventListener('pointerdown', onDown);
    bar.removeEventListener('pointermove', onMove);
    bar.removeEventListener('pointerup', onUp);
    bar.removeEventListener('pointercancel', onUp);
  };
}
