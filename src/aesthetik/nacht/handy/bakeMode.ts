/**
 * Behaviour of the draft "Backmodus" (BakeMode.astro, night round N7).
 *
 * - Which step is open comes from the scroll position of the track (the
 *   browser snaps and follows the finger); the buttons and the arrow keys only
 *   scroll it.
 * - A clock is one number: when the step was started. Everything shown is
 *   worked out from it and from the duration of the recipe.
 * - The wake switch holds a screen wake lock while it is on and the page is
 *   visible (the browser drops it when the page is hidden, so it is asked for
 *   again on return).
 */
import { REDUCED_MOTION_QUERY, type PageInitCleanup } from '../../../lib/pageInit';
import { addMinutes, clockOf, dayOf, minutesBetween, now, onClock, spanOf } from './clock';

const WAKE_LABELS = {
  off: 'bildschirm an lassen',
  on: 'bildschirm bleibt an',
  unsupported: 'wach: geht hier nicht',
};

interface WakeLockHandle {
  release: () => Promise<void>;
  addEventListener: (type: 'release', listener: () => void) => void;
}
interface WakeLockApi {
  request: (type: 'screen') => Promise<WakeLockHandle>;
}

function initAwakeSwitch(button: HTMLButtonElement, signal: AbortSignal): () => void {
  const label = button.querySelector<HTMLElement>('[data-n7-awake-label]');
  const api = (navigator as Navigator & { wakeLock?: WakeLockApi }).wakeLock;
  let wanted = false;
  let lock: WakeLockHandle | null = null;

  const render = () => {
    button.setAttribute('aria-pressed', String(wanted));
    if (label) label.textContent = wanted ? WAKE_LABELS.on : WAKE_LABELS.off;
  };

  if (!api) {
    button.disabled = true;
    if (label) label.textContent = WAKE_LABELS.unsupported;
    return () => {};
  }

  const hold = async () => {
    if (!wanted || lock || document.visibilityState !== 'visible') return;
    try {
      const held = await api.request('screen');
      held.addEventListener('release', () => {
        if (lock === held) lock = null;
      });
      lock = held;
    } catch {
      // Refused (battery saver, page not allowed in a frame): the switch goes back.
      wanted = false;
      render();
    }
  };
  const drop = () => {
    void lock?.release();
    lock = null;
  };

  button.addEventListener(
    'click',
    () => {
      wanted = !wanted;
      render();
      if (wanted) void hold();
      else drop();
    },
    { signal },
  );
  document.addEventListener('visibilitychange', () => void hold(), { signal });
  return drop;
}

/** One cell of the window: a label, a clock time and, on another day, the day. */
function windowCell(label: string, time: number, isWindow: boolean): HTMLElement {
  const cell = document.createElement('div');
  if (isWindow) cell.className = 'is-window';
  const term = document.createElement('dt');
  term.textContent = label;
  const value = document.createElement('dd');
  value.textContent = clockOf(time);
  const day = dayOf(time);
  if (day) {
    const small = document.createElement('small');
    small.textContent = day;
    value.append(small);
  }
  cell.append(term, value);
  return cell;
}

function initStepClock(clock: HTMLElement, signal: AbortSignal): () => void {
  const start = clock.querySelector<HTMLButtonElement>('[data-n7-clock-start]');
  const reset = clock.querySelector<HTMLButtonElement>('[data-n7-clock-reset]');
  const out = clock.querySelector<HTMLElement>('[data-n7-clock-out]');
  const windowList = clock.querySelector<HTMLElement>('[data-n7-clock-window]');
  const state = clock.querySelector<HTMLElement>('[data-n7-clock-state]');
  const bar = clock.querySelector<HTMLElement>('[data-n7-clock-bar]');
  if (!start || !reset || !out || !windowList || !state || !bar) return () => {};

  const min = Number(clock.dataset.min);
  const max = Number(clock.dataset.max);
  const isRange = max > min;
  const every = Number(clock.dataset.roundsEvery ?? 0);
  const roundTimes = clock.querySelectorAll<HTMLElement>('[data-n7-round-time]');
  let startedAt: number | null = null;

  const render = () => {
    const started = startedAt !== null;
    clock.toggleAttribute('data-started', started);
    out.hidden = !started;
    if (startedAt === null) return;

    const earliest = addMinutes(startedAt, min);
    const latest = addMinutes(startedAt, max);
    windowList.replaceChildren(
      windowCell('angefangen', startedAt, false),
      ...(isRange
        ? [windowCell('frühestens', earliest, true), windowCell('spätestens', latest, true)]
        : [windowCell('weiter um', latest, true)]),
    );

    const passed = minutesBetween(startedAt, now());
    bar.style.setProperty('--n7-passed', `${Math.min(100, Math.max(0, (passed / max) * 100))}%`);
    bar.style.setProperty('--n7-early', `${(min / max) * 100}%`);
    if (passed >= max) state.textContent = 'zeit ist um';
    else if (passed >= min) state.textContent = `im fenster, noch ${spanOf(max - passed)}`;
    else if (isRange) state.textContent = `noch ${spanOf(min - passed)} bis frühestens`;
    else state.textContent = `noch ${spanOf(min - passed)}`;

    roundTimes.forEach((cell, round) => {
      cell.textContent = round === 0 ? 'jetzt' : clockOf(addMinutes(startedAt!, round * every));
    });
  };

  start.addEventListener(
    'click',
    () => {
      startedAt = now();
      render();
      out.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      reset.focus({ preventScroll: true });
    },
    { signal },
  );
  reset.addEventListener(
    'click',
    () => {
      startedAt = null;
      for (const box of clock.querySelectorAll<HTMLInputElement>('[data-n7-round]')) {
        box.checked = false;
      }
      render();
      start.focus({ preventScroll: true });
    },
    { signal },
  );
  return onClock(render);
}

