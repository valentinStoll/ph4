// Day and daypart vocabulary for schedules and the recipe PDF (SPEC §4, §6).
// The content schema (src/content.config.ts) validates against these lists.

/** Day labels for `schedule.start.day`, in chronological order. */
export const SCHEDULE_DAYS = ['vorabend', 'tag 1', 'tag 2'] as const;
export type ScheduleDay = (typeof SCHEDULE_DAYS)[number];

/**
 * Day index relative to the baking day: vorabend is the evening before
 * (day 0), "tag 1" the first full day, "tag 2" the second. Used by the
 * schedule bar (task 2.2) to place the start hour on the day axis.
 */
export const SCHEDULE_DAY_INDEX: Record<ScheduleDay, number> = {
  vorabend: 0,
  'tag 1': 1,
  'tag 2': 2,
};

/**
 * Parts of the day used as labels below the schedule bar and as the left
 * column of the PDF (SPEC §6). `vorabend` doubles as a daypart in the PDF.
 */
export const DAYPARTS = [
  'vorabend',
  'morgens',
  'mittags',
  'nachmittags',
  'abends',
  'nachts',
] as const;
export type Daypart = (typeof DAYPARTS)[number];

/** Segment kinds of the schedule bar, in legend order (SPEC §6 fills). */
export const SEGMENT_KINDS = ['starter', 'dough', 'fridge', 'oven', 'cool'] as const;
export type SegmentKind = (typeof SEGMENT_KINDS)[number];

/** Legend labels per segment kind (German UI text). */
export const SEGMENT_KIND_LABELS: Record<SegmentKind, string> = {
  starter: 'starter',
  dough: 'teig',
  fridge: 'kühlschrank',
  oven: 'ofen',
  cool: 'auskühlen',
};

// ---------------------------------------------------------------------------
// Schedule bar geometry (task 2.2, SPEC §6). Pure functions: hours on the
// schedule axis are converted to percentages of the whole span and to example
// clock times. buildScheduleView() prepares everything the components
// (ScheduleBar*.astro) draw; layout itself is CSS.
// ---------------------------------------------------------------------------

/** Minimal schedule shape (matches `RecipeSchedule` from the content schema). */
export interface ScheduleInput {
  start: { day: ScheduleDay; clock: string };
  segments: { from: number; to: number; kind: SegmentKind; label: string; duration: string }[];
  ticks: number[];
  notes: { at: number; text: string; row: number; align: 'left' | 'right' }[];
}

/** Day bands shorter than this stay unlabeled (SPEC §6: "~2.5h"). */
export const MIN_LABELED_PART_HOURS = 2.5;
/**
 * Segments shorter than this get no chip (Zeit-Runde5: 2 h segments carry a
 * chip, 1.5 h and shorter do not).
 */
export const MIN_CHIP_HOURS = 2;
/** Example clock marks every three hours (Zeit-Runde5 "Beispiel"). */
export const CLOCK_MARK_STEP_HOURS = 3;

/** A labelled stretch of the axis, in schedule hours. */
export interface AxisBand {
  from: number;
  to: number;
  /** Empty when the band is too short to carry its label. */
  label: string;
}

/** "21:00" → 21, "07:30" → 7.5 */
export function clockToHours(clock: string): number {
  const [hours, minutes] = clock.split(':').map(Number);
  return hours + minutes / 60;
}

/** 21.5 → "21:30", 25 → "01:00" (wraps at midnight). */
export function formatClock(clockHours: number): string {
  const totalMinutes = Math.round(clockHours * 60);
  const minutesOfDay = ((totalMinutes % 1440) + 1440) % 1440;
  const hours = Math.floor(minutesOfDay / 60);
  const minutes = minutesOfDay % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
}

/** First and last hour covered by the segments. */
export function scheduleSpan(schedule: ScheduleInput): { start: number; end: number } {
  const { segments } = schedule;
  if (segments.length === 0) return { start: 0, end: 0 };
  return { start: segments[0].from, end: segments[segments.length - 1].to };
}

/** Converts schedule hours to a percentage of the span (0–100). */
export function percentOnAxis(schedule: ScheduleInput, hour: number): number {
  const { start, end } = scheduleSpan(schedule);
  return end > start ? ((hour - start) / (end - start)) * 100 : 0;
}

/** Schedule hour as a CSS percentage of the span, e.g. "42.000%". */
export function toAxisPercent(schedule: ScheduleInput, hour: number): string {
  return `${percentOnAxis(schedule, hour).toFixed(3)}%`;
}

