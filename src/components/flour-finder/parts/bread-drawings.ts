/**
 * The bread drawings of "Was kann ich mit meinem Mehl backen?": Valentin's
 * choice, set a "Ansicht" (proposals/breads-drawings.ts), with his
 * adjustments of 2026-12-20:
 *
 *   "Weizen, Vollkorn und Roggenmisch: Die zwei Linien unten am Brot stören
 *    mich etwas, sie sind zu groß. Diese Grafiken insgesamt noch etwas
 *    schöner darstellen."
 *   "Weizenbrot: Das Ohr als schwarze Klinge ist etwas zu kräftig, geht aber
 *    in die richtige Richtung."
 *   "Toast, Focaccia und Ciabatta: Im Vergleich zu den Laiben noch zu simpel.
 *    Im Stil anpassen, damit sie etwas detaillierter wirken."
 *   "Toast: die Wölbungen nicht ganz so tief."
 * and, the same day, on version 05:
 *   "Weizen-Ohr: noch leichter."
 *   "Toast: unten wirklich eckig, kein Trapez."
 *
 * One family in the field 160 × 120, the breads stand on y = 118. One
 * vocabulary for all of them:
 *   the 2px edge       the outline
 *   the halftone       the crust: dots, larger where the bread baked darker
 *                      (the top), finer towards the base; the grain of the
 *                      dots is the flour (even: light flour, coarse and
 *                      uneven: wholemeal, close: rye)
 *   paper              flour on the crust (the rings of the proofing basket
 *                      as rows of finer dots, the dusted ciabatta),
 *                      the sheen of the oil
 *   the thin line      a cut, a seam, a fold
 *   ink                the edge of the ear, dark seeds
 *
 * His first guideline stays in the numbers of LOAVES: the four oblong loaves
 * are one construction; wheat rises highest and has the clearest ear,
 * wholemeal a little less with a coarse grain, the seeded loaf like wholemeal
 * with seeds on top, rye lowest and darkest, without an ear. Toast is the tin
 * loaf with its three domes, focaccia the flat dimpled slab, ciabatta the low
 * taut pillow under its flour, the lightest of all.
 *
 * Everything is computed at build time from seeded generators: the same
 * picture in every build.
 */
import {
  Outline,
  cubicAt,
  ellipse,
  inside,
  pt,
  round,
  scatter,
  seeded,
  splitCubic,
  type Cubic,
  type Point,
} from './drawing-geometry';

export type BreadKind =
  'weizen' | 'vollkorn' | 'roggen' | 'saaten' | 'toast' | 'focaccia' | 'ciabatta' | 'baguette';

/** Recipe code to drawing. */
export const BREAD_KINDS: Record<string, BreadKind> = {
  'BR-01': 'weizen',
  'BR-02': 'vollkorn',
  'BR-03': 'roggen',
  'BR-04': 'saaten',
  'BR-05': 'toast',
  'BR-06': 'focaccia',
  'BR-07': 'ciabatta',
  'BR-08': 'baguette',
};

/**
 * One layer of a drawing; the layers are drawn in order. Dots are halftone
 * dots: zero-length sub-paths, drawn with a round cap, `size` their diameter.
 */
export type BreadMark = (
  | { type: 'dots'; d: string; size: number }
  | { type: 'line'; d: string; weight: 'edge' | 'thin' }
  | { type: 'area'; d: string; tone: 'paper' | 'ink'; outline?: 'thin' }
) & {
  /** Cut off at the outline of the bread. */
  clip?: boolean;
};

export interface BreadDrawing {
  /** Outline of the whole bread: its paper and the clip path. */
  silhouette: string;
  marks: BreadMark[];
}

/** Ground line of every drawing. */
const GROUND = 118;

/* ------------------------------------------------------------------ */
/* The halftone                                                        */
/* ------------------------------------------------------------------ */

interface HalftoneOptions {
  seed: number;
  /** Distance between two dots (offset rows). */
  pitch: number;
  /** How far a dot leaves its place, as a share of the pitch: 0 a raster, 0.3 a grain. */
  jitter: number;
  /** Radius of the dot at a place; 0 leaves the place empty. */
  radius: (x: number, y: number, random: () => number) => number;
  /** Room kept between a dot and the outline. */
  margin?: number;
  /** Areas that stay empty (an opened cut). */
  blocked?: Point[][];
  /** Rows of much finer dots, counted from the ground (0 is the lowest): a light stripe. */
  fineRows?: number[];
}

