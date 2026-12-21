// Starter jar (SPEC §4 item 4), drawn glass (aesthetics round, 2203c): the
// glass is a 2 px line in CSS, the text holds only the starter, made of four
// characters with a meaning (`:` dough, `o` small bubble, `O` large bubble,
// `~` surface). Pure functions, shared by the server render (still frame)
// and the client script (animation).
//
// Motion (2306b): every place keeps its character, the level moves one row
// per beat, and bubbles climb as gaps and burst at the surface.

/** One beat in milliseconds. */
export const JAR_BEAT_MS = 350;
/**
 * One loop of 48 beats (16.8 s): 9.8 s rising one row at a time, 4.2 s hold
 * at the peak, 2.1 s falling in three hard steps, 0.7 s rest at the start.
 */
export const JAR_BEATS_PER_LOOP = 48;
const RISE_BEATS = 28;
const HOLD_BEATS = 12;
const FALL_STEPS = 3;
const BEATS_PER_FALL_STEP = 2;
/**
 * Beat of the still frame (reduced motion, no JS) and of the first drawn
 * frame: the start of the hold, at the peak, stage "verdoppelt".
 */
export const JAR_STILL_BEAT = RISE_BEATS;
/** The jar has exactly three stages: fed, doubled, falling. */
export const JAR_STAGE_COUNT = 3;

/** Character grid of the art; the glass line is drawn on it in CSS. */
export const JAR_COLS = 47;
export const JAR_ROWS = 30;
/** Columns of the left and right wall, rows of the rim and the bottom. */
export const JAR_LEFT = 1;
export const JAR_RIGHT = 37;
export const JAR_TOP = 1;
export const JAR_BOTTOM = 28;
/** Height of the dome of the surface in rows. */
const DOME = 1.3;
/** Rows the starter can fill. */
const USABLE_ROWS = JAR_BOTTOM - JAR_TOP - 2;

/** Filled rows for a level 0…1 of the usable height. */
const rowsForLevel = (level: number) => Math.round(level * USABLE_ROWS);
/** Filled rows right after feeding (the "start" mark), at "×2" and at the peak. */
const FED_ROWS = rowsForLevel(0.32);
const DOUBLE_ROWS = 2 * FED_ROWS;
const PEAK_ROWS = rowsForLevel(0.82);
/** Row of the "start" mark (the fed level). */
export const JAR_START_ROW = JAR_BOTTOM - FED_ROWS;
/** Row of the "×2" mark: twice the fed level, where the starter has doubled. */
export const JAR_DOUBLE_ROW = JAR_BOTTOM - DOUBLE_ROWS;
/** Rows of the scale ticks: every second row from the bottom, plus "start". */
export const JAR_TICK_ROWS = Array.from(
  { length: JAR_BOTTOM - JAR_TOP - 1 },
  (_, index) => JAR_TOP + 1 + index,
).filter((row) => (JAR_BOTTOM - row) % 2 === 0 || row === JAR_START_ROW);

export interface JarFrame {
  /** The starter as text, rows joined by "\n". */
  art: string;
  /** 0 = gefüttert, 1 = verdoppelt, 2 = fällt wieder zusammen. */
  stage: number;
  /** Fill level 0…1 of the usable jar height. */
  level: number;
}

/** Deterministic pseudo-random value in [0, 1) (mockup `hash`). */
function hash(a: number, b: number): number {
  const h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return h - Math.floor(h);
}

