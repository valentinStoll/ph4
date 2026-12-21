// Starter jar (SPEC §4 item 4), drawn glass (aesthetics round, 2203c): the
// glass is a 2 px line in CSS, the text holds only the starter, made of four
// characters with a meaning (`:` dough, `o` small bubble, `O` large bubble,
// `~` surface). Pure functions, shared by the server render (still frame)
// and the client script (animation).

/** One animation tick in milliseconds (mockup: setInterval 120). */
export const JAR_TICK_MS = 120;
/** Ticks per rise-and-fall cycle: 120 × 120 ms = 14.4 s (SPEC "~14s"). */
export const JAR_TICKS_PER_CYCLE = 120;
/**
 * Frame shown without animation (reduced motion, no JS): just before the
 * peak, still in the "verdoppelt" stage.
 */
export const JAR_STATIC_TICK = 88;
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
/** Starter level right after feeding; the "start" mark sits there. */
const FED_LEVEL = 0.32;

/** Filled rows for a level 0…1 of the usable height. */
const rowsForLevel = (level: number) => Math.round(level * USABLE_ROWS);
/** Row of the "start" mark (the fed level). */
export const JAR_START_ROW = JAR_BOTTOM - rowsForLevel(FED_LEVEL);
/** Row of the "×2" mark: twice the fed level, where the starter has doubled. */
export const JAR_DOUBLE_ROW = JAR_BOTTOM - rowsForLevel(2 * FED_LEVEL);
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

/** The starter filling `filledRows` rows from the bottom, as text. */
function renderStarter(filledRows: number): string {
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
      if (!inside || row < surface) {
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

/** Renders the jar at animation tick `tick` (mockup `jar(t)`). */
export function renderJarFrame(tick: number): JarFrame {
  const phase = (tick % JAR_TICKS_PER_CYCLE) / JAR_TICKS_PER_CYCLE;
  // Rises along a quarter sine for 75 % of the cycle, then falls linearly.
  const level =
    FED_LEVEL +
    0.5 * (phase < 0.75 ? Math.sin(((phase / 0.75) * Math.PI) / 2) : 1 - (phase - 0.75) / 0.25);
  const stage = phase < 0.15 ? 0 : phase < 0.75 ? 1 : 2;
  return { art: renderStarter(rowsForLevel(level)), stage, level };
}