/** Dots of a light stripe, against the dots around it. */
const FINE_ROW = 0.4;

/** Whole dots inside an outline, none of them cut: one layer per dot size. */
function halftone(polygon: Point[], options: HalftoneOptions): BreadMark[] {
  const random = seeded(options.seed);
  const margin = options.margin ?? 1.9;
  const xs = polygon.map(([x]) => x);
  const ys = polygon.map(([, y]) => y);
  const [left, right] = [Math.min(...xs), Math.max(...xs)];
  const [top, bottom] = [Math.min(...ys), Math.max(...ys)];
  const rowHeight = options.pitch * 0.866;
  const rows = Math.floor((bottom - top) / rowHeight);
  const columns = Math.floor((right - left) / options.pitch);
  // Centred on the bread, so both flanks get the same margin; counted from the ground up.
  const firstX = (left + right) / 2 - (columns * options.pitch) / 2;
  const firstY = bottom - margin - 1.6;
  const bySize = new Map<number, string[]>();
  for (let row = 0; row <= rows; row += 1) {
    const scale = options.fineRows?.includes(row) ? FINE_ROW : 1;
    const shift = row % 2 ? options.pitch / 2 : 0;
    for (let column = -1; column <= columns + 1; column += 1) {
      const x =
        firstX +
        shift +
        column * options.pitch +
        (random() - 0.5) * 2 * options.jitter * options.pitch;
      const y = firstY - row * rowHeight + (random() - 0.5) * 2 * options.jitter * options.pitch;
      const radius = Math.round(options.radius(x, y, random) * scale * 10) / 10;
      if (radius <= 0) continue;
      const reach = radius + margin;
      let free = inside(polygon, [x, y]);
      for (let corner = 0; free && corner < 8; corner += 1) {
        const angle = (corner * Math.PI) / 4;
        const point: Point = [x + reach * Math.cos(angle), y + reach * Math.sin(angle)];
        free = inside(polygon, point);
      }
      for (const area of options.blocked ?? []) {
        for (let corner = 0; free && corner < 8; corner += 1) {
          const angle = (corner * Math.PI) / 4;
          const near = radius + 2.2;
          free = !inside(area, [x + near * Math.cos(angle), y + near * Math.sin(angle)]);
        }
      }
      if (!free) continue;
      const size = round(radius * 2);
      bySize.set(size, [...(bySize.get(size) ?? []), `M${pt([x, y])}h0`]);
    }
  }
  return [...bySize.entries()]
    .sort(([a], [b]) => a - b)
    .map(([size, dots]) => ({ type: 'dots', d: dots.join(''), size }));
}

/** From `from` at the top (`topY`) to `to` at the ground; `bend` above 1 keeps the top tone longer. */
const baked =
  (topY: number, from: number, to: number, bend = 1) =>
  (_x: number, y: number) => {
    const along = Math.min(1, Math.max(0, (y - topY) / (GROUND - topY)));
    return from + (to - from) * along ** bend;
  };

/* ------------------------------------------------------------------ */
/* The four oblong loaves                                              */
/* ------------------------------------------------------------------ */

interface LoafSpec {
  /** Height in the elevation: how far the loaf rose. */
  height: number;
  /** How far the ear stands above the crust (0: the cut only tore open). */
  ear: number;
  /**
   * How deep the sliver of ink under the edge of the ear is at its tip;
   * without a value it grows with the ear.
   */
  earEdge?: number;
  /** How deep the cut opened. */
  bloom: number;
  /** The crust as a halftone. */
  crust: Omit<HalftoneOptions, 'radius' | 'blocked'> & {
    radius: (top: number) => HalftoneOptions['radius'];
  };
  /**
   * Flour lines of the proofing basket: rows of the raster with much finer
   * dots, counted from the ground. Light stripes, as fine as the raster itself.
   */
  rings: number[];
  seeds: boolean;
}

