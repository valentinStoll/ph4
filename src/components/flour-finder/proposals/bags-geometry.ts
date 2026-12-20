/**
 * Geometry of the flour bag proposals (Valentin, 2026-12-20, point 1: bags
 * that differ a little, the grain on the pack, the grind shown better).
 * Everything here is computed at build time and deterministic (seeded), so
 * the drawings never change between builds.
 *
 *   grindMarks      the flour itself as a scatter: fine dots, coarser
 *                   particles and bran flakes, per flour
 *   kernelSection   the kernel cut lengthwise: endosperm, bran layer, germ
 *   grainEar        the ear of wheat, spelt or rye
 *   stampKernel     the kernel from outside (ventral side, with its crease)
 *   flourHeap       a small heap of flour, its outline rougher the coarser
 */
import type { PantryFlourId } from '../../../lib/flourMixes';

export type GrainKind = 'wheat' | 'spelt' | 'rye';

/** The grain each flour is milled from. */
export const FLOUR_GRAIN: Record<PantryFlourId, GrainKind> = {
  hell: 'wheat',
  '1050': 'wheat',
  weizenvollkorn: 'wheat',
  dinkelvollkorn: 'spelt',
  roggenvollkorn: 'rye',
};

/**
 * How much of the kernel is in the flour: 0 the endosperm only (light
 * flour), 0.5 a part of the outer layers (type 1050), 1 the whole kernel.
 */
export const FLOUR_EXTRACTION: Record<PantryFlourId, 0 | 0.5 | 1> = {
  hell: 0,
  '1050': 0.5,
  weizenvollkorn: 1,
  dinkelvollkorn: 1,
  roggenvollkorn: 1,
};

type Point = [number, number];

