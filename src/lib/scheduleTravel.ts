/**
 * The Beispiel-Zeitplan travels to the other plan (night round N5-02b,
 * Valentin 2026-12-22: "N5-02b nehmen"). When the plan is switched, every
 * stretch of the bar travels from its place in the old plan to its place in
 * the new one in one base beat (0.7 s, --ease-sweep), instead of the plan
 * drawing itself again (src/lib/scheduleDraws.ts keeps the first appearance).
 * A stretch that only the old plan has closes towards its neighbour, one that
 * only the new plan has opens from there. The night in the fridge keeps its
 * black while it travels to the proof that takes its place.
 *
 * Only the bar travels. Clock times, day marks, labels and the pencil notes
 * of the new plan wait and stand in one step once the bar has arrived.
 *
 * Which stretch is which (checked for every recipe with two plans): first the
 * same label and duration in the same order ("starter 3–6 h", "ofen
 * 40–45 min"); in the gaps between such pairs the same label ("stockgare",
 * "stückgare"), then the same kind (the proof in the form and the proof after
 * the night), then what is left in order (the night in the fridge and the
 * proof it replaces). Each plan figure carries its hours on one clock in
 * `data-hours-axis` (ScheduleBar.astro).
 *
 * Left/top and width/height of at most about 25 small elements are animated;
 * the runs are paused until `play`, so a switch out of view can wait for the
 * plan to come into view. Reduced motion: the caller does not travel.
 */

/** One base beat. */
export const TRAVEL_MS = 700;

export interface AxisStretch {
  /** Hours since midnight of the evening before. */
  from: number;
  to: number;
  /** Label and duration, e.g. "stockgare 5–6 h". */
  name: string;
  label: string;
  kind: string;
}

/** Where a plan lies on the clock (ScheduleBar.astro writes it as JSON). */
export interface ScheduleAxis {
  first: number;
  hours: number;
  segments: AxisStretch[];
  ticks: number[];
}

type Span = [number, number];

export interface ScheduleTravel {
  play(): void;
  /** Cancels every animation and removes the ghosts: the new plan stands. */
  finish(): void;
}

/**
 * Which stretch of `before` is which stretch of `after`. Returns, per stretch
 * of `after`, the index in `before` or -1 (it opens). Pairs never cross.
 */
export function pairStretches(before: AxisStretch[], after: AxisStretch[]): number[] {
  const partner = after.map(() => -1);
  const same: ((a: AxisStretch, b: AxisStretch) => boolean)[] = [
    (a, b) => a.name === b.name,
    (a, b) => a.label === b.label,
    (a, b) => a.kind === b.kind,
    () => true,
  ];
  for (const matches of same) {
    // Walk the gaps between the pairs found so far.
    let beforeStart = 0;
    let afterStart = 0;
    const gaps: { before: [number, number]; after: [number, number] }[] = [];
    partner.forEach((beforeIndex, afterIndex) => {
      if (beforeIndex < 0) return;
      gaps.push({ before: [beforeStart, beforeIndex], after: [afterStart, afterIndex] });
      beforeStart = beforeIndex + 1;
      afterStart = afterIndex + 1;
    });
    gaps.push({ before: [beforeStart, before.length], after: [afterStart, after.length] });
    for (const gap of gaps) {
      let next = gap.after[0];
      for (let index = gap.before[0]; index < gap.before[1]; index += 1) {
        let found = -1;
        for (let at = next; at < gap.after[1]; at += 1) {
          if (matches(before[index], after[at])) {
            found = at;
            break;
          }
        }
        if (found < 0) continue;
        partner[found] = index;
        next = found + 1;
      }
    }
  }
  return partner;
}

export function readAxis(figure: HTMLElement): ScheduleAxis | null {
  try {
    return JSON.parse(figure.dataset.hoursAxis ?? 'null');
  } catch {
    return null;
  }
}

/** The drawing of a figure that is laid out now (laptop: horizontal, phone: vertical). */
function shownDrawing(figure: HTMLElement) {
  const horizontal = figure.querySelector<HTMLElement>('.schedule__horizontal');
  const isHorizontal = (horizontal?.getClientRects().length ?? 0) > 0;
  const drawing = isHorizontal
    ? horizontal
    : figure.querySelector<HTMLElement>('.schedule__vertical');
  return { drawing, isHorizontal };
}

/**
 * Builds the travel from the plan of `oldFigure` to the plan of `figure`
 * (already shown). All animations wait paused; null when the plans cannot be
 * paired (then the new plan simply stands).
 */