const LOAVES: Record<'weizen' | 'vollkorn' | 'roggen' | 'saaten', LoafSpec> = {
  // Light flour: an even raster, fine; darker only where the top baked.
  // The highest ear of the four, but a light one: a fine edge of ink, no blade.
  weizen: {
    height: 70,
    ear: 8,
    earEdge: 2,
    bloom: 8,
    crust: { seed: 11, pitch: 4.4, jitter: 0.03, radius: (top) => baked(top, 1.15, 0.85, 1.2) },
    rings: [2, 5],
    seeds: false,
  },
  // Wholemeal: a coarse grain, large and small dots mixed, out of line.
  vollkorn: {
    height: 60,
    ear: 5,
    bloom: 6.5,
    crust: {
      seed: 23,
      pitch: 5.7,
      jitter: 0.2,
      radius: (top) => (x, y, random) => (random() < 0.48 ? 1.5 : 0.85) * baked(top, 1, 0.9)(x, y),
    },
    rings: [1, 3],
    seeds: false,
  },
  saaten: {
    height: 59,
    ear: 4,
    bloom: 6,
    crust: { seed: 31, pitch: 4.8, jitter: 0.1, radius: (top) => baked(top, 1, 0.7, 1.1) },
    rings: [],
    seeds: true,
  },
  // Rye: the closest raster, the darkest loaf.
  roggen: {
    height: 51,
    ear: 0,
    bloom: 5,
    crust: { seed: 47, pitch: 3.5, jitter: 0.05, radius: (top) => baked(top, 0.98, 0.8) },
    rings: [2, 5],
    seeds: false,
  },
};

type LoafKind = keyof typeof LOAVES;

/** Side elevation of a loaf: the outline with its ear, the opened cut, the edge of the ear. */
function loafElevation(kind: LoafKind) {
  const { height: h, ear, earEdge, bloom } = LOAVES[kind];
  const top = GROUND - h;
  // The base stands flat and firm; the flank turns under it in a tight corner.
  const start: Point = [25, GROUND];
  const cornerLeft: Cubic = [start, [15.5, GROUND], [11.5, GROUND - 6], [12, GROUND - 0.35 * h]];
  const domeLeft: Cubic = [cornerLeft[3], [13.5, GROUND - 0.83 * h], [43, top], [80, top]];
  const domeRight: Cubic = [
    domeLeft[3],
    [117, top],
    [146.5, GROUND - 0.83 * h],
    [148, GROUND - 0.35 * h],
  ];
  const cornerRight: Cubic = [domeRight[3], [148.5, GROUND - 6], [144.5, GROUND], [135, GROUND]];

  // The cut runs along the loaf: from A on the left shoulder to B right of the top.
  const [beforeCut, afterStart] = splitCubic(domeLeft, 0.5);
  const [underEarRight, afterCut] = splitCubic(domeRight, 0.34);
  const a = beforeCut[3];
  const b = afterCut[0];
  const span = b[0] - a[0];
  // The ear leaves the crust at A, keeps close to it and lifts to its edge shortly before B.
  const peak: Point = [b[0] - 9, top - ear];
  const earCurve: Cubic = [
    a,
    [a[0] + span * 0.3, afterStart[1][1] - ear * 0.1],
    [a[0] + span * 0.66, top - ear * 0.62],
    peak,
  ];
  // The lower lip of the cut sags below the top by `bloom`.
  const lipControl = (top + bloom - (a[1] + b[1]) / 8) / 0.75;
  const lipC1: Point = [a[0] + span * 0.3, lipControl];
  const lipC2: Point = [a[0] + span * 0.72, lipControl];

  const outline = new Outline().moveTo(start).curveTo(cornerLeft[1], cornerLeft[2], cornerLeft[3]);
  outline.curveTo(beforeCut[1], beforeCut[2], a);
  const opening = new Outline().moveTo(a);
  for (const path of [outline, opening]) {
    if (ear > 0) {
      path.curveTo(earCurve[1], earCurve[2], peak).lineTo(b);
    } else {
      path.curveTo(afterStart[1], afterStart[2], afterStart[3]);
      path.curveTo(underEarRight[1], underEarRight[2], b);
    }
  }
  outline.curveTo(afterCut[1], afterCut[2], afterCut[3]);
  outline.curveTo(cornerRight[1], cornerRight[2], cornerRight[3]);
  opening.curveTo(lipC2, lipC1, a);

  // The edge of the ear: a sliver of ink under its outer third, widest at the tip
  // (the crust there bakes darkest). Thin, so the ear stays a line and not a blade.
  let sliver: string | undefined;
  if (ear > 0) {
    const [, outer] = splitCubic(earCurve, 0.3);
    const depth = earEdge ?? 1.2 + ear * 0.26;
    const fall = depth / (b[1] - peak[1]);
    const steps = 10;
    const upper = Array.from({ length: steps + 1 }, (_, step) => cubicAt(outer, step / steps));
    const lower = upper.map(([x, y], step): Point => {
      const grown = (step / steps) ** 1.7;
      return [x + (b[0] - peak[0]) * fall * grown, y + depth * grown];
    });
    sliver = `M${[...upper, ...lower.reverse()].map(pt).join('L')}Z`;
  }

  return {
    outline,
    opening,
    lip: `M${pt(a)}C${pt(lipC1)} ${pt(lipC2)} ${pt(b)}`,
    sliver,
    top,
  };
}