/** A duration in hours as a CSS percentage of the span (width/height). */
export function lengthOnAxis(schedule: ScheduleInput, hours: number): string {
  const { start, end } = scheduleSpan(schedule);
  const percent = end > start ? (hours / (end - start)) * 100 : 0;
  return `${percent.toFixed(3)}%`;
}

/** Hours since the start of the start day (midnight) at schedule hour 0. */
function startClockHours(schedule: ScheduleInput): number {
  return clockToHours(schedule.start.clock);
}

/** Day label for a day offset from the start day ("vorabend" + 1 → "tag 1"). */
export function dayLabel(schedule: ScheduleInput, dayOffset: number): string {
  const index = SCHEDULE_DAY_INDEX[schedule.start.day] + dayOffset;
  return SCHEDULE_DAYS[index] ?? `tag ${index}`;
}

/** Example clock time and day label at a schedule hour (start clock + hours). */
export function exampleTimeAt(schedule: ScheduleInput, hour: number) {
  const clockHours = startClockHours(schedule) + hour;
  return {
    day: dayLabel(schedule, Math.floor(clockHours / 24)),
    clock: formatClock(clockHours),
  };
}

/**
 * Splits the span into bands at every hour where the clock passes one of
 * `boundaries` (hours of the day), labelling each band with `labelAt`.
 */
function bandsAtClockBoundaries(
  schedule: ScheduleInput,
  boundaries: number[],
  labelAt: (clockHours: number) => string,
  minLabeledHours: number,
): AxisBand[] {
  const { start, end } = scheduleSpan(schedule);
  if (end <= start) return [];
  const offset = startClockHours(schedule);
  const cuts: number[] = [];
  const firstDay = Math.floor((start + offset) / 24);
  const lastDay = Math.ceil((end + offset) / 24);
  for (let day = firstDay; day <= lastDay; day++) {
    for (const boundary of boundaries) {
      const hour = day * 24 + boundary - offset;
      if (hour > start && hour < end) cuts.push(hour);
    }
  }
  const edges = [start, ...cuts.sort((a, b) => a - b), end];
  const bands: AxisBand[] = [];
  for (let i = 0; i < edges.length - 1; i++) {
    const from = edges[i];
    const to = edges[i + 1];
    bands.push({
      from,
      to,
      label: to - from >= minLabeledHours ? labelAt(from + offset) : '',
    });
  }
  return bands;
}

/** Day bands split at midnight (vorabend / tag 1 / tag 2). */
export function dayBands(schedule: ScheduleInput): AxisBand[] {
  return bandsAtClockBoundaries(
    schedule,
    [0],
    (clockHours) => dayLabel(schedule, Math.floor(clockHours / 24)),
    MIN_LABELED_PART_HOURS,
  );
}

/**
 * Marks closer to the start label than this share of the span are dropped
 * (≈ 40px on the narrowest desktop bar, more on the vertical one).
 */
export const MIN_CLOCK_MARK_GAP = 0.07;

/**
 * Example clock marks (always shown): the start time first, then every full
 * 3rd hour of the day inside the span, except marks that would crowd the
 * start label.
 */
export function clockMarks(schedule: ScheduleInput): { at: number; clock: string }[] {
  const { start, end } = scheduleSpan(schedule);
  if (end <= start) return [];
  const offset = startClockHours(schedule);
  const marks = [{ at: start, clock: formatClock(start + offset) }];
  const first = Math.ceil((start + offset) / CLOCK_MARK_STEP_HOURS) * CLOCK_MARK_STEP_HOURS;
  for (let clockHours = first; clockHours - offset <= end; clockHours += CLOCK_MARK_STEP_HOURS) {
    const at = clockHours - offset;
    if ((at - start) / (end - start) >= MIN_CLOCK_MARK_GAP) {
      marks.push({ at, clock: formatClock(clockHours) });
    }
  }
  return marks;
}

/** Notes sorted by time (stable), as the vertical layout stacks them. */
export function notesInTimeOrder<T extends { at: number }>(notes: T[]): T[] {
  return notes
    .map((note, index) => ({ note, index }))
    .sort((a, b) => a.note.at - b.note.at || a.index - b.index)
    .map(({ note }) => note);
}

// ---------------------------------------------------------------------------
// View model for the schedule bar components.
// ---------------------------------------------------------------------------

/** A stretch on the axis as CSS percentages (`left`/`top`, `width`/`height`). */
export interface AxisPlacement {
  offset: string;
  length: string;
}

export interface ScheduleSegmentView extends AxisPlacement {
  kind: SegmentKind;
  label: string;
  duration: string;
  /** Centre of the segment (vertical chips). */
  middle: string;
  hasChip: boolean;
}