export function initBakeMode(root: HTMLElement): PageInitCleanup {
  const track = root.querySelector<HTMLElement>('[data-n7-track]');
  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-n7-slide]'));
  const cells = Array.from(root.querySelectorAll<HTMLElement>('[data-n7-progress]'));
  const previous = root.querySelector<HTMLButtonElement>('[data-n7-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-n7-next]');
  const position = root.querySelector<HTMLElement>('[data-n7-pos]');
  const awake = root.querySelector<HTMLButtonElement>('[data-n7-awake]');
  if (!track || !previous || !next || slides.length === 0) return () => {};

  const listeners = new AbortController();
  const { signal } = listeners;
  const calm = window.matchMedia(REDUCED_MOTION_QUERY);
  let index = -1;

  const render = (current: number) => {
    if (current === index) return;
    index = current;
    cells.forEach((cell, cellIndex) => {
      cell.dataset.state = cellIndex < index ? 'done' : cellIndex === index ? 'now' : 'open';
    });
    slides.forEach((slide, slideIndex) => {
      // Only the open step can be tabbed into and is read out.
      slide.inert = slideIndex !== index;
    });
    previous.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    if (position) position.textContent = `schritt ${index + 1} von ${slides.length}`;
  };

  /** The step in the frame, or the known one while the frame is hidden (no width). */
  const indexFromScroll = () =>
    track.clientWidth === 0
      ? Math.max(index, 0)
      : Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));

  const go = (target: number, behavior?: ScrollBehavior) => {
    const clamped = Math.min(slides.length - 1, Math.max(0, target));
    track.scrollTo({
      left: clamped * track.clientWidth,
      behavior: behavior ?? (calm.matches ? 'instant' : 'smooth'),
    });
    // Without smooth scrolling no scroll event may follow in time; the state is known anyway.
    render(clamped);
  };

  // The step is read from the track once a scroll has come to rest. Where the
  // browser says so (scrollend) that is exact; elsewhere a pause in the scroll
  // events stands in for it. A stutter in the middle of a glide must not count
  // as rest, or the step would fall back to the one it left.
  let settle: number | undefined;
  const atRest = () => render(indexFromScroll());
  if ('onscrollend' in window) {
    track.addEventListener('scrollend', atRest, { signal });
  } else {
    track.addEventListener(
      'scroll',
      () => {
        window.clearTimeout(settle);
        settle = window.setTimeout(atRest, 150);
      },
      { signal, passive: true },
    );
  }
  previous.addEventListener('click', () => go(index - 1), { signal });
  next.addEventListener('click', () => go(index + 1), { signal });
  track.addEventListener(
    'keydown',
    (event) => {
      if (event.target !== track) return;
      if (event.key === 'ArrowRight') go(index + 1);
      else if (event.key === 'ArrowLeft') go(index - 1);
      else return;
      event.preventDefault();
    },
    { signal },
  );

  // The frame may change its width (phone turned, window resized): stay on the step.
  const resize = new ResizeObserver(() => go(Math.max(index, 0), 'instant'));
  resize.observe(track);

  const stopClocks = Array.from(root.querySelectorAll<HTMLElement>('[data-n7-clock]')).map(
    (clock) => initStepClock(clock, signal),
  );
  const dropWakeLock = awake ? initAwakeSwitch(awake, signal) : () => {};

  go(Number(root.dataset.start ?? 0), 'instant');

  return () => {
    listeners.abort();
    resize.disconnect();
    window.clearTimeout(settle);
    stopClocks.forEach((stop) => stop());
    dropWakeLock();
  };
}
