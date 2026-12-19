/**
 * I-09 "Der Zeitplan zeichnet sich": when the Beispiel-Zeitplan comes into
 * view, its bar is uncovered once along the time axis (laptop: to the right,
 * phone: downwards), and once more after every change of the plan.
 *
 * - a: 1 s (--dur-sweep, --ease-sweep). Only the edge of the bar travels;
 *   notes, clock times and "genießen" stand from the start.
 * - b: 2.1 s (3 × 0.7), linear: time is a length, so the night takes long to
 *   draw as well. A 2px blue pen line travels with the edge and leaves at the
 *   end; clock times and day marks appear when the pen passes them (0.2 s),
 *   the pencil notes 0.7 s behind the pen (0.35 s), "genießen" last (0.35 s).
 *
 * The HTML is the finished plan. The script covers it only while it is not
 * in view; every cover is a paused animation that is cancelled at the end, so
 * nothing stays on the elements. No scroll handler (IntersectionObserver).
 * Reduced motion: nothing happens.
 */
import { REDUCED_MOTION_QUERY, type PageInitCleanup } from '../../lib/pageInit';

type DrawVersion = 'a' | 'b';

const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
const SWEEP_MS = 1000;
/** Three base beats. */
const PEN_MS = 2100;
const MARK_MS = 200;
const NOTE_DELAY_MS = 700;
const HALF_BEAT_MS = 350;
/** The "du" marks reach this far beyond the bar on both sides. */
const TICK_OVERHANG = '-6px';

function drawVersion(): DrawVersion | null {
  const version = document.documentElement.getAttribute('data-idee-9');
  return !reducedMotion.matches && (version === 'a' || version === 'b') ? version : null;
}

const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

interface Run {
  play(): void;
  /** Cancels every animation and removes the pen: the plan stands finished. */
  finish(): void;
}

function buildRun(figure: HTMLElement, version: DrawVersion, onEnd: () => void): Run | null {
  const horizontal = figure.querySelector<HTMLElement>('.schedule__horizontal');
  const isHorizontal = (horizontal?.getClientRects().length ?? 0) > 0;
  const drawing = isHorizontal
    ? horizontal
    : figure.querySelector<HTMLElement>('.schedule__vertical');
  const bar = drawing?.querySelector<HTMLElement>('.schedule__bar');
  if (!drawing || !bar) return null;

  const total = version === 'a' ? SWEEP_MS : PEN_MS;
  const easing = version === 'a' ? token('--ease-sweep') : 'linear';
  const ease = token('--ease');
  const animations: Animation[] = [];
  let pen: HTMLElement | undefined;
  let ended = false;

  const add = (
    element: Element,
    keyframes: PropertyIndexedKeyframes,
    timing: KeyframeAnimationOptions,
  ) => {
    const animation = element.animate(keyframes, { fill: 'both', ...timing });
    animation.pause();
    animations.push(animation);
  };
  const all = (selector: string) => [...drawing.querySelectorAll<HTMLElement>(selector)];
  /** Share of the plan (0 to 1) at which an element stands, from its inline place. */
  const length = isHorizontal ? bar.offsetWidth : bar.offsetHeight;
  const shareOf = (element: HTMLElement) => {
    const place = isHorizontal ? element.style.left : element.style.top;
    const percent = /([\d.]+)%/.exec(place);
    return percent ? Number(percent[1]) / 100 : parseFloat(place) / length || 0;
  };

  // The edge: the bar (with its chips and "du" marks) is uncovered along the axis.
  const uncover = (to: 'right' | 'bottom', overhang: string) =>
    to === 'right'
      ? [`inset(${overhang} 100% ${overhang} 0)`, `inset(${overhang} 0 ${overhang} 0)`]
      : [`inset(0 ${overhang} 100% ${overhang})`, `inset(0 ${overhang} 0 ${overhang})`];
  add(
    bar,
    { clipPath: uncover(isHorizontal ? 'right' : 'bottom', TICK_OVERHANG) },
    { duration: total, easing },
  );
  // Phone: the chips stand beside the bar and come with the same edge.
  all('.sv__chips').forEach((chips) =>
    add(chips, { clipPath: uncover('bottom', '-200px') }, { duration: total, easing }),
  );

  if (version === 'b') {
    pen = document.createElement('span');
    pen.className = `schedule-pen schedule-pen--${isHorizontal ? 'horizontal' : 'vertical'}`;
    drawing.querySelector(isHorizontal ? '.sh__clock' : '.sv__axis')?.append(pen);
    add(
      pen,
      {
        transform: isHorizontal
          ? ['translateX(0)', `translateX(${length}px)`]
          : ['translateY(0)', `translateY(${length}px)`],
      },
      { duration: total, easing },
    );
    add(pen, { opacity: [1, 0] }, { delay: total, duration: MARK_MS, easing: ease });
    all('.sh__mark, .sh__day, .sv__mark, .sv__day').forEach((mark) =>
      add(
        mark,
        { opacity: [0, 1] },
        { delay: shareOf(mark) * total, duration: MARK_MS, easing: ease },
      ),
    );
    all('.sh__stroke, .sh__note, .sv__note').forEach((note) =>
      add(
        note,
        { opacity: [0, 1] },
        { delay: shareOf(note) * total + NOTE_DELAY_MS, duration: HALF_BEAT_MS, easing: ease },
      ),
    );
    all('.schedule__end').forEach((end) =>
      add(
        end,
        { clipPath: uncover('right', '0') },
        { delay: total, duration: HALF_BEAT_MS, easing: ease },
      ),
    );
  }

  const finish = () => {
    if (ended) return;
    ended = true;
    animations.forEach((animation) => animation.cancel());
    pen?.remove();
    onEnd();
  };
  return {
    play() {
      animations.forEach((animation) => animation.play());
      Promise.all(animations.map((animation) => animation.finished)).then(finish, () => undefined);
    },
    finish,
  };
}