/** Filled rows and stage at a beat of the loop. */
function jarMoment(beat: number): { filledRows: number; stage: number } {
  const position = ((beat % JAR_BEATS_PER_LOOP) + JAR_BEATS_PER_LOOP) % JAR_BEATS_PER_LOOP;
  if (position < RISE_BEATS) {
    // A quarter sine, snapped to whole rows.
    const share = Math.sin((position / (RISE_BEATS - 1)) * (Math.PI / 2));
    const filledRows = FED_ROWS + Math.round(share * (PEAK_ROWS - FED_ROWS));
    return { filledRows, stage: filledRows >= DOUBLE_ROWS ? 1 : 0 };
  }
  if (position < RISE_BEATS + HOLD_BEATS) return { filledRows: PEAK_ROWS, stage: 1 };
  const step = Math.floor((position - RISE_BEATS - HOLD_BEATS) / BEATS_PER_FALL_STEP) + 1;
  if (step <= FALL_STEPS) {
    return {
      filledRows: PEAK_ROWS - Math.round((step / FALL_STEPS) * (PEAK_ROWS - FED_ROWS)),
      stage: 2,
    };
  }
  return { filledRows: FED_ROWS, stage: 0 };
}

/**
 * Fewer bubbles than in the gallery (22), so the jar stays calm: about six
 * are inside the starter at a time.
 */
const BUBBLE_COUNT = 14;
/**
 * The bubbles: gaps that climb one row per `pace` beats (small ones every
 * beat, large ones every second) and leave the surface without its `~` for
 * a beat when they burst.
 */
const BUBBLES = Array.from({ length: BUBBLE_COUNT }, (_, index) => {
  const large = index % 3 === 0;
  return {
    column: JAR_LEFT + 1 + Math.floor(hash(index, 3) * (JAR_RIGHT - JAR_LEFT - 2)),
    width: large ? 2 : 1,
    pace: large ? 2 : 1,
    offset: Math.floor(hash(index, 11) * 60),
  };
});

/** Places ("row,column") of the bubbles at a beat. */
function bubbleGaps(beat: number): Set<string> {
  const gaps = new Set<string>();
  const height = JAR_BOTTOM - JAR_TOP - 1;
  for (const bubble of BUBBLES) {
    const climbed = (Math.floor(beat / bubble.pace) + bubble.offset) % (height + 6);
    const row = JAR_BOTTOM - 1 - climbed;
    for (let part = 0; part < bubble.width; part++) gaps.add(`${row},${bubble.column + part}`);
  }
  return gaps;
}

/** The starter filling `filledRows` rows from the bottom, as text. */
function renderStarter(filledRows: number, gaps: Set<string>): string {
  const surfaceAt = (column: number) =>
    JAR_BOTTOM -
    filledRows -
    Math.round(
      DOME * Math.cos(((column - (JAR_LEFT + JAR_RIGHT) / 2) / (JAR_RIGHT - JAR_LEFT)) * Math.PI),
    );
  const lines: string[] = [];
  for (let row = 0; row < JAR_ROWS; row++) {
    let line = '';
    for (let column = 0; column < JAR_COLS; column++) {
      const inside = column > JAR_LEFT && column < JAR_RIGHT && row > JAR_TOP && row < JAR_BOTTOM;
      const surface = surfaceAt(column);
      if (!inside || row < surface || gaps.has(`${row},${column}`)) {
        line += ' ';
        continue;
      }
      if (row === surface) {
        line += '~';
        continue;
      }
      // Dense dough at the bottom, more and larger bubbles towards the surface.
      const depth = (row - surface) / Math.max(1, JAR_BOTTOM - surface);
      const share = 0.04 + 0.46 * Math.pow(1 - depth, 1.6);
      const pick = hash(column, row);
      line += pick < share * 0.38 ? 'O' : pick < share ? 'o' : ':';
    }
    lines.push(line);
  }
  return lines.join('\n');
}

/**
 * Renders the jar at beat `beat`. `bubbles: false` gives the still frame
 * without gaps (reduced motion, no JS).
 */
export function renderJarFrame(beat: number, { bubbles = true } = {}): JarFrame {
  const { filledRows, stage } = jarMoment(beat);
  return {
    art: renderStarter(filledRows, bubbles ? bubbleGaps(beat) : new Set()),
    stage,
    level: filledRows / USABLE_ROWS,
  };
}
