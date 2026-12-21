/**
 * Aesthetics round, proposals 2203 and 2306 (docs/aesthetik/25-auswahl.md):
 * the starter jar of the variants as text. Pure functions, shared by the
 * server render (still frame) and the client script.
 *
 * Styles (what the jar is made of):
 * - `today`:  the jar as it is (walls of strokes, six dense characters), for 2306a alone
 * - `frame`:  2203a, wall of frame characters, a scale of ticks at the right
 * - `four`:   2203b, as `frame`, the content only of `:` `o` `O` `~`
 * - `line`:   2203c, content as `four`, the glass itself is drawn in CSS
 *
 * Martian Mono (latin subset) has no box-drawing characters, so the frame is
 * built from `|`, `=` and `+`.
 */
export type JarStyle = 'today' | 'frame' | 'four' | 'line';
/** What the content is made of: today's six dense characters or the four with a meaning. */
export type JarContent = 'dense' | 'four';

export interface JarGeometry {
  cols: number;
  rows: number;
  /** Columns of the left and right wall. */
  left: number;
  right: number;
  /** Row of the rim and of the bottom. */
  top: number;
  bottom: number;
  /** Height of the dome of the surface in rows. */
  dome: number;
}

/** Today's jar (src/lib/starterJar.ts). */
export const GEOMETRY_TODAY: JarGeometry = {
  cols: 58,
  rows: 36,
  left: 6,
  right: 51,
  top: 3,
  bottom: 34,
  dome: 1.6,
};
/** The jar of 2203: one step larger characters, so fewer of them; room for the scale at the right. */
export const GEOMETRY_LARGE: JarGeometry = {
  cols: 47,
  rows: 30,
  left: 1,
  right: 37,
  top: 1,
  bottom: 28,
  dome: 1.3,
};
/** The small jar in the black box of the mobile home page (12 × 7 characters). */
export const GEOMETRY_COMPACT: JarGeometry = {
  cols: 12,
  rows: 7,
  left: 3,
  right: 11,
  top: 0,
  bottom: 6,
  dome: 0,
};

export const geometryOf = (style: JarStyle, compact: boolean): JarGeometry =>
  compact ? GEOMETRY_COMPACT : style === 'today' ? GEOMETRY_TODAY : GEOMETRY_LARGE;

/** Starter level right after feeding and at its peak, as a share of the usable height. */
export const FED_LEVEL = 0.32;
export const PEAK_LEVEL = 0.82;

/** Rows the starter can fill. */
export const usableRows = (geometry: JarGeometry) =>
  geometry === GEOMETRY_COMPACT ? 5 : geometry.bottom - geometry.top - 2;
/** Filled rows for a level 0…1. */
export const rowsForLevel = (geometry: JarGeometry, level: number) =>
  geometry === GEOMETRY_COMPACT
    ? Math.max(1, Math.round(level * 5))
    : Math.round(level * usableRows(geometry));
/** Row of the "start" mark (the fed level) and of the "×2" mark. */
export const bandRow = (geometry: JarGeometry) =>
  geometry.bottom - rowsForLevel(geometry, FED_LEVEL);
export const doubleRow = (geometry: JarGeometry) =>
  geometry.bottom - rowsForLevel(geometry, 2 * FED_LEVEL);

const DENSE_CHARS = '%#&@8B';

/** Deterministic pseudo-random value in [0, 1), as in src/lib/starterJar.ts. */
function hash(a: number, b: number): number {
  const h = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return h - Math.floor(h);
}

/** A bubble of 2306b: a gap that climbs one row per `pace` beats. */
interface Bubble {
  column: number;
  width: 1 | 2;
  pace: 1 | 2;
  offset: number;
}

function bubblesOf(geometry: JarGeometry): Bubble[] {
  const inner = geometry.right - geometry.left - 1;
  const bubbles: Bubble[] = [];
  for (let index = 0; index < 22; index++) {
    const large = index % 3 === 0;
    bubbles.push({
      column: geometry.left + 1 + Math.floor(hash(index, 3) * (inner - 1)),
      width: large ? 2 : 1,
      pace: large ? 2 : 1,
      offset: Math.floor(hash(index, 11) * 60),
    });
  }
  return bubbles;
}

export interface JarPicture {
  style: JarStyle;
  compact: boolean;
  content: JarContent;
  /** Filled rows from the bottom. */
  filledRows: number;
  /** Beat counter: moves today's flicker (`flicker`) and the rising bubbles (`bubbles`). */
  beat: number;
  /** Today's behaviour: the dense characters change with the beat. */
  flicker: boolean;
  /** 2306b: gaps climb through the content and burst at the surface. */
  bubbles: boolean;
}

