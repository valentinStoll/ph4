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
  notes: {
    at: number;
    text: string;
    row: number;
    align: 'left' | 'right';
    /** The amounts at which the note shows; without it at every amount. */
    factors?: number[];
  }[];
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
/** Horizontal chips: inset from the segment's right end (Zeit-Runde5). */
const CHIP_INSET_PX = 6;
/** Chip padding (2 × 6px) around its mono text; the lettering has no frame (Z, 2026-12-23). */
const CHIP_FRAME_PX = 12;
/** Letter spacing of the chip text in em (--track-mono, tokens.css), after every glyph. */
const CHIP_TRACK_EM = 0.03;
/** Least gap between two horizontal chips. */
const CHIP_GAP_PX = 4;

/** Widest chip line in characters (the chip font is monospaced). */
function chipChars(segment: { label: string; duration: string }): number {
  return Math.max([...segment.label].length, [...segment.duration].length);
}

/**
 * `right` of each horizontal chip (see ScheduleSegmentView.chipInset): the
 * next chip ends its own inset before its segment's end and is chipChars ch
 * (plus the letter spacing) wide; this chip has to end CHIP_GAP_PX before
 * that chip starts. The next chip's inset is CHIP_INSET_PX unless a third
 * chip pushes it left in turn (design-7.3: three chips in a row around a
 * short segment, BR-05 overnight);
 * then its own expression is nested, with its % rescaled to this segment.
 */
function chipInsets(segments: ScheduleInput['segments'], hasChip: boolean[]): string[] {
  const plainInset = `${CHIP_INSET_PX}px`;
  /** Inset of chip `index`; percentages count against a segment `hours` long. */
  const insetOf = (index: number, hours: number): string => {
    const nextIndex = hasChip.findIndex((chip, candidate) => chip && candidate > index);
    if (nextIndex < 0) return plainInset;
    const next = segments[nextIndex];
    // Distance between the two segment ends, in % of the reference width.
    const distance = ((next.to - segments[index].to) / hours) * 100;
    const nextInset = insetOf(nextIndex, hours);
    const frame = CHIP_FRAME_PX + CHIP_GAP_PX;
    const needed =
      nextInset === plainInset ? `${frame + CHIP_INSET_PX}px` : `${frame}px + ${nextInset}`;
    const chars = chipChars(next);
    const text = `${chars}ch + ${(chars * CHIP_TRACK_EM).toFixed(2)}em`;
    return `max(${plainInset}, ${text} + ${needed} - ${distance.toFixed(3)}%)`;
  };
  return segments.map((segment, index) =>
    hasChip[index] ? insetOf(index, segment.to - segment.from) : plainInset,
  );
}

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
  /**
   * Horizontal chips: CSS `right` of the chip inside its segment. 6px as in
   * Zeit-Runde5, more when the next chip reaches left past this segment's end
   * (a short segment like "auskühlen" behind a long one), so chips never
   * overlap (B-088). Resolved against the segment width (percentages) and the
   * chip's mono font (`ch`).
   */
  chipInset: string;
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
  verticalNotes: { text: string; offset: string; factors?: number[] }[];
  /** Notes in time order with their example time (screen-reader list). */
  notesInOrder: { at: number; text: string; factors?: number[] }[];
  /** Legend entries for the segment kinds that occur, in SEGMENT_KINDS order. */
  legend: { kind: SegmentKind; label: string }[];
}

/** A diagonal note on the horizontal bar. */
export interface HorizontalNote {
  text: string;
  /** The amounts at which the note shows; without it at every amount. */
  factors?: number[];
  /** Tick position on the axis (CSS percentage). */
  offset: string;
  /** Note start relative to the tick centre at the top of the tick, in px (y up). */
  startX: number;
  startY: number;
  /** Rotation in degrees, counter-clockwise (positive = upwards). */
  angle: number;
  /** Index of the cluster of close ticks the note belongs to (fanned together). */
  cluster: number;
  /** Hand-drawn connector from the tick to the note start (SVG path, y down). */
  strokePath: string;
}

/** Fan of a cluster: the first note rises steepest, the last flattest (B-076). */
const FAN_STEEPEST_DEG = 55;
const FAN_FLATTEST_DEG = 30;
/** Isolated notes: a mid angle with a small, stable variation by note index. */
const SINGLE_NOTE_DEG = 42;
const SINGLE_NOTE_VARIATION_DEG = [0, -4, 3, -2, 5, -5, 2];
/** Start heights above the tick top (px), cycled by note index: no common baseline. */
const NOTE_START_HEIGHTS_PX = [13, 19, 15, 22, 14, 18];
/** The connector leans a little steeper than its text, like a quick pencil stroke. */
const STROKE_EXTRA_DEG = 14;
const STROKE_MAX_DEG = 72;
/** Connectors never get flatter than this (they must read as slanted strokes). */
const STROKE_MIN_DEG = 22;
/** The connector stops short of the text. */
const STROKE_GAP_PX = 2;
/**
 * Metrics of the own hand at 17.6px (11px × --hand-scale), measured in the
 * browser over all visible notes of the seven recipes at 1512px: 7.6px per
 * character on average, up to 8.9px for short notes (Rock Salt 11px had 7.1px);
 * 8px keeps the last notes inside the narrowest bar (768px). 18px line box
 * (the .sh__note line-height), room for ascenders and descenders.
 */
