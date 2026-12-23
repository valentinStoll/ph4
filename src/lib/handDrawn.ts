/**
 * The hand in the drawings (authenticity round, docs/aesthetik/31-echtheit.md,
 * Valentin 2026-12-22): everything here runs at build time with a fixed seed,
 * so the same build draws the same picture and no script reaches the browser.
 *
 * - `seededRandom`: the one source of chance (Mulberry32).
 * - `seedOf`: a seed from a text (a path), so the same line always trembles
 *   the same way without a seed being handed around.
 * - `sketch`: E6a, a path redrawn by a hand: a slow wave and a smaller, faster
 *   one push it across itself by well under a pixel. The shape stays, the
 *   ruler goes. Only for the dough; hands (a calm line since 2026-12-23), vessels,
 *   tools, arrows and measures stay exact.
 * - `smoothPath`: a smooth curve through the middles of a polyline.
 */

export type Point = [x: number, y: number];

/** Mulberry32: small, fast, good enough for drawing. */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

/** FNV-1a over the text: a stable seed per line. */
export function seedOf(text: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < text.length; index++) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

const round1 = (value: number) => Math.round(value * 10) / 10;
const text = ([x, y]: Point) => `${round1(x)} ${round1(y)}`;

const COMMAND = /([MLHVCQZ])([^MLHVCQZ]*)/g;
/** Anything but absolute M, L, H, V, C, Q and Z: such a path stays as it is. */
const UNSUPPORTED = /[AaSsTtmlhvcqz]/;
const BEZIER_STEPS = 16;

/** Polylines of a path; each subpath is one list of points, `closed` when it ends with Z. */
function flattenPath(d: string): { points: Point[]; closed: boolean }[] | null {
  if (UNSUPPORTED.test(d.replace(/e-?\d/g, ''))) return null;
  const subpaths: { points: Point[]; closed: boolean }[] = [];
  let current: Point[] = [];
  let pen: Point = [0, 0];
  let start: Point = [0, 0];
  const finish = (closed: boolean) => {
    if (current.length > 1) subpaths.push({ points: current, closed });
    current = [];
  };
  for (const [, command, rest] of d.matchAll(COMMAND)) {
    const numbers = (rest.match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number);
    const take = (count: number) => numbers.splice(0, count);
    if (command === 'Z') {
      finish(true);
      pen = start;
      continue;
    }
    let first = true;
    while (numbers.length > 0) {
      if (command === 'M' && first) {
        finish(false);
        pen = take(2) as Point;
        start = pen;
        current = [pen];
      } else if (command === 'M' || command === 'L') {
        pen = take(2) as Point;
        current.push(pen);
      } else if (command === 'H') {
        pen = [take(1)[0], pen[1]];
        current.push(pen);
      } else if (command === 'V') {
        pen = [pen[0], take(1)[0]];
        current.push(pen);
      } else if (command === 'C') {
        const [x1, y1, x2, y2, x, y] = take(6);
        const [x0, y0] = pen;
        for (let step = 1; step <= BEZIER_STEPS; step++) {
          const t = step / BEZIER_STEPS;
          const u = 1 - t;
          current.push([
            u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x,
            u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y,
          ]);
        }
        pen = [x, y];
      } else if (command === 'Q') {
        const [x1, y1, x, y] = take(4);
        const [x0, y0] = pen;
        for (let step = 1; step <= BEZIER_STEPS; step++) {
          const t = step / BEZIER_STEPS;
          const u = 1 - t;
          current.push([
            u * u * x0 + 2 * u * t * x1 + t * t * x,
            u * u * y0 + 2 * u * t * y1 + t * t * y,
          ]);
        }
        pen = [x, y];
      }
      if (numbers.some(Number.isNaN)) return null;
      first = false;
    }
  }
  finish(false);
  return subpaths;
}

/** Points along a polyline, one every `spacing` units; corners are kept. */
function resample(points: Point[], spacing: number): Point[] {
  const result: Point[] = [points[0]];
  for (let index = 1; index < points.length; index++) {
    const [x0, y0] = result[result.length - 1];
    const [x1, y1] = points[index];
    const length = Math.hypot(x1 - x0, y1 - y0);
    if (length < spacing) {
      if (index === points.length - 1) result.push(points[index]);
      continue;
    }
    const count = Math.floor(length / spacing);
    for (let step = 1; step <= count; step++) {
      const t = (step * spacing) / length;
      result.push([x0 + (x1 - x0) * t, y0 + (y1 - y0) * t]);
    }
    const [lastX, lastY] = result[result.length - 1];
    if (index === points.length - 1 && Math.hypot(x1 - lastX, y1 - lastY) > 0.3) {
      result.push(points[index]);
    }
  }
  return result;
}

