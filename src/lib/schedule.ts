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

/** Parts of the day shorter than this stay unlabeled (SPEC §6: "~2.5h"). */
export const MIN_LABELED_PART_HOURS = 2.5;
/**
 * Segments shorter than this get no chip (Zeit-Runde5: 2 h segments carry a
 * chip, 1.5 h and shorter do not).
 */
export const MIN_CHIP_HOURS = 2;
/** Example clock marks every three hours (Zeit-Runde5 "Beispiel"). */
export const CLOCK_MARK_STEP_HOURS = 3;

/**
 * Start hour (on the 24h clock) of each daypart, in order through the day.
 * Derived from the mockups: nachts 22–6, morgens 6–11, mittags 11–14,
 * nachmittags 14–18, abends 18–22.
 */
const DAYPART_STARTS: { hour: number; label: Daypart }[] = [
  { hour: 6, label: 'morgens' },
  { hour: 11, label: 'mittags' },
  { hour: 14, label: 'nachmittags' },
  { hour: 18, label: 'abends' },
  { hour: 22, label: 'nachts' },
];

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

/** A duration in hours as a fraction (0–1) of the span, for calc(). */
export function fractionOfSpan(schedule: ScheduleInput, hours: number): string {
  const { start, end } = scheduleSpan(schedule);
  return (end > start ? hours / (end - start) : 0).toFixed(5);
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

/** Daypart of a clock time (hours since midnight of any day). */
export function daypartAt(clockHours: number): Daypart {
  const hourOfDay = ((clockHours % 24) + 24) % 24;
  let current = DAYPART_STARTS[DAYPART_STARTS.length - 1].label; // nachts before 6
  for (const part of DAYPART_STARTS) {
    if (hourOfDay >= part.hour) current = part.label;
  }
  return current;
}

/** Daypart bands (morgens … nachts); short ones stay unlabeled. */
export function daypartBands(schedule: ScheduleInput): AxisBand[] {
  return bandsAtClockBoundaries(
    schedule,
    DAYPART_STARTS.map((part) => part.hour),
    daypartAt,
    MIN_LABELED_PART_HOURS,
  );
}

/** Example clock marks at every full 3rd hour of the day inside the span. */
export function clockMarks(schedule: ScheduleInput): { at: number; clock: string }[] {
  const { start, end } = scheduleSpan(schedule);
  if (end <= start) return [];
  const offset = startClockHours(schedule);
  const marks: { at: number; clock: string }[] = [];
  const first = Math.ceil((start + offset) / CLOCK_MARK_STEP_HOURS) * CLOCK_MARK_STEP_HOURS;
  for (let clockHours = first; clockHours - offset <= end; clockHours += CLOCK_MARK_STEP_HOURS) {
    marks.push({ at: clockHours - offset, clock: formatClock(clockHours) });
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
  daypartBands: ScheduleBandView[];
  clockLabels: { offset: string; clock: string }[];
  /** Horizontal notes, positioned at their hour on the axis. */
  horizontalNotes: { text: string; row: number; align: 'left' | 'right'; offset: string }[];
  /** Highest note row (horizontal layout reserves space for all rows). */
  maxNoteRow: number;
  /** Vertical notes in time order; each reserves the space to the next. */
  verticalNotes: { text: string; slotFraction: string }[];
  /** Space above the first vertical note, as a fraction of the span. */
  firstNoteFraction: string;
  /** Notes in time order with their example time (screen-reader list). */
  notesInOrder: { at: number; text: string }[];
  /** Legend entries for the segment kinds that occur, in SEGMENT_KINDS order. */
  legend: { kind: SegmentKind; label: string }[];
}

/** Everything the schedule bar draws, derived from the schedule data. */
export function buildScheduleView(schedule: ScheduleInput): ScheduleView {
  const { start } = scheduleSpan(schedule);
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
  const kindsPresent = new Set(schedule.segments.map((segment) => segment.kind));

  return {
    isEmpty: schedule.segments.length === 0,
    segments,
    chipSegments: segments.filter((segment) => segment.hasChip),
    ticks: schedule.ticks.map((tick) => toAxisPercent(schedule, tick)),
    dayBands: dayBands(schedule).map(toBandView),
    daypartBands: daypartBands(schedule).map(toBandView),
    clockLabels: clockMarks(schedule).map((mark) => ({
      offset: toAxisPercent(schedule, mark.at),
      clock: mark.clock,
    })),
    horizontalNotes: schedule.notes.map((note) => ({
      text: note.text,
      row: note.row,
      align: note.align,
      offset: toAxisPercent(schedule, note.at),
    })),
    maxNoteRow: Math.max(0, ...schedule.notes.map((note) => note.row)),
    verticalNotes: notesInOrder.map((note, index) => {
      const next = notesInOrder[index + 1];
      return {
        text: note.text,
        slotFraction: next ? fractionOfSpan(schedule, next.at - note.at) : '0',
      };
    }),
    firstNoteFraction:
      notesInOrder.length > 0 ? fractionOfSpan(schedule, notesInOrder[0].at - start) : '0',
    notesInOrder,
    legend: SEGMENT_KINDS.filter((kind) => kindsPresent.has(kind)).map((kind) => ({
      kind,
      label: SEGMENT_KIND_LABELS[kind],
    })),
  };
}