const NOTE_CHAR_PX = 8;
const NOTE_BOX_HEIGHT_PX = 18;
/** Ticks closer than this (at the nominal bar) form one cluster. */
const NOTE_CLUSTER_GAP_PX = 4 * NOTE_BOX_HEIGHT_PX;
/** Narrowest horizontal bar the layout is computed for (bar width at a 768px viewport is 602px). */
const NOTE_LAYOUT_BAR_PX = 600;
/** Room right of the bar a note may use ("genießen" column and page margin). */
const NOTE_RIGHT_ALLOWANCE_PX = 90;
const NOTE_GAP_PX = 4;
const NOTE_LIFT_STEP_PX = 3;
const NOTE_SHIFT_STEP_PX = 4;
const NOTE_MAX_NUDGE_PX = 120;

type Point = [number, number];

/** Corners of the rotated text box starting at (x, y), y up. */
function noteQuad(x: number, y: number, width: number, angle: number): Point[] {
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
  ).map(([u, v]): Point => [x + u * cos - v * sin, y + u * sin + v * cos]);
}

/** A thin quad around the connector from the tick top (x, 0) to (x + dx, dy). */
function strokeQuad(x: number, dx: number, dy: number): Point[] {
  const length = Math.hypot(dx, dy) || 1;
  const nx = (-dy / length) * 1.5;
  const ny = (dx / length) * 1.5;
  return [
    [x - nx, -ny],
    [x + dx - nx, dy - ny],
    [x + dx + nx, dy + ny],
    [x + nx, ny],
  ];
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

/** Groups consecutive notes whose ticks are closer than NOTE_CLUSTER_GAP_PX. */
function clusterNotes(tickXs: number[]): number[][] {
  const clusters: number[][] = [];
  tickXs.forEach((x, index) => {
    const current = clusters[clusters.length - 1];
    if (current && x - tickXs[current[current.length - 1]] < NOTE_CLUSTER_GAP_PX) {
      current.push(index);
    } else {
      clusters.push([index]);
    }
  });
  return clusters;
}

/** Angles of one cluster: fanned from steep to flat; flattened less if the last note would run off the right. */
function clusterAngles(members: number[], tickXs: number[], widths: number[]): number[] {
  if (members.length === 1) {
    const index = members[0];
    let angle =
      SINGLE_NOTE_DEG + SINGLE_NOTE_VARIATION_DEG[index % SINGLE_NOTE_VARIATION_DEG.length];
    while (exceedsRight(tickXs[index], widths[index], angle) && angle < FAN_STEEPEST_DEG)
      angle += 1;
    return [angle];
  }
  let flattest = FAN_FLATTEST_DEG;
  const fan = () =>
    members.map(
      (_, position) =>
        FAN_STEEPEST_DEG - ((FAN_STEEPEST_DEG - flattest) * position) / (members.length - 1),
    );
  // Up to 5° short of the steepest (was 10° with Rock Salt): the own hand's
  // longer notes need the steeper fan at the narrowest bar (768px).
  while (
    flattest < FAN_STEEPEST_DEG - 5 &&
    fan().some((angle, position) =>
      exceedsRight(tickXs[members[position]], widths[members[position]], angle),
    )
  ) {
    flattest += 1;
  }
  return fan().map((angle) => Math.round(angle));
}

function exceedsRight(tickX: number, width: number, angle: number): boolean {
  const reach = tickX + width * Math.cos((angle * Math.PI) / 180) + 12;
  return reach > NOTE_LAYOUT_BAR_PX + NOTE_RIGHT_ALLOWANCE_PX;
}

/** A slightly bowed pencil stroke from the tick (bottom left) to the note start (top right). */
function connectorPath(dx: number, dy: number): string {
  const length = Math.hypot(dx, dy);
  const endX = dx - (dx / length) * STROKE_GAP_PX;
  const endY = dy - (dy / length) * STROKE_GAP_PX;
  // Bow to the upper left by ~5 % of the length.
  const bow = length * 0.05;
  const controlX = endX / 2 - (dy / length) * bow;
  const controlY = endY / 2 + (dx / length) * bow;
  const toSvg = (x: number, y: number) => `${x.toFixed(1)} ${(dy - y).toFixed(1)}`;
  return `M${toSvg(0, 0)} Q${toSvg(controlX, controlY)} ${toSvg(endX, endY)}`;
}

/**
 * Diagonal handwritten notes (B-071, B-076). Every note starts a little above
 * its tick, joined to it by a slanted pencil stroke; start heights vary so the
 * notes do not sit on one baseline. Notes with close ticks form a cluster and
 * fan out (first steepest, last flattest). The layout is computed at build
 * time for a nominal bar width; a note that would hit an earlier note or
 * stroke starts higher, or further right with a flatter stroke.
 */
function layoutHorizontalNotes(schedule: ScheduleInput): {
  notes: HorizontalNote[];
  height: number;
} {
  const ordered = notesInTimeOrder(schedule.notes);
  const tickXs = ordered.map(
    (note) => (percentOnAxis(schedule, note.at) / 100) * NOTE_LAYOUT_BAR_PX,
  );
  const widths = ordered.map((note) => note.text.length * NOTE_CHAR_PX);
  const clusters = clusterNotes(tickXs);
  const angles: number[] = [];
  const clusterOf: number[] = [];
  clusters.forEach((members, clusterIndex) => {
    clusterAngles(members, tickXs, widths).forEach((angle, position) => {
      angles[members[position]] = angle;
      clusterOf[members[position]] = clusterIndex;
    });
  });

  // Nudges (lift, shift) ordered by how far they move the note.
  const nudges: [number, number][] = [];
  for (let lift = 0; lift <= NOTE_MAX_NUDGE_PX; lift += NOTE_LIFT_STEP_PX) {
    for (let shift = 0; shift <= NOTE_MAX_NUDGE_PX; shift += NOTE_SHIFT_STEP_PX) {
      nudges.push([lift, shift]);
    }
  }
  nudges.sort((a, b) => a[0] + a[1] - (b[0] + b[1]) || a[0] - b[0]);

  const placed: Point[][] = [];
  let height = 0;
  const notes = ordered.map((note, index) => {
    const angle = angles[index];
    const strokeRad = (Math.min(angle + STROKE_EXTRA_DEG, STROKE_MAX_DEG) * Math.PI) / 180;
    const baseHeight = NOTE_START_HEIGHTS_PX[index % NOTE_START_HEIGHTS_PX.length];
    const tickX = tickXs[index];
    let start: Point = [baseHeight / Math.tan(strokeRad), baseHeight];
    for (const [lift, shift] of nudges) {
      const dy = baseHeight + lift;
      const dx = dy / Math.tan(strokeRad) + shift;
      if ((Math.atan2(dy, dx) * 180) / Math.PI < STROKE_MIN_DEG) continue;
      const box = noteQuad(tickX + dx, dy, widths[index], angle);
      const stroke = strokeQuad(tickX, dx, dy);
      if (!placed.some((other) => quadsOverlap(other, box) || quadsOverlap(other, stroke))) {
        start = [dx, dy];
        break;
      }
    }
    const [dx, dy] = start;
    placed.push(noteQuad(tickX + dx, dy, widths[index], angle), strokeQuad(tickX, dx, dy));
    const rad = (angle * Math.PI) / 180;
    height = Math.max(
      height,
      dy + widths[index] * Math.sin(rad) + NOTE_BOX_HEIGHT_PX * Math.cos(rad),
    );
    return {
      text: note.text,
      factors: note.factors,
      offset: toAxisPercent(schedule, note.at),
      startX: Math.round(dx * 10) / 10,
      startY: Math.round(dy * 10) / 10,
      angle,
      cluster: clusterOf[index],
      strokePath: connectorPath(dx, dy),
    };
  });
  return { notes, height: Math.ceil(height) + 2 };
}

/** Height of the vertical bar in px; the single source for `--sv-height` (set inline by ScheduleBarVertical). */
export const VERTICAL_BAR_PX = 760;
const NOTE_LINE_PX = 13.2;
/** Room for the -2deg tilt of a note box. */
const NOTE_TILT_PX = 5;
/**
 * Room above the bar's start for the first note (half a two-line note): a
 * longer first note moves down instead of reaching into the heading.
 */
const NOTE_TOP_ROOM_PX = 16;
/**
 * Characters (with the arrow) that fit on one line of the note column at the
 * narrowest supported phone (360px: about 114px). Wider phones wrap less, so
 * the nudge is only ever a little generous there (B-062). 12 for the own hand (15 for
 * Rock Salt): its widths vary more from note to note.
 */
const NOTE_LINE_CHARS = 12;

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
  notes: { at: number; text: string; factors?: number[] }[],
): { text: string; offset: string; factors?: number[] }[] {
  let previousEdge = -NOTE_TOP_ROOM_PX;
  return notes.map((note) => {
    const lines = estimateNoteLines(note.text);
    const half = (lines * NOTE_LINE_PX + NOTE_TILT_PX) / 2;
    const own = (percentOnAxis(schedule, note.at) / 100) * VERTICAL_BAR_PX;
    const centre = Math.max(own, previousEdge + half);
    previousEdge = centre + half;
    return { text: note.text, offset: `${centre.toFixed(1)}px`, factors: note.factors };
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

  const hasChip = schedule.segments.map((segment) => segment.to - segment.from >= MIN_CHIP_HOURS);
  const insets = chipInsets(schedule.segments, hasChip);
  const segments = schedule.segments.map((segment, index) => ({
    ...place(segment.from, segment.to),
    kind: segment.kind,
    label: segment.label,
    duration: segment.duration,
    middle: toAxisPercent(schedule, (segment.from + segment.to) / 2),
    hasChip: hasChip[index],
    chipInset: insets[index],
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
