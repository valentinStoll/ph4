/**
 * Geometry of the authenticity test page (/aesthetik/echtheit/, docs/aesthetik/31-echtheit.md).
 * Everything here runs at build time with a fixed seed: the same build draws
 * the same picture, and no script reaches the browser.
 *
 * - `seededRandom`: the one source of chance.
 * - `flattenPath`: an SVG path (absolute M L H V C Q Z) as polylines.
 * - `wobblePath`: the same path, redrawn with a slight tremble of the hand.
 * - `scatterDots`: dots set one by one (Poisson disc, dart throwing), with a
 *   distance that may change from place to place.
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

const round = (value: number) => Math.round(value * 100) / 100;

const COMMAND = /([MLHVCQZ])([^MLHVCQZ]*)/g;
const BEZIER_STEPS = 24;

/** Polylines of a path; each subpath is one list of points, `closed` when it ends with Z. */
export function flattenPath(d: string): { points: Point[]; closed: boolean }[] {
  const subpaths: { points: Point[]; closed: boolean }[] = [];
  let current: Point[] = [];
  let pen: Point = [0, 0];
  const finish = (closed: boolean) => {
    if (current.length > 1) subpaths.push({ points: current, closed });
    current = [];
  };
  for (const [, command, rest] of d.matchAll(COMMAND)) {
    const numbers = (rest.match(/-?\d*\.?\d+(?:e-?\d+)?/g) ?? []).map(Number);
    const take = (count: number) => numbers.splice(0, count);
    if (command === 'Z') {
      finish(true);
      continue;
    }
    while (numbers.length > 0) {
      if (command === 'M') {
        finish(false);
        pen = take(2) as Point;
        current = [pen];
      } else if (command === 'L') {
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
    }
  }
  finish(false);
  return subpaths;
}

/** Points along a polyline, one every `spacing` px. */
function resample(points: Point[], spacing: number): Point[] {
  const result: Point[] = [points[0]];
  let carried = 0;
  for (let index = 1; index < points.length; index++) {
    const [x0, y0] = points[index - 1];
    const [x1, y1] = points[index];
    const length = Math.hypot(x1 - x0, y1 - y0);
    let at = spacing - carried;
    while (at <= length) {
      result.push([x0 + ((x1 - x0) * at) / length, y0 + ((y1 - y0) * at) / length]);
      at += spacing;
    }
    carried = (carried + length) % spacing;
  }
  const last = points[points.length - 1];
  const [endX, endY] = result[result.length - 1];
  if (Math.hypot(last[0] - endX, last[1] - endY) > spacing / 3) result.push(last);
  else result[result.length - 1] = last;
  return result;
}

/** A smooth curve through the middles of a polyline (quadratic segments). */
export function smoothPath(points: Point[], closed = false): string {
  if (points.length < 3) return `M${points.map(([x, y]) => `${round(x)} ${round(y)}`).join('L')}`;
  const middle = (a: Point, b: Point): Point => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const text = ([x, y]: Point) => `${round(x)} ${round(y)}`;
  if (closed) {
    const start = middle(points[points.length - 1], points[0]);
    let d = `M${text(start)}`;
    for (let index = 0; index < points.length; index++) {
      d += `Q${text(points[index])} ${text(middle(points[index], points[(index + 1) % points.length]))}`;
    }
    return `${d}Z`;
  }
  let d = `M${text(points[0])}L${text(middle(points[0], points[1]))}`;
  for (let index = 1; index < points.length - 1; index++) {
    d += `Q${text(points[index])} ${text(middle(points[index], points[index + 1]))}`;
  }
  return `${d}L${text(points[points.length - 1])}`;
}

interface WobbleOptions {
  seed: number;
  /** Largest shift across the line, in px. Keep it under 1. */
  amount?: number;
  /** Length of one slow wave of the hand, in px. */
  wave?: number;
}

/**
 * The path redrawn by a hand: every point is pushed across the line by a
 * slow wave and a faster, smaller one. The shape stays, the ruler goes.
 */
export function wobblePath(d: string, { seed, amount = 0.6, wave = 26 }: WobbleOptions): string {
  const random = seededRandom(seed);
  return flattenPath(d)
    .map(({ points, closed }) => {
      const outline = closed ? [...points, points[0]] : points;
      const sampled = resample(outline, 2.5);
      const phases = [random() * 6.283, random() * 6.283, random() * 6.283];
      const moved = sampled.map(([x, y], index): Point => {
        const before = sampled[Math.max(0, index - 1)];
        const after = sampled[Math.min(sampled.length - 1, index + 1)];
        const length = Math.hypot(after[0] - before[0], after[1] - before[1]) || 1;
        const normal: Point = [-(after[1] - before[1]) / length, (after[0] - before[0]) / length];
        const along = index * 2.5;
        const shift =
          amount *
          (0.6 * Math.sin((along / wave) * 6.283 + phases[0]) +
            0.3 * Math.sin((along / (wave * 0.37)) * 6.283 + phases[1]) +
            0.1 * Math.sin((along / (wave * 0.13)) * 6.283 + phases[2]));
        return [x + normal[0] * shift, y + normal[1] * shift];
      });
      if (closed) moved.pop();
      return smoothPath(moved, closed);
    })
    .join('');
}

export function insidePolygon([x, y]: Point, polygon: Point[]): boolean {
  let inside = false;
  for (let index = 0, last = polygon.length - 1; index < polygon.length; last = index++) {
    const [x1, y1] = polygon[index];
    const [x2, y2] = polygon[last];
    if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) inside = !inside;
  }
  return inside;
}

