/**
 * N5-02 "Der Zeitplan rechnet um" (night round): three ways to get from one
 * plan to the other in the Beispiel-Zeitplan. The plans are the real
 * components; this script stands in for the plan toggle of the recipe page.
 *
 * - `pen` (today): the other plan is shown and the script of the site
 *   (src/lib/scheduleDraws.ts, unchanged) draws it from nothing: pen 1.4 s,
 *   then the texts, 2 to 3 s.
 * - `direct`: every stretch of the bar travels from its place in the old plan
 *   to its place in the new one, in one base beat. A stretch the new plan
 *   does not have closes, a new one opens.
 * - `night`: the same in two steps that tell what happens. On the scale of
 *   the longer plan the shorter one covers only its own hours, so the first
 *   step changes the hours and the second the scale (or the other way round,
 *   towards the longer plan). For the wheat bread: up to the shaping nothing
 *   moves at all, the evening before and the night in the fridge close, oven
 *   and cooling follow; then the day is pulled to the full width.
 *
 * Only the bar travels. Clock times, day marks, labels and the pencil notes
 * of the new plan stand in one step once the bar has arrived; nothing is
 * written twice. Without motion the new plan stands at once.
 */
import type { PageInitCleanup } from '../../../lib/pageInit';
import { layoutScheduleChips } from '../../../lib/scheduleChips';
import { initScheduleDraws } from '../../../lib/scheduleDraws';
import { bindDemo, isStill, onStillChange, token } from './demo';

/** One base beat: the hours change (and the whole of `direct`). */
export const HOURS_MS = 700;
/** The bar rests between the two steps of `night`. */
export const REST_MS = 100;
/** The scale changes. */
export const SCALE_MS = 500;

interface Stretch {
  /** Hours since midnight of the evening before. */
  from: number;
  to: number;
  name: string;
  kind: string;
}

interface Axis {
  first: number;
  hours: number;
  segments: Stretch[];
  ticks: number[];
}

type Span = [number, number];

/** A stretch of the new plan (or one that closes) with its hours in both plans. */
interface Travel {
  element: HTMLElement;
  before: Span;
  after: Span;
}

/**
 * Which stretch of `before` is which stretch of `after`: the same name in the
 * same order; what is left between two such pairs is paired in order (the
 * night in the fridge and the proof in the basket are the same place in the
 * plan). Returns, per stretch of `after`, the index in `before` or -1.
 */
function pairStretches(before: Stretch[], after: Stretch[]): number[] {
  const partner = after.map(() => -1);
  let next = 0;
  before.forEach((stretch, index) => {
    const found = after.findIndex((other, at) => at >= next && other.name === stretch.name);
    if (found < 0) return;
    partner[found] = index;
    next = found + 1;
  });
  // The gaps between the named pairs.
  let beforeAt = 0;
  let gap: number[] = [];
  const closeGap = (until: number) => {
    const free: number[] = [];
    for (let index = beforeAt; index < until; index += 1) free.push(index);
    gap.forEach((afterIndex, order) => {
      if (free[order] !== undefined) partner[afterIndex] = free[order];
    });
    gap = [];
  };
  partner.forEach((beforeIndex, afterIndex) => {
    if (beforeIndex < 0) {
      gap.push(afterIndex);
      return;
    }
    closeGap(beforeIndex);
    beforeAt = beforeIndex + 1;
  });
  closeGap(before.length);
  return partner;
}