/** The jar as text, rows joined by "\n". */
export function renderJar(picture: JarPicture): string {
  const { style, compact, content, filledRows, beat, flicker, bubbles } = picture;
  const geometry = geometryOf(style, compact);
  const { cols, rows, left, right, top, bottom } = geometry;
  const band = bandRow(geometry);
  const double = doubleRow(geometry);
  const surfaceAt = (column: number) =>
    bottom -
    filledRows -
    Math.round(
      geometry.dome * Math.cos(((column - (left + right) / 2) / (right - left)) * Math.PI),
    );
  // Where a bubble is right now: "row,column" of every gap.
  const gaps = new Set<string>();
  if (bubbles && !compact) {
    const height = bottom - top - 1;
    for (const bubble of bubblesOf(geometry)) {
      const climbed = (Math.floor(beat / bubble.pace) + bubble.offset) % (height + 6);
      const row = bottom - 1 - climbed;
      for (let part = 0; part < bubble.width; part++) gaps.add(`${row},${bubble.column + part}`);
    }
  }

  const lines: string[] = [];
  for (let row = 0; row < rows; row++) {
    let line = '';
    for (let column = 0; column < cols; column++) {
      const isWall = column === left || column === right;
      const inside = column > left && column < right && row > top && row < bottom;
      // ── the glass ──
      if (style === 'line') {
        // Drawn in CSS: the text holds the content only.
      } else if (compact) {
        if (row === top && column >= left && column <= right) {
          line += isWall ? '.' : '-';
          continue;
        }
        if (row === bottom && column >= left && column <= right) {
          line += style === 'today' ? (isWall ? "'" : '-') : isWall ? '+' : '=';
          continue;
        }
        if (isWall && row > top && row < bottom) {
          line += '|';
          continue;
        }
      } else if (style === 'today') {
        if (row === top && isWall) {
          line += '.';
          continue;
        }
        if (isWall && row > top && row < bottom) {
          line += '|';
          continue;
        }
        if (row === bottom && column >= left && column <= right) {
          line += isWall ? "'" : '-';
          continue;
        }
        if (row === band && (column === left - 1 || column === right + 1)) {
          line += '=';
          continue;
        }
      } else {
        if (isWall && row >= top && row < bottom) {
          line += '|';
          continue;
        }
        if (row === bottom && column >= left && column <= right) {
          line += isWall ? '+' : '=';
          continue;
        }
        // The scale: a tick every second row, longer at "start" and "×2".
        if (row > top && row < bottom) {
          const long = row === band || row === double;
          if (column === right + 1 && (long || (bottom - row) % 2 === 0)) {
            line += '-';
            continue;
          }
          if (column === right + 2 && long) {
            line += '-';
            continue;
          }
        }
      }
      if (!inside) {
        line += ' ';
        continue;
      }
      // ── the starter ──
      const surface = compact ? bottom - filledRows : surfaceAt(column);
      if (row < surface) {
        line += ' ';
        continue;
      }
      if (gaps.has(`${row},${column}`)) {
        line += ' ';
        continue;
      }
      if (row === surface) {
        line += '~';
        continue;
      }
      if (compact) {
        // Too few rows for bubbles: dough only (today's small jar keeps its two characters).
        line +=
          content === 'four'
            ? ':'
            : hash(column, row + (flicker ? Math.floor(beat / 2) : 0)) > 0.55
              ? ':'
              : '.';
        continue;
      }
      if (content === 'four') {
        // Dense dough at the bottom, more and larger bubbles towards the surface.
        const depth = (row - surface) / Math.max(1, bottom - surface);
        const share = 0.04 + 0.46 * Math.pow(1 - depth, 1.6);
        const pick = hash(column, row);
        line += pick < share * 0.38 ? 'O' : pick < share ? 'o' : ':';
        continue;
      }
      const bubble = hash(column, row + (flicker ? Math.floor(beat / 2) : 0));
      if (bubble > 0.975) line += 'o';
      else if (bubble > 0.955) line += '°';
      else {
        line +=
          DENSE_CHARS[
            Math.floor(hash(column, row) * 6 + (flicker ? beat * 0.1 : 0)) % DENSE_CHARS.length
          ];
      }
    }
    lines.push(line);
  }
  return lines.join('\n');
}

/** The still frame (no script, reduced motion): the peak, stage "verdoppelt". */
export function stillJar(style: JarStyle, compact: boolean): string {
  return renderJar({
    style,
    compact,
    content: style === 'four' || style === 'line' ? 'four' : 'dense',
    filledRows: rowsForLevel(geometryOf(style, compact), PEAK_LEVEL),
    beat: 88,
    flicker: false,
    bubbles: false,
  });
}
export const STILL_STAGE = 1;