/** Binds the schedule section of one recipe page; returns the cleanup for onEachPageLoad. */
export function initScheduleDraws(marker: HTMLElement): PageInitCleanup | void {
  const section = marker.closest<HTMLElement>('.recipe-schedule');
  const bars = section?.querySelector<HTMLElement>('.recipe-schedule__bars');
  if (!section || !bars) return;

  const visibleFigure = () => bars.querySelector<HTMLElement>('.schedule:not([hidden])');
  // I-08 b: the "beispiel / ab jetzt" switch waits until the plan has drawn itself.
  const setDrawing = (drawing: boolean) => {
    section.toggleAttribute('data-schedule-drawing', drawing);
    section.querySelectorAll('[data-clock-mode]').forEach((button) => {
      if (drawing) button.setAttribute('aria-disabled', 'true');
      else button.removeAttribute('aria-disabled');
    });
  };

  let run: Run | null = null;
  let playing = false;
  let inView: boolean | undefined;
  let shown = visibleFigure();

  const stop = () => {
    run?.finish();
    run = null;
    playing = false;
  };
  const play = () => {
    if (!run || playing) return;
    playing = true;
    run.play();
  };
  /** Covers the visible plan; it draws itself now (in view) or when it comes into view. */
  const cover = () => {
    stop();
    const version = drawVersion();
    const figure = visibleFigure();
    if (!version || !figure) return;
    run = buildRun(figure, version, () => {
      run = null;
      playing = false;
      setDrawing(false);
    });
    if (!run) return;
    setDrawing(true);
    if (inView) play();
  };

  const viewObserver = new IntersectionObserver(
    ([entry]) => {
      const first = inView === undefined;
      inView = entry.isIntersecting;
      // Page load: a plan that is already in view stays as it is.
      if (first && !inView) cover();
      else if (inView) play();
    },
    // In view: the top of the plan has passed the lower third of the window.
    { rootMargin: '0px 0px -30% 0px' },
  );
  viewObserver.observe(bars);

  // Another plan is shown: it draws itself again.
  const planObserver = new MutationObserver(() => {
    const figure = visibleFigure();
    if (figure === shown) return;
    shown = figure;
    if (inView !== undefined) cover();
  });
  planObserver.observe(bars, { subtree: true, attributes: true, attributeFilter: ['hidden'] });

  // Switched off in the ideas panel, or less motion asked for: the plan stands.
  const onChange = () => {
    if (!drawVersion()) stop();
  };
  const listeners = new AbortController();
  document.addEventListener('ph4:ideen', onChange, { signal: listeners.signal });
  reducedMotion.addEventListener('change', onChange, { signal: listeners.signal });

  return () => {
    viewObserver.disconnect();
    planObserver.disconnect();
    listeners.abort();
    stop();
  };
}