const round = (value: number) => Math.round(value * 100) / 100;
const toPath = (points: Point[], close = true) =>
  points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${round(x)} ${round(y)}`).join('') +
  (close ? 'Z' : '');

/** Small seeded generator (mulberry32): the same scatter on every build. */
function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function pointInPolygon([x, y]: Point, polygon: Point[]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/* ------------------------------------------------------------------ */
/* The grind                                                           */
/* ------------------------------------------------------------------ */

interface GrindSpec {
  /** Mean distance between particles. */
  pitch: number;
  /** How far a particle leaves its place on the grid (share of the pitch): 0 a raster, 0.5 a scatter. */
  jitter: number;
  /** Radius of the fine particles. */
  fine: number;
  /** Share and radius of the coarser particles (semolina-like bits). */
  coarseShare: number;
  coarse: number;
  /** Share, length range and slimness of the bran flakes. */
  flakeShare: number;
  flake: [number, number];
  flakeSlim: number;
}

/**
 * Light flour: a fine, even, light raster. Type 1050: a little coarser and
 * less even, a few darker bits. Wholegrain: clearly coarser, irregular, with
 * bran flakes; spelt a little lighter with slimmer flakes, rye the darkest.
 */
const GRIND: Record<PantryFlourId, GrindSpec> = {
  hell: {
    pitch: 3.3,
    jitter: 0.12,
    fine: 0.4,
    coarseShare: 0,
    coarse: 0,
    flakeShare: 0,
    flake: [0, 0],
    flakeSlim: 0,
  },
  '1050': {
    pitch: 3.7,
    jitter: 0.3,
    fine: 0.5,
    coarseShare: 0.14,
    coarse: 0.85,
    flakeShare: 0,
    flake: [0, 0],
    flakeSlim: 0,
  },
  weizenvollkorn: {
    pitch: 4,
    jitter: 0.46,
    fine: 0.55,
    coarseShare: 0.2,
    coarse: 1.05,
    flakeShare: 0.13,
    flake: [2.6, 4.2],
    flakeSlim: 0.5,
  },
  dinkelvollkorn: {
    pitch: 4.3,
    jitter: 0.46,
    fine: 0.5,
    coarseShare: 0.16,
    coarse: 0.95,
    flakeShare: 0.11,
    flake: [3, 4.8],
    flakeSlim: 0.34,
  },
  roggenvollkorn: {
    pitch: 3.7,
    jitter: 0.46,
    fine: 0.6,
    coarseShare: 0.3,
    coarse: 1.1,
    flakeShare: 0.17,
    flake: [2.6, 4.4],
    flakeSlim: 0.5,
  },
};

export interface GrindMarks {
  /** Zero-length sub-paths: draw with a round line cap, stroke width = the diameter. */
  fine: string;
  fineWidth: number;
  coarse: string;
  coarseWidth: number;
  /** Bran flakes as small filled polygons. */
  flakes: string;
}

interface GrindArea {
  x: number;
  y: number;
  width: number;
  height: number;
  /** Narrower test inside the box (circle, heap); receives the particle's centre and its reach. */
  inside?: (x: number, y: number, reach: number) => boolean;
  /** Magnification (the lupe): distances and sizes grow together. */
  scale?: number;
  seed?: number;
}

/** The flour as a scatter in a box (or in a shape inside it). */
export function grindMarks(flour: PantryFlourId, area: GrindArea): GrindMarks {
  const spec = GRIND[flour];
  const scale = area.scale ?? 1;
  const random = seededRandom((area.seed ?? 1) * 7919 + flour.length * 131 + flour.charCodeAt(0));
  const pitch = spec.pitch * scale;
  const rowHeight = pitch * 0.866;
  const fine: string[] = [];
  const coarse: string[] = [];
  const flakes: string[] = [];
  const fits = (x: number, y: number, reach: number) =>
    x - reach >= area.x &&
    x + reach <= area.x + area.width &&
    y - reach >= area.y &&
    y + reach <= area.y + area.height &&
    (area.inside?.(x, y, reach) ?? true);

  // Centre the raster in the box, so the margins are the same on both sides.
  const columns = Math.floor((area.width - pitch) / pitch);
  const rows = Math.floor((area.height - pitch * 0.5) / rowHeight);
  const left = area.x + (area.width - columns * pitch) / 2;
  const top = area.y + (area.height - (rows - 1) * rowHeight) / 2;

  for (let row = 0; row < rows; row += 1) {
    const shift = row % 2 ? pitch / 2 : 0;
    for (let column = 0; column <= columns; column += 1) {
      if (row % 2 && column === columns) continue;
      const x = left + shift + column * pitch + (random() - 0.5) * 2 * spec.jitter * pitch;
      const y = top + row * rowHeight + (random() - 0.5) * 2 * spec.jitter * pitch;
      const kind = random();
      if (kind < spec.flakeShare) {
        const length = (spec.flake[0] + random() * (spec.flake[1] - spec.flake[0])) * scale;
        if (!fits(x, y, length / 2)) continue;
        const width = length * spec.flakeSlim * (0.8 + random() * 0.4);
        const angle = random() * Math.PI;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        // An irregular four-sided chip, never a clean rectangle.
        const corners: Point[] = [
          [-length / 2, -width * (0.2 + random() * 0.3)],
          [length * (0.1 + random() * 0.3), -width / 2],
          [length / 2, width * (0.1 + random() * 0.3)],
          [-length * (0.1 + random() * 0.3), width / 2],
        ];
        flakes.push(
          toPath(corners.map(([u, v]) => [x + u * cos - v * sin, y + u * sin + v * cos])),
        );
      } else if (kind < spec.flakeShare + spec.coarseShare) {
        if (fits(x, y, spec.coarse * scale)) coarse.push(`M${round(x)} ${round(y)}h0`);
      } else if (fits(x, y, spec.fine * scale)) {
        fine.push(`M${round(x)} ${round(y)}h0`);
      }
    }
  }
  return {
    fine: fine.join(''),
    fineWidth: round(spec.fine * 2 * scale),
    coarse: coarse.join(''),
    coarseWidth: round(spec.coarse * 2 * scale),
    flakes: flakes.join(''),
  };
}

/* ------------------------------------------------------------------ */
/* The kernel in section                                               */
/* ------------------------------------------------------------------ */

interface KernelShape {
  /** Half length and half height. */
  a: number;
  b: number;
  /** Above 1 the ends get more pointed. */
  pointed: number;
  /** Positive: fuller towards the brush end (right); negative: towards the germ (left). */
  lean: number;
}

/** Wheat plump and ovoid; spelt slimmer, both ends drawn out; rye long and slim, pointed at the germ. */
const KERNEL_SHAPES: Record<GrainKind, KernelShape> = {
  wheat: { a: 25, b: 13.5, pointed: 0.92, lean: -0.1 },
  spelt: { a: 28, b: 10.5, pointed: 1.12, lean: -0.04 },
  rye: { a: 30, b: 9, pointed: 1.02, lean: 0.1 },
};

/** Thickness of the outer layers (bran) in the section. */
const BRAN = 2.2;

function kernelPoint(shape: KernelShape, angle: number, inset = 0): Point {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const a = shape.a - inset;
  const b = shape.b - inset;
  return [a * cos, b * Math.sign(sin) * Math.abs(sin) ** shape.pointed * (1 + shape.lean * cos)];
}

function kernelRing(shape: KernelShape, from: number, to: number, inset: number): Point[] {
  const steps = 72;
  return Array.from({ length: steps + 1 }, (_, step) =>
    kernelPoint(shape, from + ((to - from) * step) / steps, inset),
  );
}

export interface KernelSection {
  /** Outer contour of the kernel and of the endosperm, closed, around (0, 0), germ on the left. */
  outer: string;
  endosperm: string;
  /** The endosperm is the light flour: its fine raster inside the contour. */
  flour: GrindMarks;
  /** The bran layer between the two contours, all around. */
  bran: string;
  /** The same, only along the lower side (a part of the outer layers). */
  branPart: string;
  /** The outer contour where `branPart` is not (open path). */
  outerRest: string;
  /** The germ: an ellipse at the lower left end. */
  germ: { cx: number; cy: number; rx: number; ry: number; rotate: number };
  /** The brush: fine hairs at the end opposite the germ. */
  brush: string;
  /** Spelt only: the husk (glumes) that is removed before milling. */
  husk?: string;
  halfLength: number;
}

export function kernelSection(grain: GrainKind): KernelSection {
  const shape = KERNEL_SHAPES[grain];
  const full = Math.PI * 2;
  const outer = kernelRing(shape, 0, full, 0);
  const inner = kernelRing(shape, 0, full, BRAN);
  // Lower side: from the brush end round to the germ (y grows downwards).
  const partOuter = kernelRing(shape, 0.06 * Math.PI, 0.74 * Math.PI, 0);
  const partInner = kernelRing(shape, 0.06 * Math.PI, 0.74 * Math.PI, BRAN).reverse();
  const brush = [-0.34, -0.12, 0.12, 0.34]
    .map((offset) => {
      const [x, y] = kernelPoint(shape, offset * 0.5, 0);
      return `M${round(x)} ${round(y)}L${round(x + 3.6)} ${round(y + offset * 5)}`;
    })
    .join('');
  const husk =
    grain === 'spelt'
      ? // Two glumes closing over the kernel, a stub of the rachis at the base.
        `M${-shape.a - 5} -4C${-shape.a + 4} ${-shape.b - 7} ${shape.a - 8} ${-shape.b - 6} ${shape.a + 9} 0` +
        `C${shape.a - 8} ${shape.b + 6} ${-shape.a + 4} ${shape.b + 7} ${-shape.a - 5} 4Z` +
        `M${-shape.a - 5} -2.5H${-shape.a - 10}M${-shape.a - 5} 2.5H${-shape.a - 10}`
      : undefined;
  const clearance = 1.6;
  const flour = grindMarks('hell', {
    x: -shape.a,
    y: -shape.b,
    width: shape.a * 2,
    height: shape.b * 2,
    seed: 3,
    inside: (x, y) =>
      [
        [x - clearance, y],
        [x + clearance, y],
        [x, y - clearance],
        [x, y + clearance],
      ].every((point) => pointInPolygon(point as Point, inner)),
  });
  return {
    outer: toPath(outer),
    endosperm: toPath(inner),
    flour,
    bran: toPath(outer) + toPath(inner),
    branPart: toPath([...partOuter, ...partInner]),
    outerRest: toPath(kernelRing(shape, 0.74 * Math.PI, 2.06 * Math.PI, 0), false),
    germ: {
      cx: round(-shape.a + 8.2),
      cy: round(shape.b * 0.3),
      rx: 5.2,
      ry: Math.min(3.4, shape.b * 0.36),
      rotate: grain === 'rye' ? -18 : -34,
    },
    brush,
    husk,
    halfLength: shape.a,
  };
}

/* ------------------------------------------------------------------ */
/* The ear                                                             */
/* ------------------------------------------------------------------ */

interface EarShape {
  /** Length of the ear along its axis. */
  length: number;
  /** Spikelets in all, alternating left and right. */
  spikelets: number;
  /** Length and width of a spikelet, and its angle to the axis (degrees). */
  reach: number;
  width: number;
  spread: number;
  /** How far the tip nods to the side. */
  nod: number;
  /** Length of the awns (0: awnless). */
  awn: number;
}

/**
 * Wheat: short, dense, plump, awnless (as most bread wheat). Spelt: long and
 * loose, slim spikelets set apart so the rachis shows, nodding. Rye: slim,
 * many narrow spikelets, long awns.
 */
const EAR_SHAPES: Record<GrainKind, EarShape> = {
  wheat: { length: 58, spikelets: 15, reach: 14, width: 7.6, spread: 27, nod: 0, awn: 0 },
  spelt: { length: 78, spikelets: 13, reach: 14.5, width: 5.2, spread: 20, nod: 8, awn: 0 },
  rye: { length: 60, spikelets: 19, reach: 11.5, width: 4, spread: 18, nod: 4, awn: 20 },
};

export interface GrainEar {
  /** The stalk under the ear and the rachis through it (open path). */
  stalk: string;
  /** The spikelets, closed shapes, listed from the tip down (the lower ones lie over the upper). */
  spikelets: string[];
  awns: string;
  /** Top of the drawing above the base (ear and awns). */
  height: number;
}

/** The ear standing on (x, baseY), growing upwards; `stalk` px of stalk below it. */
export function grainEar(grain: GrainKind, x: number, baseY: number, stalk = 12): GrainEar {
  const shape = EAR_SHAPES[grain];
  const axis = (along: number): Point => [
    x + shape.nod * along * along,
    baseY - shape.length * along,
  ];
  const direction = (along: number): Point => {
    const dx = 2 * shape.nod * along;
    const dy = -shape.length;
    const norm = Math.hypot(dx, dy);
    return [dx / norm, dy / norm];
  };
  const lens = (from: Point, [ux, uy]: Point, reach: number, width: number) => {
    const tip: Point = [from[0] + ux * reach, from[1] + uy * reach];
    const [nx, ny] = [-uy, ux];
    const belly = (side: number): Point => [
      from[0] + ux * reach * 0.42 + nx * width * side,
      from[1] + uy * reach * 0.42 + ny * width * side,
    ];
    const [ax, ay] = belly(1);
    const [bx, by] = belly(-1);
    return {
      tip,
      d: `M${round(from[0])} ${round(from[1])}Q${round(ax)} ${round(ay)} ${round(tip[0])} ${round(tip[1])}Q${round(bx)} ${round(by)} ${round(from[0])} ${round(from[1])}Z`,
    };
  };

  const spikelets: string[] = [];
  const awns: string[] = [];
  const awn = (tip: Point, side: number, along: number) => {
    if (!shape.awn) return;
    // Awns are straight and stiff: a narrow fan, a few degrees off the axis on each side.
    const [ax, ay] = direction(along);
    const angle = (side * 14 * Math.PI) / 180;
    const length = shape.awn * (0.75 + 0.35 * along);
    const ux = ax * Math.cos(angle) - ay * Math.sin(angle);
    const uy = ax * Math.sin(angle) + ay * Math.cos(angle);
    awns.push(
      `M${round(tip[0])} ${round(tip[1])}L${round(tip[0] + ux * length)} ${round(tip[1] + uy * length)}`,
    );
  };

  // The terminal spikelet stands on the tip, in the direction of the axis.
  const top = lens(axis(0.94), direction(1), shape.reach * 0.8, shape.width * 0.8);
  spikelets.push(top.d);
  awn(top.tip, 0, 1);

  for (let index = shape.spikelets - 1; index >= 0; index -= 1) {
    const along = ((index + 0.3) / shape.spikelets) * 0.94;
    const side = index % 2 ? 1 : -1;
    const [dx, dy] = direction(along);
    const angle = (side * shape.spread * Math.PI) / 180;
    const unit: Point = [
      dx * Math.cos(angle) - dy * Math.sin(angle),
      dx * Math.sin(angle) + dy * Math.cos(angle),
    ];
    // Smaller at the base and towards the tip, fullest in the middle third.
    const size = 0.66 + 0.34 * Math.sin(Math.PI * Math.min(1, along * 1.1 + 0.08));
    const spikelet = lens(axis(along), unit, shape.reach * size, shape.width * size);
    spikelets.push(spikelet.d);
    // Every second spikelet on each side carries its awn in the drawing, so the ear stays legible.
    if (index % 4 < 2) awn(spikelet.tip, side, along);
  }

  const axisPoints = Array.from({ length: 13 }, (_, step) => axis((step / 12) * 0.94));
  return {
    stalk: `M${round(x)} ${round(baseY + stalk)}` + toPath(axisPoints, false).replace('M', 'L'),
    spikelets,
    awns: awns.join(''),
    height: shape.length + shape.awn,
  };
}

/* ------------------------------------------------------------------ */
/* The kernel from outside, for the stamp                              */
/* ------------------------------------------------------------------ */

export interface StampKernel {
  /** Closed outline around (0, 0), upright, the brush on top. */
  outline: string;
  /** The crease on the ventral side (spelt: the line where the two glumes meet). */
  crease: string;
  /** Hairs of the brush on top (spelt: the stub of the rachis at the base). */
  detail: string;
  /** Section hatching at 45°, clipped to the outline: all of it, or the lower half only. */
  hatchFull: string;
  hatchHalf: string;
}

export function stampKernel(grain: GrainKind): StampKernel {
  // Half width and half height; the kernel stands upright, germ at the bottom.
  const size = { wheat: [6.2, 12], spelt: [6.4, 14], rye: [4.3, 13.5] }[grain];
  const [halfWidth, halfHeight] = size;
  const steps = 64;
  const outlinePoints: Point[] = Array.from({ length: steps }, (_, step) => {
    const angle = (step / steps) * Math.PI * 2;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    // sin < 0 is the top. Wheat: blunt top, rounder base. Spelt (in its husk): pointed top, cut base. Rye: blunt top, pointed base.
    const taper =
      grain === 'wheat' ? 1 + 0.08 * sin : grain === 'spelt' ? 1 + 0.3 * sin : 1 - 0.26 * sin;
    const pointed = grain === 'wheat' ? 0.9 : 1.1;
    return [
      halfWidth * taper * Math.sign(cos) * Math.abs(cos) ** pointed,
      halfHeight * sin,
    ] as Point;
  });

  const hatch = (fromY: number) => {
    const segments: string[] = [];
    const gap = 3;
    for (let offset = -30; offset <= 30; offset += gap) {
      // Line y = x + offset, sampled; consecutive inside samples make a segment.
      let start: Point | undefined;
      let last: Point | undefined;
      for (let x = -16; x <= 16; x += 0.2) {
        const point: Point = [x, x + offset];
        const inside = point[1] >= fromY && pointInPolygon(point, outlinePoints);
        if (inside) {
          start ??= point;
          last = point;
        } else if (start && last) {
          if (Math.hypot(last[0] - start[0], last[1] - start[1]) > 1) {
            segments.push(
              `M${round(start[0])} ${round(start[1])}L${round(last[0])} ${round(last[1])}`,
            );
          }
          start = undefined;
          last = undefined;
        }
      }
    }
    return segments.join('');
  };

  const crease =
    grain === 'spelt'
      ? `M0 ${-halfHeight + 1}C-1.6 ${-halfHeight * 0.3} -1.6 ${halfHeight * 0.4} 0 ${halfHeight}`
      : `M0 ${-halfHeight + 3}V${halfHeight - 3}`;
  const detail =
    grain === 'spelt'
      ? `M-1.6 ${halfHeight}V${halfHeight + 3.4}M1.6 ${halfHeight}V${halfHeight + 3.4}`
      : [-0.5, 0, 0.5]
          .map(
            (lean) =>
              `M${round(lean * halfWidth * 0.8)} ${round(-halfHeight + Math.abs(lean) * 1.2)}L${round(lean * halfWidth * 1.3)} ${round(-halfHeight - 3 + Math.abs(lean))}`,
          )
          .join('');
  return {
    outline: toPath(outlinePoints),
    crease,
    detail,
    hatchFull: hatch(-100),
    hatchHalf: hatch(0),
  };
}

/* ------------------------------------------------------------------ */
/* The heap                                                            */
/* ------------------------------------------------------------------ */

/** How rough the outline of a heap is. */
const HEAP_ROUGHNESS: Record<PantryFlourId, number> = {
  hell: 0,
  '1050': 0.25,
  weizenvollkorn: 0.8,
  dinkelvollkorn: 0.7,
  roggenvollkorn: 1,
};

export interface FlourHeap {
  /** The heap, closed along the base line. */
  outline: string;
  /** Its upper contour only (open), for the visible edge. */
  contour: string;
  marks: GrindMarks;
}

/** A heap of flour on the base line `baseY`, from `fromX` to `toX`, `height` high. */
export function flourHeap(
  flour: PantryFlourId,
  fromX: number,
  toX: number,
  baseY: number,
  height: number,
): FlourHeap {
  const roughness = HEAP_ROUGHNESS[flour];
  const random = seededRandom(flour.length * 977 + flour.charCodeAt(1));
  const width = toX - fromX;
  const steps = 40;
  const phases = [random() * 6, random() * 6, random() * 6];
  const profile = (along: number) => {
    // A cone at its angle of repose, the top rounded, the foot running out flat.
    const bell = Math.sin(Math.PI * along) ** 1.35;
    const bumps =
      roughness *
      bell *
      (0.55 * Math.sin(along * 23 + phases[0]) +
        0.4 * Math.sin(along * 41 + phases[1]) +
        0.3 * Math.sin(along * 67 + phases[2]));
    return Math.max(0, height * bell + bumps);
  };
  const top: Point[] = Array.from({ length: steps + 1 }, (_, step) => {
    const along = step / steps;
    return [fromX + width * along, baseY - profile(along)];
  });
  const marks = grindMarks(flour, {
    x: fromX,
    y: baseY - height,
    width,
    height,
    seed: 5,
    inside: (x, y, reach) => {
      const along = (x - fromX) / width;
      return y - reach - 1.2 > baseY - profile(along) && y + reach < baseY - 0.6;
    },
  });
  return {
    outline: toPath(top),
    contour: toPath(top, false),
    marks,
  };
}
