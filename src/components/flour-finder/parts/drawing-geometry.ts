/**
 * Plain geometry for the drawings of the flour finder (bread drawings, old
 * sets in proposals/breads-drawings.ts and the chosen set in
 * parts/bread-drawings.ts): cubic curves, a closed outline with its polygon,
 * a seeded generator and a scatter of blobs inside a polygon. Everything is
 * computed at build time and deterministic.
 */

export type Point = [number, number];
export type Cubic = [Point, Point, Point, Point];

export const round = (value: number) => Math.round(value * 10) / 10;
export const pt = ([x, y]: Point) => `${round(x)} ${round(y)}`;

export function cubicAt([p0, p1, p2, p3]: Cubic, t: number): Point {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
}

/** De Casteljau: the two parts of a cubic at t. */
export function splitCubic([p0, p1, p2, p3]: Cubic, t: number): [Cubic, Cubic] {
  const mix = (a: Point, b: Point): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const a = mix(p0, p1);
  const b = mix(p1, p2);
  const c = mix(p2, p3);
  const d = mix(a, b);
  const e = mix(b, c);
  const f = mix(d, e);
  return [
    [p0, a, d, f],
    [f, e, c, p3],
  ];
}

/** A closed outline of cubics and lines: its path and, flattened, its polygon. */
export class Outline {
  private commands: string[] = [];
  private points: Point[] = [];
  private last: Point = [0, 0];

  moveTo(point: Point) {
    this.commands.push(`M${pt(point)}`);
    this.points.push(point);
    this.last = point;
    return this;
  }

  lineTo(point: Point) {
    this.commands.push(`L${pt(point)}`);
    this.points.push(point);
    this.last = point;
    return this;
  }

  curveTo(c1: Point, c2: Point, end: Point) {
    this.commands.push(`C${pt(c1)} ${pt(c2)} ${pt(end)}`);
    const cubic: Cubic = [this.last, c1, c2, end];
    for (let step = 1; step <= 14; step += 1) this.points.push(cubicAt(cubic, step / 14));
    this.last = end;
    return this;
  }

  get d() {
    return `${this.commands.join('')}Z`;
  }

  get polygon() {
    return this.points;
  }
}

export function inside(polygon: Point[], [x, y]: Point): boolean {
  let within = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) within = !within;
  }
  return within;
}

/** Seeded generator (mulberry32): the same scatter in every build. */
export function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

export function ellipse(cx: number, cy: number, rx: number, ry: number, degrees = 0): string {
  const angle = (degrees * Math.PI) / 180;
  const dx = rx * Math.cos(angle);
  const dy = rx * Math.sin(angle);
  const arc = `A${round(rx)} ${round(ry)} ${round(degrees)} 1 0`;
  return `M${pt([cx - dx, cy - dy])}${arc} ${pt([cx + dx, cy + dy])}${arc} ${pt([cx - dx, cy - dy])}Z`;
}

export interface Blob {
  x: number;
  y: number;
  r: number;
}

export interface ScatterOptions {
  seed: number;
  count: number;
  radius: [number, number];
  /** Distance kept from the outline and between two blobs. */
  margin: number;
  gap: number;
  x: [number, number];
  y: [number, number];
  /** Small radii are more likely the higher this is (1 = even). */
  bias?: number;
  /** Places that are taken already. */
  taken?: Blob[];
  /** Extra condition for a place. */
  allow?: (point: Point) => boolean;
}

/** Blobs scattered inside a polygon, none touching the outline or each other. */
export function scatter(polygon: Point[], options: ScatterOptions): Blob[] {
  const random = seeded(options.seed);
  const placed: Blob[] = [];
  const taken = options.taken ?? [];
  for (let attempt = 0; attempt < options.count * 60 && placed.length < options.count; attempt++) {
    const [low, high] = options.radius;
    const r = low + (high - low) * Math.pow(random(), options.bias ?? 1);
    const x = options.x[0] + (options.x[1] - options.x[0]) * random();
    const y = options.y[0] + (options.y[1] - options.y[0]) * random();
    if (x - r < options.x[0] || x + r > options.x[1]) continue;
    if (options.allow && !options.allow([x, y])) continue;
    const reach = r + options.margin;
    let free = inside(polygon, [x, y]);
    for (let corner = 0; free && corner < 8; corner += 1) {
      const angle = (corner * Math.PI) / 4;
      free = inside(polygon, [x + reach * Math.cos(angle), y + reach * Math.sin(angle)]);
    }
    if (!free) continue;
    if ([...placed, ...taken].some((o) => Math.hypot(o.x - x, o.y - y) < o.r + r + options.gap)) {
      continue;
    }
    placed.push({ x, y, r });
  }
  return placed;
}
