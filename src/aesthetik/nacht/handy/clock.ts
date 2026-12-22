/**
 * The clock of the phone drafts (night round N7). All tools of the test page
 * read the time from here, so the buttons "zeit vorspulen" can move it for a
 * try-out: the drafts then behave as if that much time had passed.
 */

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const WEEKDAYS = ['so', 'mo', 'di', 'mi', 'do', 'fr', 'sa'];
/** A tool that shows running time looks at the clock this often. */
const TICK_MS = 20_000;

let forwardMs = 0;
const listeners = new Set<() => void>();
let timer: number | undefined;

/** The time the drafts work with: the real time plus what was wound forward. */
export const now = () => Date.now() + forwardMs;

const notify = () => listeners.forEach((listener) => listener());

/** Winds the clock of the drafts forward by minutes; 0 sets it back to the real time. */
export function windForward(minutes: number) {
  forwardMs = minutes === 0 ? 0 : forwardMs + minutes * MINUTE;
  notify();
}

/** How far the clock is wound forward, in minutes. */
export const woundMinutes = () => Math.round(forwardMs / MINUTE);

/** Calls `listener` whenever shown times may have changed. Returns the unsubscribe. */
export function onClock(listener: () => void): () => void {
  listeners.add(listener);
  timer ??= window.setInterval(notify, TICK_MS);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.clearInterval(timer);
      timer = undefined;
    }
  };
}

const two = (value: number) => String(value).padStart(2, '0');

/** "14:05" */
export function clockOf(time: number): string {
  const date = new Date(time);
  return `${two(date.getHours())}:${two(date.getMinutes())}`;
}

const startOfDay = (time: number) => {
  const date = new Date(time);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
};

/** Whole days from the day of `from` to the day of `time` (0 = the same day). */
export const daysBetween = (from: number, time: number) =>
  Math.round((startOfDay(time) - startOfDay(from)) / DAY);

/** The day of a time seen from today: "" (today), "morgen", "gestern" or "mi 24.12.". */
export function dayOf(time: number, today = now()): string {
  const days = daysBetween(today, time);
  if (days === 0) return '';
  if (days === 1) return 'morgen';
  if (days === -1) return 'gestern';
  const date = new Date(time);
  return `${WEEKDAYS[date.getDay()]} ${date.getDate()}.${date.getMonth() + 1}.`;
}

/** "14:05", "morgen 09:10", "mi 24.12. 09:10" */
export function whenOf(time: number, today = now()): string {
  const day = dayOf(time, today);
  return day ? `${day} ${clockOf(time)}` : clockOf(time);
}

/** 192 → "3 h 12 min", 45 → "45 min", 120 → "2 h" */
export function spanOf(minutes: number): string {
  const whole = Math.max(0, Math.round(minutes));
  const hours = Math.floor(whole / 60);
  const rest = whole % 60;
  if (hours === 0) return `${rest} min`;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

export const minutesBetween = (from: number, to: number) => (to - from) / MINUTE;
export const addMinutes = (time: number, minutes: number) => time + minutes * MINUTE;
