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

// ---------------------------------------------------------------------------
// Schedule bar geometry (task 2.2, SPEC §6). Pure functions: hours on the
// schedule axis are converted to percentages of the whole span and to example
// clock times. Layout itself is CSS (ScheduleBar.astro).
// ---------------------------------------------------------------------------

/** Minimal schedule shape (matches `RecipeSchedule` from the content schema). */
export interface ScheduleInput {
  start: { day: ScheduleDay; clock: string };
  segments: { from: number; to: number; kind: string; label: string; duration: string }[];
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