export function buildScheduleTravel(
  oldFigure: HTMLElement,
  figure: HTMLElement,
  onEnd: () => void,
): ScheduleTravel | null {
  const before = readAxis(oldFigure);
  const after = readAxis(figure);
  const { drawing, isHorizontal } = shownDrawing(figure);
  const bar = drawing?.querySelector<HTMLElement>('.schedule__bar');
  if (!before || !after || !drawing || !bar) return null;
  const segments = [...bar.querySelectorAll<HTMLElement>('.schedule__segment')];
  const ticks = [...bar.querySelectorAll<HTMLElement>('.sh__tick, .sv__tick')];
  if (segments.length !== after.segments.length) return null;
  const oldSegments = [
    ...oldFigure.querySelectorAll<HTMLElement>(
      `.schedule__${isHorizontal ? 'horizontal' : 'vertical'} .schedule__segment`,
    ),
  ];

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
  const travels: { element: HTMLElement; before: Span; after: Span }[] = segments.map(
    (element, index) => {
      const own = after.segments[index];
      const old = before.segments[partner[index]];
      const opening = old ? 0 : openingHour(index);
      return {
        element,
        before: old ? [old.from, old.to] : [opening, opening],
        after: [own.from, own.to],
      };
    },
  );

  // Ghosts: what only the old plan had closes; the night keeps its black while it travels.
  const ghosts: HTMLElement[] = [];
  const addGhost = (source: HTMLElement, spanBefore: Span, spanAfter: Span, first: boolean) => {
    const ghost = source.cloneNode(true) as HTMLElement;
    ghost.classList.add('schedule__ghost');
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
      // Closes towards the stretch that follows it (or the end).
      const nextPair = partner.find((beforeIndex) => beforeIndex > index);
      const closing =
        nextPair !== undefined
          ? after.segments[partner.indexOf(nextPair)].from
          : after.first + after.hours;
      addGhost(source, [old.from, old.to], [closing, closing], index === 0);
    } else if (old.kind === 'fridge' && after.segments[afterIndex].kind !== 'fridge') {
      addGhost(
        source,
        [old.from, old.to],
        [after.segments[afterIndex].from, after.segments[afterIndex].to],
        false,
      );
    }
  });

  const place = (hour: number, axis: ScheduleAxis) => ((hour - axis.first) / axis.hours) * 100;
  const percent = (value: number) => `${value.toFixed(3)}%`;
  const at = isHorizontal ? 'left' : 'top';
  const size = isHorizontal ? 'width' : 'height';
  const easing = getComputedStyle(document.documentElement).getPropertyValue('--ease-sweep').trim();
  const timing: KeyframeAnimationOptions = {
    duration: TRAVEL_MS,
    fill: 'both',
    easing: easing || 'ease-in-out',
  };
  const animations: Animation[] = [];
  const add = (element: Element, keyframes: Keyframe[] | PropertyIndexedKeyframes) => {
    const animation = element.animate(keyframes, timing);
    animation.pause();
    animations.push(animation);
  };

  for (const item of travels) {
    const from = [place(item.before[0], before), place(item.before[1], before)];
    const to = [place(item.after[0], after), place(item.after[1], after)];
    add(item.element, [
      { [at]: percent(from[0]), [size]: percent(from[1] - from[0]) },
      { [at]: percent(to[0]), [size]: percent(to[1] - to[0]) },
    ]);
  }

  // A "du" mark keeps its place inside its stretch: the same mark where both
  // plans have as many inside it, else the same share of the stretch.
  const inside = (marks: number[], [from, to]: Span) =>
    marks.filter((mark) => mark > from && mark < to);
  ticks.forEach((tick, index) => {
    const hour = after.ticks[index];
    if (hour === undefined) return;
    const own = travels.slice(0, segments.length);
    const stretch =
      own.find((item) => item.after[0] === hour) ??
      own.find((item) => item.after[0] <= hour && hour <= item.after[1]);
    if (!stretch) return;
    const marksAfter = inside(after.ticks, stretch.after);
    const marksBefore = inside(before.ticks, stretch.before);
    const length = stretch.after[1] - stretch.after[0];
    const share = length > 0 ? (hour - stretch.after[0]) / length : 0;
    const sameMark =
      marksAfter.length === marksBefore.length ? marksBefore[marksAfter.indexOf(hour)] : undefined;
    const hourBefore =
      sameMark ?? stretch.before[0] + share * (stretch.before[1] - stretch.before[0]);
    add(tick, [
      { [at]: percent(place(hourBefore, before)) },
      { [at]: percent(place(hour, after)) },
    ]);
  });

  // Everything written waits and then stands in one step.
  drawing
    .querySelectorAll<HTMLElement>(
      '.schedule__chip, .sh__mark, .sv__mark, .sh__day, .sv__day, .schedule__note, .sh__stroke',
    )
    .forEach((text) => add(text, { opacity: [0, 0] }));

  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    animations.forEach((animation) => animation.cancel());
    ghosts.forEach((ghost) => ghost.remove());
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
