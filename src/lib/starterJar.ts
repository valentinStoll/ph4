// ASCII starter jar (SPEC §4 item 4), ported from `JAR_JS` in
// reference/mockups/Final-Start.dc.html. Pure functions, shared by the
// server render (static frame) and the client script (animation).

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

const COLS = 58;
const ROWS = 36;
const LEFT = 6;
const RIGHT = 51;
const BOTTOM = 34;
const TOP = 3;
/** Starter level right after feeding; the rubber band marks it. */
const FED_LEVEL = 0.32;
/** Row of the rubber band `=` marks (constant, the band marks the fed level). */
export const JAR_BAND_ROW = BOTTOM - Math.round(FED_LEVEL * (BOTTOM - TOP - 2));
/**
 * Row of the "×2" scale mark: twice the fed level, where the starter has
 * doubled (Valentin round 5: scale labels like on a measuring jug).
 */
export const JAR_DOUBLE_ROW = BOTTOM - Math.round(2 * FED_LEVEL * (BOTTOM - TOP - 2));
/** Column of the right `=` mark (just outside the right wall). */
export const JAR_BAND_COL_RIGHT = RIGHT + 1;
/** Rows and columns of the art, for placing things relative to it. */
export const JAR_ROWS = ROWS;
export const JAR_COLS = COLS;
const DENSE_CHARS = '%#&@8B';

export interface JarFrame {
  /** ASCII art, rows joined by "\n". */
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

/** Renders the jar at animation tick `tick` (mockup `jar(t)`). */
export function renderJarFrame(tick: number): JarFrame {
  const phase = (tick % JAR_TICKS_PER_CYCLE) / JAR_TICKS_PER_CYCLE;
  // Rises along a quarter sine for 75 % of the cycle, then falls linearly.
  const level =
    FED_LEVEL +
    0.5 * (phase < 0.75 ? Math.sin(((phase / 0.75) * Math.PI) / 2) : 1 - (phase - 0.75) / 0.25);
  const surface = BOTTOM - Math.round(level * (BOTTOM - TOP - 2));
  const band = BOTTOM - Math.round(FED_LEVEL * (BOTTOM - TOP - 2));
  const lines: string[] = [];
  for (let j = 0; j < ROWS; j++) {
    let line = '';
    for (let i = 0; i < COLS; i++) {
      const inside = i > LEFT && i < RIGHT && j > TOP && j < BOTTOM;
      if (j === TOP && (i === LEFT || i === RIGHT)) {
        line += '.';
        continue;
      }
      if ((i === LEFT || i === RIGHT) && j > TOP && j < BOTTOM) {
        line += '|';
        continue;
      }
      if (j === BOTTOM && i >= LEFT && i <= RIGHT) {
        line += i === LEFT || i === RIGHT ? "'" : '-';
        continue;
      }
      if (j === band && (i === LEFT - 1 || i === RIGHT + 1)) {
        line += '=';
        continue;
      }
      if (!inside) {
        line += ' ';
        continue;
      }
      const dome = Math.round(
        1.6 * Math.cos(((i - (LEFT + RIGHT) / 2) / (RIGHT - LEFT)) * Math.PI),
      );
      const surfaceRow = surface - dome;
      if (j < surfaceRow) {
        line += ' ';
        continue;
      }
      const bubble = hash(i, j + Math.floor(tick / 2));
      if (bubble > 0.975) {
        line += 'o';
        continue;
      }
      if (bubble > 0.955) {
        line += '°';
        continue;
      }
      if (j === surfaceRow) {
        line += '~';
        continue;
      }
      line += DENSE_CHARS[Math.floor(hash(i, j) * 6 + tick * 0.1) % DENSE_CHARS.length];
    }
    lines.push(line);
  }
  const stage = phase < 0.15 ? 0 : phase < 0.75 ? 1 : 2;
  return { art: lines.join('\n'), stage, level };
}

/** Compact jar (Final-Mobil-Start): 12 columns x 7 rows, 11 px mono, rendered next to the text. */
export const COMPACT_JAR_COLS = 12;
export const COMPACT_JAR_ROWS = 7;
const COMPACT_INNER_ROWS = 5;
const COMPACT_INNER_COLS = 7;

/**
 * Renders the compact jar at animation tick `tick`: the same rise-and-fall
 * cycle and stages as `renderJarFrame`, drawn like the jar in the mobile
 * mockup (`.-------.` lid, `~` surface, `:` and `.` starter).
 */
export function renderCompactJarFrame(tick: number): JarFrame {
  const { stage, level } = renderJarFrame(tick);
  // 2 filled rows right after feeding, 4 at the peak.
  const filled = Math.max(1, Math.round(level * COMPACT_INNER_ROWS));
  const lines = ['   .-------.'];
  for (let row = 0; row < COMPACT_INNER_ROWS; row++) {
    const fromBottom = COMPACT_INNER_ROWS - row;
    let inner = '';
    for (let col = 0; col < COMPACT_INNER_COLS; col++) {
      if (fromBottom > filled) inner += ' ';
      else if (fromBottom === filled) inner += '~';
      else inner += hash(col, row + Math.floor(tick / 2)) > 0.55 ? ':' : '.';
    }
    lines.push(`   |${inner}|`);
  }
  lines.push("   '-------'");
  return { art: lines.join('\n'), stage, level };
}