export function distanceToPolygon([x, y]: Point, polygon: Point[]): number {
  let nearest = Infinity;
  for (let index = 0, last = polygon.length - 1; index < polygon.length; last = index++) {
    const [x1, y1] = polygon[last];
    const [x2, y2] = polygon[index];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const along = Math.max(
      0,
      Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy || 1)),
    );
    nearest = Math.min(nearest, Math.hypot(x - x1 - along * dx, y - y1 - along * dy));
  }
  return nearest;
}

export interface Dot {
  x: number;
  y: number;
  /** Half axes and turn: a set dot is never an exact circle. */
  rx: number;
  ry: number;
  turn: number;
}

interface ScatterOptions {
  seed: number;
  box: { x: number; y: number; width: number; height: number };
  /** Smallest distance to the next dot at this place; 0 or less: no dot here. */
  distanceAt: (point: Point) => number;
  /** Mean radius of a dot and how far a dot may differ from it (share). */
  radius?: number;
  spread?: number;
  /** Throws per px² of the box. */
  effort?: number;
}

/** Dots set one by one, none closer to the next than the place allows. */
export function scatterDots({
  seed,
  box,
  distanceAt,
  radius = 0.75,
  spread = 0.22,
  effort = 6,
}: ScatterOptions): Dot[] {
  const random = seededRandom(seed);
  const cell = 3;
  const columns = Math.ceil(box.width / cell) + 1;
  const rows = Math.ceil(box.height / cell) + 1;
  const grid: number[][] = Array.from({ length: columns * rows }, () => []);
  const placed: Point[] = [];
  const reaches: number[] = [];
  const dots: Dot[] = [];
  const throws = Math.round(box.width * box.height * effort);
  for (let attempt = 0; attempt < throws; attempt++) {
    const point: Point = [box.x + random() * box.width, box.y + random() * box.height];
    const reach = distanceAt(point);
    if (reach <= 0) continue;
    const column = Math.floor((point[0] - box.x) / cell);
    const row = Math.floor((point[1] - box.y) / cell);
    const span = Math.ceil(reach / cell);
    let free = true;
    for (let dy = -span; dy <= span && free; dy++) {
      for (let dx = -span; dx <= span && free; dx++) {
        const c = column + dx;
        const r = row + dy;
        if (c < 0 || r < 0 || c >= columns || r >= rows) continue;
        for (const other of grid[r * columns + c]) {
          const [ox, oy] = placed[other];
          if (Math.hypot(ox - point[0], oy - point[1]) < Math.min(reach, reaches[other])) {
            free = false;
            break;
          }
        }
      }
    }
    if (!free) continue;
    grid[row * columns + column].push(placed.length);
    placed.push(point);
    reaches.push(reach);
    const size = radius * (1 + (random() * 2 - 1) * spread);
    const oval = 1 + random() * 0.28;
    dots.push({
      x: round(point[0]),
      y: round(point[1]),
      rx: round(size * oval),
      ry: round(size / oval),
      turn: Math.round(random() * 180),
    });
  }
  return dots;
}