export function initPlanSwitch(root: HTMLElement): PageInitCleanup {
  const mode = root.dataset.n5Plan;
  const bars = root.querySelector<HTMLElement>('.n5-plan__bars');
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-n5-plan-option]')];
  const axes: Record<string, Axis> = JSON.parse(root.dataset.n5Axes ?? '{}');
  if (!bars) return () => undefined;
  const figures = [...bars.querySelectorAll<HTMLElement>('.schedule[data-plan]')];
  let shown = figures.find((figure) => !figure.hidden)?.dataset.plan ?? '';
  let running: { animations: Animation[]; ghosts: HTMLElement[] } | null = null;
  const cleanups: PageInitCleanup[] = [];

  // Mode "pen": the script of the site, off while nothing may move.
  let stopPen: PageInitCleanup | void;
  let penOn = false;
  const syncPen = () => {
    if (mode !== 'pen') return;
    if (isStill() && penOn) {
      stopPen?.();
      penOn = false;
    } else if (!isStill() && !penOn) {
      stopPen = initScheduleDraws(bars);
      penOn = true;
    }
  };
  syncPen();
  cleanups.push(onStillChange(syncPen), () => stopPen?.());

  const finish = () => {
    if (!running) return;
    const { animations, ghosts } = running;
    running = null;
    animations.forEach((animation) => animation.cancel());
    ghosts.forEach((ghost) => ghost.remove());
    // The labels on the bar find their place again in the bar as it stands now.
    const bar = bars.querySelector<HTMLElement>('.schedule:not([hidden]) .sh__bar');
    if (bar) layoutScheduleChips(bar);
  };

  const travel = (fromId: string, toId: string) => {
    const figure = figures.find((candidate) => candidate.dataset.plan === toId);
    const oldFigure = figures.find((candidate) => candidate.dataset.plan === fromId);
    const before = axes[fromId];
    const after = axes[toId];
    if (!figure || !oldFigure || !before || !after) return;
    const horizontal = figure.querySelector<HTMLElement>('.schedule__horizontal');
    const isHorizontal = (horizontal?.getClientRects().length ?? 0) > 0;
    const drawing = isHorizontal
      ? horizontal
      : figure.querySelector<HTMLElement>('.schedule__vertical');
    const bar = drawing?.querySelector<HTMLElement>('.schedule__bar');
    if (!drawing || !bar) return;
    const segments = [...bar.querySelectorAll<HTMLElement>('.schedule__segment')];
    const ticks = [...bar.querySelectorAll<HTMLElement>('.sh__tick, .sv__tick')];
    if (segments.length !== after.segments.length) return;

    const partner = pairStretches(before.segments, after.segments);
    /** The hour of the old plan at which a new stretch without a partner opens. */
    const openingHour = (afterIndex: number): number => {
      for (let index = afterIndex + 1; index < partner.length; index += 1) {
        if (partner[index] >= 0) return before.segments[partner[index]].from;
      }
      for (let index = afterIndex - 1; index >= 0; index -= 1) {
        if (partner[index] >= 0) return before.segments[partner[index]].to;
      }
      return before.first;
    };
    const travels: Travel[] = segments.map((element, index) => {
      const own = after.segments[index];
      const old = before.segments[partner[index]];
      const opening = old ? 0 : openingHour(index);
      return {
        element,
        before: old ? [old.from, old.to] : [opening, opening],
        after: [own.from, own.to],
      };
    });

    // Ghosts: what only the old plan had closes; the night keeps its black while it travels.
    const oldSegments = [
      ...oldFigure.querySelectorAll<HTMLElement>(
        `.schedule__${isHorizontal ? 'horizontal' : 'vertical'} .schedule__segment`,
      ),
    ];
    const ghosts: HTMLElement[] = [];
    const addGhost = (source: HTMLElement, spanBefore: Span, spanAfter: Span, first: boolean) => {
      const ghost = source.cloneNode(true) as HTMLElement;
      ghost.classList.add('n5-plan__ghost');
      ghost.querySelectorAll('.sh__chip-anchor').forEach((chip) => chip.remove());
      const edge = isHorizontal ? 'Left' : 'Top';
      const far = isHorizontal ? 'Right' : 'Bottom';
      // A ghost before the first stretch keeps the outer edge and shares the inner one.
      ghost.style[`border${edge}Width`] = first ? 'var(--rule)' : '0';
      if (first) ghost.style[`border${far}Width`] = '0';
      bar.insertBefore(ghost, ticks[0] ?? null);
      ghosts.push(ghost);
      travels.push({ element: ghost, before: spanBefore, after: spanAfter });
    };
    before.segments.forEach((old, index) => {
      const afterIndex = partner.indexOf(index);
      const source = oldSegments[index];
      if (!source) return;
      if (afterIndex < 0) {
        // Closes towards the stretch that follows it (or the one before).
        const nextPair = partner.find((beforeIndex) => beforeIndex > index);
        const closing =
          nextPair !== undefined
            ? after.segments[partner.indexOf(nextPair)].from
            : after.first + after.hours;
        addGhost(source, [old.from, old.to], [closing, closing], index === 0);
      } else if (old.kind !== after.segments[afterIndex].kind && old.kind === 'fridge') {
        addGhost(
          source,
          [old.from, old.to],
          [after.segments[afterIndex].from, after.segments[afterIndex].to],
          false,
        );
      }
    });

    // The scale of the longer plan carries the step in the middle.
    const longerIsBefore = before.hours >= after.hours;
    const place = (hour: number, axis: Axis) => ((hour - axis.first) / axis.hours) * 100;
    const stations = (spanBefore: Span, spanAfter: Span): Span[] => {
      const start: Span = [place(spanBefore[0], before), place(spanBefore[1], before)];
      const end: Span = [place(spanAfter[0], after), place(spanAfter[1], after)];
      const middle: Span = longerIsBefore
        ? [place(spanAfter[0], before), place(spanAfter[1], before)]
        : [place(spanBefore[0], after), place(spanBefore[1], after)];
      return [start, middle, end];
    };

    const sweep = token('--ease-sweep');
    const twoSteps = mode === 'night';
    const firstMs = longerIsBefore ? HOURS_MS : SCALE_MS;
    const total = twoSteps ? HOURS_MS + REST_MS + SCALE_MS : HOURS_MS;
    const offsets = [0, firstMs / total, (firstMs + REST_MS) / total, 1];
    /** Keyframes through start, middle (held) and end, or straight from start to end. */
    const frames = <T extends Keyframe>(start: T, middle: T, end: T): Keyframe[] =>
      twoSteps
        ? [
            { ...start, offset: offsets[0], easing: sweep },
            { ...middle, offset: offsets[1], easing: 'linear' },
            { ...middle, offset: offsets[2], easing: sweep },
            { ...end, offset: offsets[3] },
          ]
        : [{ ...start, easing: sweep }, end];
    const timing: KeyframeAnimationOptions = { duration: total, fill: 'both' };
    const animations: Animation[] = [];
    const at = isHorizontal ? 'left' : 'top';
    const size = isHorizontal ? 'width' : 'height';
    const percent = (value: number) => `${value.toFixed(3)}%`;

    for (const item of travels) {
      const [start, middle, end] = stations(item.before, item.after);
      const frame = ([from, to]: Span) => ({ [at]: percent(from), [size]: percent(to - from) });
      animations.push(
        item.element.animate(frames(frame(start), frame(middle), frame(end)), timing),
      );
    }

    // The night is black only while the hours change: before the day is pulled
    // wide it is already the short proof, and it turns black when the night opens.
    if (twoSteps) {
      const shown = longerIsBefore ? [1, 0, 0] : [0, 0, 1];
      ghosts
        .filter((ghost) => ghost.dataset.kind === 'fridge')
        .forEach((ghost) =>
          animations.push(
            ghost.animate(
              [
                { opacity: shown[0], offset: 0, easing: 'step-end' },
                { opacity: shown[1], offset: offsets[1], easing: 'step-end' },
                { opacity: shown[2], offset: offsets[2], easing: 'step-end' },
                { opacity: shown[2], offset: 1 },
              ],
              timing,
            ),
          ),
        );
    }

    // A "du" mark keeps its place inside its stretch: the same mark where both
    // plans have as many inside it, else the same share of the stretch.
    const inside = (marks: number[], [from, to]: Span) =>
      marks.filter((mark) => mark > from && mark < to);
    ticks.forEach((tick, index) => {
      const hour = after.ticks[index];
      if (hour === undefined) return;
      const stretch =
        travels.find((item, order) => order < segments.length && item.after[0] === hour) ??
        travels.find(
          (item, order) =>
            order < segments.length && item.after[0] <= hour && hour <= item.after[1],
        );
      if (!stretch) return;
      const marksAfter = inside(after.ticks, stretch.after);
      const marksBefore = inside(before.ticks, stretch.before);
      const length = stretch.after[1] - stretch.after[0];
      const share = length > 0 ? (hour - stretch.after[0]) / length : 0;
      const sameMark =
        marksAfter.length === marksBefore.length
          ? marksBefore[marksAfter.indexOf(hour)]
          : undefined;
      const hourBefore =
        sameMark ?? stretch.before[0] + share * (stretch.before[1] - stretch.before[0]);
      const [start, middle, end] = stations([hourBefore, hourBefore], [hour, hour]);
      const frame = ([from]: Span) => ({ [at]: percent(from) });
      animations.push(tick.animate(frames(frame(start), frame(middle), frame(end)), timing));
    });

    // "genießen" stays at the end of the bar.
    const end = drawing.querySelector<HTMLElement>('.schedule__end');
    if (end) {
      const length = isHorizontal ? bar.offsetWidth : bar.offsetHeight;
      const [, middle] = stations(
        [before.first, before.first + before.hours],
        [after.first, after.first + after.hours],
      );
      const shift = (edge: number) => ({
        transform: `translate${isHorizontal ? 'X' : 'Y'}(${(((edge - 100) / 100) * length).toFixed(1)}px)`,
      });
      animations.push(end.animate(frames(shift(100), shift(middle[1]), shift(100)), timing));
    }

    // Everything written waits and then stands in one step.
    drawing
      .querySelectorAll<HTMLElement>(
        '.schedule__chip, .sh__mark, .sv__mark, .sh__day, .sv__day, .schedule__note, .sh__stroke',
      )
      .forEach((text) => animations.push(text.animate({ opacity: [0, 0] }, timing)));

    running = { animations, ghosts };
    Promise.all(animations.map((animation) => animation.finished)).then(finish, () => undefined);
  };

  const showPlan = (id: string) => {
    if (id === shown) return;
    finish();
    const from = shown;
    shown = id;
    buttons.forEach((button) =>
      button.setAttribute('aria-pressed', String(button.dataset.n5PlanOption === id)),
    );
    figures.forEach((figure) => (figure.hidden = figure.dataset.plan !== id));
    if (mode !== 'pen' && !isStill()) travel(from, id);
  };

  const onClick = (event: MouseEvent) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>(
      '[data-n5-plan-option]',
    );
    if (button?.dataset.n5PlanOption) showPlan(button.dataset.n5PlanOption);
  };
  root.addEventListener('click', onClick);

  // The demo: to the other plan, as a click on the real button.
  const show = () => buttons.find((button) => button.dataset.n5PlanOption !== shown)?.click();
  // The plan of the site draws itself when it comes into view; that is its first run.
  cleanups.push(bindDemo(root, show, { auto: mode !== 'pen' }));
  cleanups.push(onStillChange(finish));

  return () => {
    finish();
    root.removeEventListener('click', onClick);
    cleanups.forEach((cleanup) => cleanup());
  };
}