/** Seeds on the crust: small grains, some dark, some light, a few on the very top. */
function seedMarks(polygon: Point[], blocked: Point[], top: number, height: number): BreadMark[] {
  const places = scatter(polygon, {
    seed: 41,
    count: 30,
    radius: [2.4, 3.2],
    margin: 0.6,
    gap: 1.6,
    x: [14, 146],
    y: [top, top + height * 0.6],
    allow: (point) => !inside(blocked, point),
  });
  const random = seeded(7);
  return places.map(({ x, y, r }, index) => {
    const dark = index % 3 === 0;
    return {
      type: 'area',
      d: ellipse(x, y, r, r * (dark ? 0.42 : 0.5), random() * 180),
      tone: dark ? 'ink' : 'paper',
      outline: 'thin',
    };
  });
}

function loaf(kind: LoafKind): BreadDrawing {
  const spec = LOAVES[kind];
  const shape = loafElevation(kind);
  const tone = spec.crust.radius(shape.top);
  // The raster begins below the cut: no stray dots beside its lip.
  const firstRow = shape.top + spec.bloom + 4;
  const marks: BreadMark[] = halftone(shape.outline.polygon, {
    ...spec.crust,
    radius: (x, y, random) => (y < firstRow ? 0 : tone(x, y, random)),
    blocked: [shape.opening.polygon],
    fineRows: spec.rings,
  });
  marks.push({ type: 'line', d: shape.lip, weight: 'thin' });
  if (shape.sliver) marks.push({ type: 'area', d: shape.sliver, tone: 'ink' });
  if (spec.seeds) {
    marks.push(...seedMarks(shape.outline.polygon, shape.opening.polygon, shape.top, spec.height));
  }
  marks.push({ type: 'line', d: shape.outline.d, weight: 'edge' });
  return { silhouette: shape.outline.d, marks };
}

/* ------------------------------------------------------------------ */
/* Toast                                                               */
/* ------------------------------------------------------------------ */

/**
 * The tin loaf from its long side: upright sides and square corners at the
 * base (the tin), the crust swelling over the rim of the tin, three domes.
 * The valleys between the domes are shallow ("die Wölbungen nicht ganz so
 * tief"). Above the rim the crust is baked (the darker raster), the sides
 * out of the tin stay pale.
 */