export interface ScheduleBandView extends AxisPlacement {
  /** Empty when the band is too short to carry its label. */
  label: string;
}

export interface ScheduleView {
  isEmpty: boolean;
  segments: ScheduleSegmentView[];
  /** Segments long enough for a chip (vertical layout draws them apart). */
  chipSegments: ScheduleSegmentView[];
  /** Hand-step ticks as axis offsets. */
  ticks: string[];
  dayBands: ScheduleBandView[];
  clockLabels: { offset: string; clock: string }[];
  /** Horizontal notes, written diagonally upwards from their tick (see layoutHorizontalNotes). */
  horizontalNotes: HorizontalNote[];
  /** Vertical room in px the rotated horizontal notes need above the bar. */
  horizontalNotesHeight: number;
  /** Vertical notes in time order; `offset` is the centre in px on the vertical bar. */
  verticalNotes: { text: string; offset: string }[];
  /** Notes in time order with their example time (screen-reader list). */
  notesInOrder: { at: number; text: string }[];
  /** Legend entries for the segment kinds that occur, in SEGMENT_KINDS order. */
  legend: { kind: SegmentKind; label: string }[];
}

/** A diagonal note on the horizontal bar. */
export interface HorizontalNote {
  text: string;
  /** Tick position on the axis (CSS percentage). */
  offset: string;
  /** Sideways shift in px when the note would otherwise hit a neighbour (0 = none). */
  shift: number;
  /** Rotation in degrees, counter-clockwise (positive = upwards). */
  angle: number;
}

/** Upward angles (deg), cycled by note index: varied, but stable between builds. */
const NOTE_ANGLES = [38, 52, 31, 46, 55, 35, 49, 42];
const NOTE_ANGLE_FALLBACKS = [30, 34, 38, 42, 46, 50, 55];
/** Approximate Rock Salt 11px metrics, measured in the browser. */
const NOTE_CHAR_PX = 7.2;
const NOTE_BOX_HEIGHT_PX = 14;
/** Narrowest horizontal bar the layout is computed for (bar width at a 768px viewport is 602px). */
const NOTE_LAYOUT_BAR_PX = 600;
const NOTE_GAP_PX = 4;
const NOTE_SHIFT_STEP_PX = 6;
/** Distance of the note baseline above the bar (clears the 6px tick overhang). */
export const NOTE_BASELINE_PX = 9;

type Point = [number, number];

