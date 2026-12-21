/**
 * Geometry of the flour bags of the flour finder
 * (src/components/flour-finder/FlourBag.astro; Valentin, 2026-12-20, point 1:
 * bags that differ a little, the grain on the pack, the grind shown better).
 * Everything here is computed at build time and deterministic (seeded), so
 * the drawings never change between builds.
 *
 *   grindMarks      the flour itself as a scatter: fine dots, coarser
 *                   particles and bran flakes, per flour
 *   stampKernel     the kernel from outside (ventral side, with its crease)
 *   flourHeap       a small heap of flour, its outline rougher the coarser
 *   smallBag        the same bag redrawn for a small size (flour page)
 */
import type { PantryFlourId } from './flourMixes';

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
export function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

export function pointInPolygon([x, y]: Point, polygon: Point[]) {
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
  /** The lower half of the outline, closed: the ink of the small bag of type 1050. */
  lowerHalf: string;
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
    // Steps 0 to steps / 2 run from the right edge round the base to the left edge (y >= 0).
    lowerHalf: toPath(outlinePoints.slice(0, steps / 2 + 1)),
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

/* ------------------------------------------------------------------ */
/* The bag redrawn small                                               */
/* ------------------------------------------------------------------ */

/** The bag of the finder in its own units (FlourBag.astro): 132 wide, standing on y = 194. */
export const BAG_UNITS = { width: 132, height: 196, ground: 194 } as const;
export const BAG_OUTLINE = 'M6 194V36L18 14V6H114V14L126 36V194Z';

/**
 * The folds of a real paper bag (authenticity E9d, docs/aesthetik/31-echtheit.md
 * proposal 9; Valentin 2026-12-22: "E9d: ja"), in the units of BAG_OUTLINE:
 * the side gussets, the fold under the crimped seam, the bottom fold and one
 * single crease where the bag was rolled up once. Thin lines, drawn once for
 * every bag.
 */
export const BAG_FOLDS = {
  /** Side gussets: from the shoulder down, not quite parallel to the edge. */
  sides: 'M6 36L13.5 50.5L14 187.5M126 36L118.6 51L118.3 183',
  /** The fold under the seam. */
  seam: 'M18 14L21.5 23.5L110.2 23L114 14',
  /** The one crease. */
  crease: 'M14.5 62.5L24.5 49.5L37.6 41.8',
  /** The bottom fold at the left foot. */
  foot: 'M6.5 187.5L14 187.5L20.5 193.4',
} as const;

export interface SmallBag {
  /** Size on screen; the drawing keeps the bag's units in its viewBox. */
  width: number;
  height: number;
  seam: string;
  stamp: {
    cx: number;
    cy: number;
    r: number;
    scale: number;
    /** Ink in the kernel: none (light flour), its lower half (1050), all of it (wholegrain). */
    ink: string;
    outline: string;
    crease: string;
    detail: string;
  };
  heap: { outline: string; contour: string; dots: string; flakes: string };
}

/**
 * The bag of the finder redrawn for a small size (flour page, variant 3
 * "Sieb", Valentin 2026-12-21: "Variante 3 (Sieb) so nehmen.", "Tüte ohne
 * Namensfeld passt."): the same gable bag, seam, stamp and heap, with fewer
 * marks, so that nothing turns into a grey tone.
 *   - no label field; the stamp moves down into its place;
 *   - the seam keeps ticks at least 4px apart on screen;
 *   - in the stamp ink replaces the hatch (a hatch would be a grey tone):
 *     an empty kernel is the light flour, its lower half type 1050, all of
 *     it wholegrain; the crease goes where the ink covers the kernel, the
 *     brush hairs below 60px;
 *   - the heap keeps its outline and flakes, its dots thinned to the size.
 * Lines keep their px width (drawing.css), so the bag is sharp at any size.
 */
export function smallBag(flour: PantryFlourId, width: number): SmallBag {
  const scale = width / BAG_UNITS.width;
  const extraction = FLOUR_EXTRACTION[flour];
  const kernel = stampKernel(FLOUR_GRAIN[flour]);

  const ticks = Math.max(3, Math.floor((96 * scale) / 4) - 1);
  let seam = 'M18 14H114';
  for (let tick = 1; tick <= ticks; tick += 1)
    seam += `M${round(18 + (96 * tick) / (ticks + 1))} 6V14`;

  const heap = flourHeap(flour, 48, 131, BAG_UNITS.ground - 1, 27);
  const dots = `${heap.marks.fine}${heap.marks.coarse}`.match(/M[\d.]+ [\d.]+h0/g) ?? [];
  const keep = Math.max(1, Math.round(1 / (scale * scale) / 1.6));

  return {
    width,
    height: Math.round(BAG_UNITS.height * scale),
    seam,
    stamp: {
      cx: 66,
      cy: 84,
      r: scale < 0.3 ? 26 : 24,
      scale: scale < 0.3 ? 1.5 : 1.25,
      ink: extraction === 0 ? '' : extraction === 1 ? kernel.outline : kernel.lowerHalf,
      outline: kernel.outline,
      crease: extraction === 1 || scale < 0.3 ? '' : kernel.crease,
      detail: scale >= 0.45 ? kernel.detail : '',
    },
    heap: {
      outline: heap.outline,
      contour: heap.contour,
      dots: dots.filter((_, index) => index % keep === 0).join(''),
      flakes: heap.marks.flakes,
    },
  };
}