function toast(): BreadDrawing {
  const left = 26;
  const right = 134;
  const rim = GROUND - 39;
  const peak = GROUND - 57;
  const valley = peak + 7;
  const shoulder = rim - 6.5;
  const overhang = 2.4;
  const first = left - overhang;
  const dome = (right + overhang - first) / 3;

  const outline = new Outline().moveTo([left, GROUND]);
  outline.lineTo([left, rim + 1.5]);
  outline.curveTo([left - 0.2, rim - 0.5], [first, rim - 1.5], [first, shoulder]);
  for (let index = 0; index < 3; index += 1) {
    const from = first + dome * index;
    const to = from + dome;
    const centre = (from + to) / 2;
    if (index === 0)
      outline.curveTo([from, peak + 3.5], [centre - dome * 0.3, peak], [centre, peak]);
    else outline.curveTo([from + 1.4, valley - 3.4], [centre - dome * 0.3, peak], [centre, peak]);
    if (index === 2) outline.curveTo([centre + dome * 0.3, peak], [to, peak + 3.5], [to, shoulder]);
    else outline.curveTo([centre + dome * 0.3, peak], [to - 1.4, valley - 3.4], [to, valley]);
  }
  outline.curveTo([right + overhang, rim - 1.5], [right + 0.2, rim - 0.5], [right, rim + 1.5]);
  outline.lineTo([right, GROUND]);

  // The seams where the three pieces of dough grew together: short, from the valleys down.
  const seams = [1, 2]
    .map((index) => {
      const x = first + dome * index;
      return `M${pt([x, valley])}C${pt([x - 0.9, valley + 5])} ${pt([x + 0.9, valley + 9])} ${pt([x, valley + 14])}`;
    })
    .join('');
  // The mark of the tin's rim on both sides: a short fold under the swelling crust.
  const folds = `M${pt([left - 0.4, rim + 1])}H${round(left + 7)}M${pt([right + 0.4, rim + 1])}H${round(right - 7)}`;

  return {
    silhouette: outline.d,
    marks: [
      ...halftone(outline.polygon, {
        seed: 53,
        pitch: 4.4,
        jitter: 0.02,
        radius: (_x, y) => {
          if (y > rim + 1) return 0.62;
          const along = (y - peak) / (rim - peak);
          return 1.12 - 0.2 * Math.min(1, Math.max(0, along));
        },
      }),
      { type: 'line', d: seams, weight: 'thin' },
      { type: 'line', d: folds, weight: 'thin' },
      { type: 'line', d: outline.d, weight: 'edge' },
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Focaccia                                                            */
/* ------------------------------------------------------------------ */

/**
 * Focaccia as in version 01 ("passt eigentlich"): a flat slab, the top
 * dimpled by the fingers. Now with what the loaves have: the baked crust as
 * the raster, darker towards the top; deeper dimples and one large bubble in
 * the outline; the sheen of the oil as a short line inside every cushion,
 * which stays light there.
 */
function focaccia(): BreadDrawing {
  const top = GROUND - 21;
  // The dimples (x, how far they dip below the top) and how high the cushion after each rises.
  const dimples: { x: number; dip: number; rise: number }[] = [
    { x: 32, dip: 3.4, rise: 3 },
    { x: 51, dip: 4, rise: 6.4 },
    { x: 75, dip: 3.2, rise: 2.6 },
    { x: 94, dip: 4.2, rise: 3.6 },
    { x: 117, dip: 3.4, rise: 2.8 },
  ];
  const outline = new Outline().moveTo([15, GROUND]);
  outline.curveTo([13, GROUND], [12, GROUND - 1], [12, GROUND - 3]);
  outline.lineTo([12, top + 6]);
  // The cushions: the first rises out of the rounded corner, the last runs into the other.
  const first: Cubic = [
    [12, top + 6],
    [12, top - 2],
    [23, top - 3.4],
    [dimples[0].x, top + dimples[0].dip],
  ];
  const cushions: Cubic[] = [first];
  outline.curveTo(first[1], first[2], first[3]);
  dimples.forEach((dimple, index) => {
    const next = dimples[index + 1];
    const from: Point = [dimple.x, top + dimple.dip];
    const lift = top - dimple.rise * 1.34;
    const cushion: Cubic = next
      ? [from, [from[0] + 3, lift], [next.x - 3, lift], [next.x, top + next.dip]]
      : [from, [from[0] + 9, top - 3.6], [148, top - 2], [148, top + 6]];
    cushions.push(cushion);
    outline.curveTo(cushion[1], cushion[2], cushion[3]);
  });
  outline.lineTo([148, GROUND - 3]);
  outline.curveTo([148, GROUND - 1], [147, GROUND], [145, GROUND]);

  // The oil shines on the cushions: a short line inside each, following its round.
  const sheenLines = cushions.map((cushion, index) => {
    // None like the other: where on the cushion the light sits, and how long it is.
    const [from, to] = [
      [0.3, 0.62],
      [0.2, 0.5],
      [0.18, 0.56],
      [0.24, 0.5],
      [0.2, 0.52],
      [0.3, 0.58],
    ][index % 6];
    const steps = 6;
    return Array.from({ length: steps + 1 }, (_, step): Point => {
      const [x, y] = cubicAt(cushion, from + ((to - from) * step) / steps);
      return [x + 0.8, y + 3.2];
    });
  });
  const sheen = sheenLines.map((points) => `M${points.map(pt).join('L')}`).join('');
  // Around each line the crust stays light: a narrow band without dots.
  const sheenAreas = sheenLines.map((points) => [
    ...points.map(([x, y]): Point => [x, y - 1.2]),
    ...points.map(([x, y]): Point => [x, y + 1.2]).reverse(),
  ]);

  return {
    silhouette: outline.d,
    marks: [
      ...halftone(outline.polygon, {
        seed: 61,
        pitch: 4.1,
        jitter: 0.06,
        radius: baked(top - 4, 1.12, 0.62, 0.8),
        blocked: sheenAreas,
      }),
      { type: 'line', d: sheen, weight: 'thin' },
      { type: 'line', d: outline.d, weight: 'edge' },
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Ciabatta                                                            */
/* ------------------------------------------------------------------ */

/**
 * Ciabatta ("hohe Hydration, am fluffigsten, die meiste
 * Oberflächenspannung"): low and wide, the skin taut like a filled cushion.
 * The flanks bulge out over the base and tuck under; under the skin a large
 * bubble lifts the outline. The top is white with flour down to an uneven
 * edge; where the skin stretched, the flour tore into fine lines. The flank
 * shows the dough: the lightest raster of the family.
 */
function ciabatta(): BreadDrawing {
  const g = GROUND;
  const outline = new Outline().moveTo([30, g]);
  outline.curveTo([16, g], [8, g - 6], [8, g - 17.5]);
  outline.curveTo([8, g - 31], [24, g - 39], [46, g - 40.6]);
  // The bubble under the skin.
  outline.curveTo([52, g - 44], [68, g - 44.2], [76, g - 41.6]);
  outline.curveTo([90, g - 41.6], [104, g - 40.8], [116, g - 39.6]);
  outline.curveTo([138, g - 37.4], [152, g - 29.5], [152, g - 16.5]);
  outline.curveTo([152, g - 6], [144, g], [130, g]);

  // The edge of the flour: it lies on the top and runs out unevenly down the flank.
  const flourEdge =
    `M4 ${g - 19}C14 ${g - 25.5} 24 ${g - 22.5} 36 ${g - 26.5}` +
    `C48 ${g - 30.5} 58 ${g - 25.5} 72 ${g - 28.5}` +
    `C86 ${g - 31.5} 96 ${g - 26} 110 ${g - 27.5}` +
    `C124 ${g - 29} 136 ${g - 22} 156 ${g - 20.5}`;
  const flourPolygon = new Outline().moveTo([4, g - 19]);
  flourPolygon.curveTo([14, g - 25.5], [24, g - 22.5], [36, g - 26.5]);
  flourPolygon.curveTo([48, g - 30.5], [58, g - 25.5], [72, g - 28.5]);
  flourPolygon.curveTo([86, g - 31.5], [96, g - 26], [110, g - 27.5]);
  flourPolygon.curveTo([124, g - 29], [136, g - 22], [156, g - 20.5]);
  flourPolygon.lineTo([156, 0]).lineTo([4, 0]);

  // Where the taut skin stretched, the flour tore: fine lines across the top, all leaning one way.
  const tears: [number, number, number][] = [
    [26, g - 33, 9],
    [41, g - 36.5, 6],
    [78, g - 38, 11],
    [93, g - 35.5, 6],
    [112, g - 35.5, 9],
    [129, g - 30.5, 6],
  ];
  const tearLines = tears
    .map(([x, y, length]) => `M${pt([x, y])}l${round(length)} ${round(length * 0.42)}`)
    .join('');

  return {
    silhouette: outline.d,
    marks: [
      ...halftone(outline.polygon, {
        seed: 71,
        pitch: 6,
        jitter: 0.04,
        radius: () => 0.7,
        blocked: [flourPolygon.polygon],
      }),
      { type: 'line', d: flourEdge, weight: 'thin', clip: true },
      { type: 'line', d: tearLines, weight: 'thin' },
      { type: 'line', d: outline.d, weight: 'edge' },
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Baguette                                                            */
/* ------------------------------------------------------------------ */

/** Baguette: long and slim, four cuts opened into leaves. */
function baguette(): BreadDrawing {
  const outline = new Outline().moveTo([8, 118]);
  outline.curveTo([2, 118], [2, 109], [8, 105]).curveTo([40, 96.5], [120, 96.5], [152, 105]);
  outline.curveTo([158, 109], [158, 118], [152, 118]);
  const cuts = [30, 58, 86, 114].map((x) => {
    const leaf = new Outline().moveTo([x, 108.4]);
    leaf.curveTo([x + 5, 103.6], [x + 11, 101.6], [x + 17, 101.4]);
    leaf.curveTo([x + 13, 105.6], [x + 7, 107.8], [x, 108.4]);
    return leaf;
  });
  return {
    silhouette: outline.d,
    marks: [
      ...halftone(outline.polygon, {
        seed: 83,
        pitch: 4.6,
        jitter: 0.03,
        radius: baked(98, 1.1, 0.62),
        blocked: cuts.map((cut) => cut.polygon),
      }),
      ...cuts.map((cut): BreadMark => ({ type: 'line', d: cut.d, weight: 'thin' })),
      { type: 'line', d: outline.d, weight: 'edge' },
    ],
  };
}

export function breadDrawing(kind: BreadKind): BreadDrawing {
  switch (kind) {
    case 'toast':
      return toast();
    case 'focaccia':
      return focaccia();
    case 'ciabatta':
      return ciabatta();
    case 'baguette':
      return baguette();
    default:
      return loaf(kind);
  }
}
