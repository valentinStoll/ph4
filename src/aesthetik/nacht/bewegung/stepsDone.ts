/**
 * N5-03 "Schritt erledigt" (night round): three ways to mark a step of the
 * Arbeitsplan as done. The button is the AG number of the step.
 *
 * - `tick`: a pencil tick is drawn over the number, in the direction a hand
 *   draws it (down, then up), in a quarter of a second. Nothing else changes.
 * - `fold`: the tick, then the step folds to its first line; the steps below
 *   move up. What is left on the screen is what is left to do.
 * - `mark`: no ticking of single steps. One accent bar stands beside the step
 *   at hand. A tap on a step sends the bar there; it travels along the plan
 *   at a steady speed and every step it passes gets its tick as it passes. A
 *   tap on the step at hand sends it one step on.
 *
 * Without motion the ticks, the folded steps and the bar stand in one step.
 */
import type { PageInitCleanup } from '../../../lib/pageInit';
import { bindDemo, isStill, tokenMs } from './demo';

/** The tick is drawn in this time, linear: a pulled line. */
export const TICK_MS = 250;
/** The place mark travels this fast, but never shorter or longer than MARK_MIN_MS / MARK_MAX_MS. */
export const MARK_PX_PER_MS = 1.2;
export const MARK_MIN_MS = 200;
export const MARK_MAX_MS = 500;

export function initStepsDone(list: HTMLElement): PageInitCleanup {
  const mode = list.dataset.n5Steps;
  const steps = [...list.querySelectorAll<HTMLElement>('[data-n5-step]')];
  const mark = list.querySelector<HTMLElement>('[data-n5-mark]');
  const buttonOf = (step: HTMLElement) => step.querySelector<HTMLButtonElement>('button')!;
  const bodyOf = (step: HTMLElement) => step.querySelector<HTMLElement>('.n5-step__body')!;
  let timers: number[] = [];
  let animations: Animation[] = [];
  /** Mode "mark": the step at hand (steps.length: all done). */
  let current = 0;

  const later = (run: () => void, ms: number) => timers.push(window.setTimeout(run, ms));
  const settle = () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers = [];
    animations.forEach((animation) => animation.cancel());
    animations = [];
  };

  const drawTick = (step: HTMLElement) => {
    const path = step.querySelector<SVGPathElement>('.n5-step__tick path');
    if (!path || isStill()) return;
    animations.push(
      path.animate({ strokeDashoffset: [1, 0] }, { duration: TICK_MS, easing: 'linear' }),
    );
  };

  const setDone = (step: HTMLElement, done: boolean, draws = true) => {
    if (step.hasAttribute('data-done') === done) return;
    step.toggleAttribute('data-done', done);
    buttonOf(step).setAttribute('aria-pressed', String(done));
    if (done && draws) drawTick(step);
  };

  /** Folds a done step to its first line, or opens it again. */
  const setFolded = (step: HTMLElement, folded: boolean) => {
    if (step.hasAttribute('data-folded') === folded) return;
    const body = bodyOf(step);
    const before = body.offsetHeight;
    step.toggleAttribute('data-folded', folded);
    const after = body.offsetHeight;
    if (isStill() || before === after) return;
    if (folded) {
      // The full text stays while the step closes over it; then the one line stands.
      step.removeAttribute('data-folded');
      const closing = body.animate(
        { height: [`${before}px`, `${after}px`] },
        { duration: tokenMs('--dur-panel'), easing: 'linear' },
      );
      animations.push(closing);
      closing.finished.then(
        () => step.setAttribute('data-folded', ''),
        () => undefined,
      );
    } else {
      animations.push(
        body.animate(
          { height: [`${before}px`, `${after}px`] },
          { duration: tokenMs('--dur-panel'), easing: 'linear' },
        ),
      );
    }
  };

  /** Where the place mark stands for a step: beside its number and text, not its phase line. */
  const markPlace = (index: number) => {
    const box = list.getBoundingClientRect();
    const step = steps[index];
    if (!step) {
      const last = steps[steps.length - 1].getBoundingClientRect();
      return { top: last.bottom - box.top, height: 0 };
    }
    const body = bodyOf(step).getBoundingClientRect();
    return { top: body.top - box.top, height: body.height };
  };

  const placeMark = () => {
    if (!mark) return;
    const { top, height } = markPlace(current);
    mark.style.top = `${top}px`;
    mark.style.height = `${height}px`;
  };

  const setCurrent = (at: number) =>
    steps.forEach((step, index) => {
      if (index === at) buttonOf(step).setAttribute('aria-current', 'step');
      else buttonOf(step).removeAttribute('aria-current');
    });

  const moveMark = (to: number) => {
    if (!mark || to === current) return;
    settle();
    const from = current;
    // A travel that was cut short: everything above the bar is done, nothing below.
    steps.forEach((step, index) => setDone(step, index < from, false));
    current = to;
    const start = markPlace(from);
    const end = markPlace(to);
    placeMark();
    setCurrent(to);
    const passed = steps
      .map((step, index) => ({ step, index }))
      .filter(({ index }) => index >= Math.min(from, to) && index < Math.max(from, to));
    if (isStill()) {
      passed.forEach(({ step }) => setDone(step, to > from, false));
      return;
    }
    const distance = Math.abs(end.top - start.top);
    const duration = Math.min(MARK_MAX_MS, Math.max(MARK_MIN_MS, distance / MARK_PX_PER_MS));
    animations.push(
      mark.animate(
        {
          top: [`${start.top}px`, `${end.top}px`],
          height: [`${start.height}px`, `${end.height}px`],
        },
        { duration, easing: 'linear' },
      ),
    );
    // A step gets (or loses) its tick when the bar has left it.
    passed.forEach(({ step, index }) => {
      const leaves = to > from ? markPlace(index + 1).top : markPlace(index).top;
      const share = distance > 0 ? Math.abs(leaves - start.top) / distance : 1;
      later(() => setDone(step, to > from), share * duration);
    });
  };

  const reset = () => {
    settle();
    steps.forEach((step) => {
      setDone(step, false);
      step.removeAttribute('data-folded');
    });
    current = 0;
    if (mode === 'mark') setCurrent(0);
    placeMark();
  };

  const press = (index: number) => {
    const step = steps[index];
    if (mode === 'mark') {
      moveMark(index === current ? index + 1 : index);
      return;
    }
    const done = !step.hasAttribute('data-done');
    setDone(step, done);
    if (mode !== 'fold') return;
    if (done && !isStill()) later(() => setFolded(step, true), TICK_MS);
    else setFolded(step, done);
  };

  const onClick = (event: MouseEvent) => {
    const button = (event.target as HTMLElement).closest('button');
    const index = steps.findIndex((step) => button && step.contains(button));
    if (index >= 0) press(index);
  };
  list.addEventListener('click', onClick);

  reset();
  const resize = new ResizeObserver(placeMark);
  resize.observe(list);

  // The demo: from the start, the first steps get done.
  const show = () => {
    reset();
    if (mode === 'mark') {
      later(() => moveMark(3), 300);
    } else {
      later(() => press(0), 300);
      later(() => press(1), 300 + (mode === 'fold' ? 900 : 500));
    }
  };
  const stopDemo = bindDemo(list, show);

  return () => {
    settle();
    resize.disconnect();
    stopDemo();
    list.removeEventListener('click', onClick);
  };
}