export interface SketchOptions {
  /** Largest shift across the line, in units. Keep it under 1. */
  amount?: number;
  /** Length of one slow wave of the hand, in units. */
  wave?: number;
  /** Another seed than the one of the path (the same line drawn twice). */
  seed?: number;
}

/**
 * E6a: the path redrawn by a hand. Every point is pushed across the line by
 * a slow wave and a smaller, faster one. A path with commands the redraw does
 * not read (arcs, relative commands) stays exact.
 */
export function sketch(d: string, { amount = 0.6, wave = 30, seed }: SketchOptions = {}): string {
  const subpaths = flattenPath(d);
  if (!subpaths || subpaths.length === 0) return d;
  const random = seededRandom(seed ?? seedOf(d));
  const spacing = 5;
  return subpaths
    .map(({ points, closed }) => {
      const outline = closed ? [...points, points[0]] : points;
      const sampled = resample(outline, spacing);
      if (sampled.length < 3) return `M${outline.map(text).join('L')}${closed ? 'Z' : ''}`;
      const phases = [random() * 6.283, random() * 6.283];
      const moved = sampled.map(([x, y], index): Point => {
        const before = sampled[Math.max(0, index - 1)];
        const after = sampled[Math.min(sampled.length - 1, index + 1)];
        const length = Math.hypot(after[0] - before[0], after[1] - before[1]) || 1;
        const normal: Point = [-(after[1] - before[1]) / length, (after[0] - before[0]) / length];
        const along = index * spacing;
        const shift =
          amount *
          (0.65 * Math.sin((along / wave) * 6.283 + phases[0]) +
            0.35 * Math.sin((along / (wave * 0.37)) * 6.283 + phases[1]));
        return [x + normal[0] * shift, y + normal[1] * shift];
      });
      if (closed) moved.pop();
      return smoothPath(moved, closed);
    })
    .join('');
}

/** A number in tenths, as short as SVG allows ("-.3", "12"). */
function short(tenths: number): string {
  const value = (tenths / 10).toString();
  return value.replace(/^(-?)0\./, '$1.');
}

/** Numbers of a path, joined without spaces where the sign separates them. */
function joinNumbers(values: number[]): string {
  return values
    .map(short)
    .reduce((joined, value, index) =>
      index === 0 ? value : value.startsWith('-') ? joined + value : `${joined} ${value}`,
    );
}

/**
 * A smooth curve through the middles of a polyline, written short: relative
 * quadratic segments in tenths of a unit (worked out from rounded absolute
 * points, so the line never drifts).
 */
export function smoothPath(points: Point[], closed = false): string {
  const tenths = points.map(([x, y]): Point => [Math.round(x * 10), Math.round(y * 10)]);
  const middle = (a: Point, b: Point): Point => [
    Math.round((a[0] + b[0]) / 2),
    Math.round((a[1] + b[1]) / 2),
  ];
  let pen: Point;
  let d: string;
  const step = (control: Point, to: Point) => {
    d += `q${joinNumbers([control[0] - pen[0], control[1] - pen[1], to[0] - pen[0], to[1] - pen[1]])}`;
    pen = to;
  };
  if (closed) {
    pen = middle(tenths[tenths.length - 1], tenths[0]);
    d = `M${joinNumbers(pen)}`;
    tenths.forEach((point, index) =>
      step(point, middle(point, tenths[(index + 1) % tenths.length])),
    );
    return `${d}Z`;
  }
  pen = middle(tenths[0], tenths[1]);
  d = `M${joinNumbers(tenths[0])}L${joinNumbers(pen)}`;
  for (let index = 1; index < tenths.length - 1; index++) {
    step(tenths[index], middle(tenths[index], tenths[index + 1]));
  }
  const last = tenths[tenths.length - 1];
  return `${d}l${joinNumbers([last[0] - pen[0], last[1] - pen[1]])}`;
}