/** Corners of the rotated text box, origin at the note start, y up. */
function noteQuad(x: number, width: number, angle: number): Point[] {
  const rad = (angle * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  const pad = NOTE_GAP_PX / 2;
  return (
    [
      [-pad, -pad],
      [width + pad, -pad],
      [width + pad, NOTE_BOX_HEIGHT_PX + pad],
      [-pad, NOTE_BOX_HEIGHT_PX + pad],
    ] as Point[]
  ).map(([u, v]): Point => [x + u * cos - v * sin, u * sin + v * cos]);
}

/** Separating-axis test for two convex quads. */
function quadsOverlap(a: Point[], b: Point[]): boolean {
  for (const quad of [a, b]) {
    for (let i = 0; i < quad.length; i++) {
      const [x1, y1] = quad[i];
      const [x2, y2] = quad[(i + 1) % quad.length];
      const axis: Point = [y1 - y2, x2 - x1];
      const project = (points: Point[]) => {
        const values = points.map(([x, y]) => x * axis[0] + y * axis[1]);
        return [Math.min(...values), Math.max(...values)];
      };
      const [minA, maxA] = project(a);
      const [minB, maxB] = project(b);
      if (maxA <= minB || maxB <= minA) return false;
    }
  }
  return true;
}

/**
 * Diagonal notes (Valentin's feedback on B-071): every note starts at its
 * tick and rises at its own angle. The layout is computed at build time for
 * a nominal bar width; a note that would hit an earlier one is shifted
 * sideways (drawn with a leader line back to its tick).
 */
function layoutHorizontalNotes(schedule: ScheduleInput): {
  notes: HorizontalNote[];
  height: number;
} {
  const placed: Point[][] = [];
  let height = 0;
  const notes = notesInTimeOrder(schedule.notes).map((note, index) => {
    const preferred = NOTE_ANGLES[index % NOTE_ANGLES.length];
    const width = note.text.length * NOTE_CHAR_PX;
    const tickX = (percentOnAxis(schedule, note.at) / 100) * NOTE_LAYOUT_BAR_PX;
    // Try the preferred angle first, then the others; shift sideways only if none fits.
    let angle = preferred;
    let shift = Infinity;
    for (const candidate of [preferred, ...NOTE_ANGLE_FALLBACKS]) {
      let candidateShift = 0;
      while (
        placed.some((quad) =>
          quadsOverlap(quad, noteQuad(tickX + candidateShift, width, candidate)),
        )
      ) {
        candidateShift += NOTE_SHIFT_STEP_PX;
      }
      if (candidateShift < shift) {
        shift = candidateShift;
        angle = candidate;
      }
      if (shift === 0) break;
    }
    placed.push(noteQuad(tickX + shift, width, angle));
    const rad = (angle * Math.PI) / 180;
    height = Math.max(height, width * Math.sin(rad) + NOTE_BOX_HEIGHT_PX * Math.cos(rad));
    return {
      text: note.text,
      offset: toAxisPercent(schedule, note.at),
      shift,
      angle,
    };
  });
  return { notes, height: Math.ceil(height) };
}

/** Height of the vertical bar in px; the single source for `--sv-height` (set inline by ScheduleBarVertical). */
export const VERTICAL_BAR_PX = 760;
const NOTE_LINE_PX = 13.2;
/** Room for the -2deg tilt of a note box. */
const NOTE_TILT_PX = 5;
/**
 * Characters (with the arrow) that fit on one line of the note column at the
 * narrowest supported phone (360px: about 114px). Wider phones wrap less, so
 * the nudge is only ever a little generous there (B-062).
 */
const NOTE_LINE_CHARS = 15;

/** Greedy word-wrap estimate of the lines a note (with its arrow) needs. */
function estimateNoteLines(text: string): number {
  let lines = 1;
  let used = 2; // "← "
  for (const word of text.split(' ')) {
    const needed = used === 2 ? word.length : word.length + 1;
    if (used + needed > NOTE_LINE_CHARS && used > 2) {
      lines += 1;
      used = word.length;
    } else {
      used += needed;
    }
  }
  return lines;
}

/**
 * Each vertical note is centred on its own hour; only when the (estimated)
 * box of the previous note would touch it, it moves down by the missing px.
 */
function placeVerticalNotes(
  schedule: ScheduleInput,
  notes: { at: number; text: string }[],
): { text: string; offset: string }[] {
  let previousEdge = -Infinity;
  return notes.map((note) => {
    const lines = estimateNoteLines(note.text);
    const half = (lines * NOTE_LINE_PX + NOTE_TILT_PX) / 2;
    const own = (percentOnAxis(schedule, note.at) / 100) * VERTICAL_BAR_PX;
    const centre = Math.max(own, previousEdge + half);
    previousEdge = centre + half;
    return { text: note.text, offset: `${centre.toFixed(1)}px` };
  });
}

/** Everything the schedule bar draws, derived from the schedule data. */
export function buildScheduleView(schedule: ScheduleInput): ScheduleView {
  const place = (from: number, to: number): AxisPlacement => ({
    offset: toAxisPercent(schedule, from),
    length: lengthOnAxis(schedule, to - from),
  });
  const toBandView = (band: AxisBand): ScheduleBandView => ({
    ...place(band.from, band.to),
    label: band.label,
  });

  const segments = schedule.segments.map((segment) => ({
    ...place(segment.from, segment.to),
    kind: segment.kind,
    label: segment.label,
    duration: segment.duration,
    middle: toAxisPercent(schedule, (segment.from + segment.to) / 2),
    hasChip: segment.to - segment.from >= MIN_CHIP_HOURS,
  }));

  const notesInOrder = notesInTimeOrder(schedule.notes);
  const horizontal = layoutHorizontalNotes(schedule);
  const kindsPresent = new Set(schedule.segments.map((segment) => segment.kind));

  return {
    isEmpty: schedule.segments.length === 0,
    segments,
    chipSegments: segments.filter((segment) => segment.hasChip),
    ticks: schedule.ticks.map((tick) => toAxisPercent(schedule, tick)),
    dayBands: dayBands(schedule).map(toBandView),
    clockLabels: clockMarks(schedule).map((mark) => ({
      offset: toAxisPercent(schedule, mark.at),
      clock: mark.clock,
    })),
    horizontalNotes: horizontal.notes,
    horizontalNotesHeight: horizontal.height,
    verticalNotes: placeVerticalNotes(schedule, notesInOrder),
    notesInOrder,
    legend: SEGMENT_KINDS.filter((kind) => kindsPresent.has(kind)).map((kind) => ({
      kind,
      label: SEGMENT_KIND_LABELS[kind],
    })),
  };
}
