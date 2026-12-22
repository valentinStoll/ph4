/**
 * Geometry of the dark field (N4-04, boards/StarterOcular.astro): what lives
 * in the starter, as on the small culture field of the starter page
 * (src/components/starter/cultureField.ts) and at the same true scale, only
 * larger. Yeast cells are ovals of about 6 × 7 µm, lactic acid bacteria rods
 * of about 0.8 µm by 2–4 µm, and there are exactly RODS_PER_YEAST rods for
 * every yeast cell. Every cell is placed on its own by a seeded generator
 * (the same field at every build) and keeps its distance from all others.
 */
import { PX_PER_MICROMETRE, RODS_PER_YEAST } from '../../../components/starter/cultureField';

/** Stroke width of a rod: 0.8 µm. */
export const ROD_WIDTH = 0.8 * PX_PER_MICROMETRE;
/** Free distance between two cells, ink to ink. */
const CLEARANCE = 2.6;
const YEAST_RX = 3 * PX_PER_MICROMETRE;
const YEAST_RY = 3.5 * PX_PER_MICROMETRE;

export interface DarkFieldYeast {
  x: number;
  y: number;
  /** Degrees. */
  rotation: number;
  bud: boolean;
}

export interface DarkField {
  yeasts: DarkFieldYeast[];
  /** All rods as one path of single strokes. */
  rodPath: string;
  rodCount: number;
  yeastRadii: { rx: number; ry: number };
}

interface Segment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  /** Half the thickness of what lies along the segment. */
  reach: number;
}

/** Small seeded generator (mulberry32). */
function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function pointToSegment(px: number, py: number, segment: Segment): number {
  const dx = segment.x2 - segment.x1;
  const dy = segment.y2 - segment.y1;
  const lengthSquared = dx * dx + dy * dy;
  const along =
    lengthSquared === 0
      ? 0
      : Math.max(0, Math.min(1, ((px - segment.x1) * dx + (py - segment.y1) * dy) / lengthSquared));
  return Math.hypot(px - (segment.x1 + along * dx), py - (segment.y1 + along * dy));
}

/** Smallest distance between two segments that do not cross. */
function segmentDistance(a: Segment, b: Segment): number {
  return Math.min(
    pointToSegment(a.x1, a.y1, b),
    pointToSegment(a.x2, a.y2, b),
    pointToSegment(b.x1, b.y1, a),
    pointToSegment(b.x2, b.y2, a),
  );
}

function crosses(a: Segment, b: Segment): boolean {
  const side = (px: number, py: number, s: Segment) =>
    Math.sign((s.x2 - s.x1) * (py - s.y1) - (s.y2 - s.y1) * (px - s.x1));
  return side(a.x1, a.y1, b) !== side(a.x2, a.y2, b) && side(b.x1, b.y1, a) !== side(b.x2, b.y2, a);
}

/**
 * The field inside a disc of `radius` px around 0,0 with `yeastCount` yeast
 * cells and a hundred times as many rods.
 */
export function darkField(radius: number, yeastCount: number, seed: number): DarkField {
  const random = seededRandom(seed);
  const placed: Segment[] = [];
  const free = (candidate: Segment) =>
    placed.every(
      (other) =>
        !crosses(candidate, other) &&
        segmentDistance(candidate, other) > candidate.reach + other.reach + CLEARANCE,
    );
  /** A random place whose whole segment stays inside the disc. */
  const spot = (halfLength: number, reach: number): Segment => {
    const angle = random() * Math.PI * 2;
    const distance = Math.sqrt(random()) * (radius - halfLength - reach - 8);
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;
    const direction = random() * Math.PI;
    const dx = Math.cos(direction) * halfLength;
    const dy = Math.sin(direction) * halfLength;
    return { x1: x - dx, y1: y - dy, x2: x + dx, y2: y + dy, reach };
  };
  const place = (halfLength: number, reach: number, what: string): Segment => {
    for (let attempt = 0; attempt < 2000; attempt += 1) {
      const candidate = spot(halfLength, reach);
      if (free(candidate)) {
        placed.push(candidate);
        return candidate;
      }
    }
    throw new Error(`darkField: no room for ${what}`);
  };

  // Yeast first: a cell with its bud is kept clear as one round place.
  const yeasts = Array.from({ length: yeastCount }, (_, index) => {
    const cell = place(0, YEAST_RY + 12, `yeast cell ${index + 1}`);
    return {
      x: Number(cell.x1.toFixed(1)),
      y: Number(cell.y1.toFixed(1)),
      rotation: Math.round(random() * 360),
      bud: index % 3 !== 1,
    };
  });
  const rodCount = yeastCount * RODS_PER_YEAST;
  let rodPath = '';
  for (let index = 0; index < rodCount; index += 1) {
    const length = (2 + random() * 2) * PX_PER_MICROMETRE;
    // Round caps add half the width at both ends: the stroke itself is shorter.
    const rod = place((length - ROD_WIDTH) / 2, ROD_WIDTH / 2, `rod ${index + 1}`);
    rodPath += `M${rod.x1.toFixed(1)} ${rod.y1.toFixed(1)}L${rod.x2.toFixed(1)} ${rod.y2.toFixed(1)}`;
  }
  return { yeasts, rodPath, rodCount, yeastRadii: { rx: YEAST_RX, ry: YEAST_RY } };
}
