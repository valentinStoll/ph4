/**
 * Geometry of the bread drawings for "Was kann ich mit meinem Mehl backen?"
 * (Valentin, 2026-12-20: "Unten keine Fotos, sondern nur Grafiken der Brote.
 * Entwickle dafür Varianten, die alle zusammenpassen.").
 *
 * Three sets, each a whole family in the same field (160 × 120, the breads
 * stand on y = 118):
 *   a  "Ansicht": side elevation, crust as a raster, the cut and its ear
 *   b  "Halbschnitt": left half elevation, right half section with the crumb
 *   c  "Schrägsicht": seen slightly from above, as in the photos
 *
 * His guideline is in the numbers of LOAVES: the four oblong loaves are one
 * construction; wheat rises highest and has the clearest ear, wholemeal a
 * little less with a coarse raster, the seeded loaf like wholemeal with seeds
 * on top, rye lowest with the densest (darkest) raster and no ear. Toast has
 * its three domes, focaccia keeps the idea of version 01, ciabatta is a low
 * taut pillow, the lightest raster (most water, most air), dusted with flour.
 *
 * Everything is a list of paths, drawn in order by breads-drawing.astro.
 * Scattered things (seeds, pores) come from a seeded generator, so every
 * build draws the same picture.
 */

export type BreadKind =
  'weizen' | 'vollkorn' | 'roggen' | 'saaten' | 'toast' | 'focaccia' | 'ciabatta' | 'baguette';

export type BreadSet = 'a' | 'b' | 'c';

/** Raster of a crust: the dot raster "Teig", from airy to dense. */
export type BreadRaster = 'airy' | 'soft' | 'dough' | 'coarse' | 'dense';

export type BreadClip = 'none' | 'shape' | 'left' | 'left-shape' | 'right' | 'right-shape';

export interface BreadPart {
  d: string;
  /** Line type of drawing.css, or a crust band in units of the drawing. */
  stroke: 'edge' | 'thin' | 'axis' | 'none' | number;
  fill: 'none' | 'paper' | 'ink' | BreadRaster;
  clip: BreadClip;
}

export interface BreadDrawingData {
  /** Outline of the whole bread: clip path, and the dashed bread that is "not there". */
  silhouette: string;
  parts: BreadPart[];
}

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

/** Ground line of every drawing. */
const GROUND = 118;
/** The section plane of set b. */
const CENTRE = 80;

type Point = [number, number];
type Cubic = [Point, Point, Point, Point];

const round = (value: number) => Math.round(value * 10) / 10;
const pt = ([x, y]: Point) => `${round(x)} ${round(y)}`;

function cubicAt([p0, p1, p2, p3]: Cubic, t: number): Point {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
}

/** De Casteljau: the two parts of a cubic at t. */
function splitCubic([p0, p1, p2, p3]: Cubic, t: number): [Cubic, Cubic] {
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
class Outline {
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

function inside(polygon: Point[], [x, y]: Point): boolean {
  let within = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) within = !within;
  }
  return within;
}

/** Seeded generator (mulberry32): the same scatter in every build. */
function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function ellipse(cx: number, cy: number, rx: number, ry: number, degrees = 0): string {
  const angle = (degrees * Math.PI) / 180;
  const dx = rx * Math.cos(angle);
  const dy = rx * Math.sin(angle);
  const arc = `A${round(rx)} ${round(ry)} ${round(degrees)} 1 0`;
  return `M${pt([cx - dx, cy - dy])}${arc} ${pt([cx + dx, cy + dy])}${arc} ${pt([cx - dx, cy - dy])}Z`;
}

interface Blob {
  x: number;
  y: number;
  r: number;
}

interface ScatterOptions {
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
function scatter(polygon: Point[], options: ScatterOptions): Blob[] {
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

const part = (
  d: string,
  stroke: BreadPart['stroke'],
  fill: BreadPart['fill'] = 'none',
  clip: BreadClip = 'none',
): BreadPart => ({ d, stroke, fill, clip });

/* ------------------------------------------------------------------ */
/* The four oblong loaves                                              */
/* ------------------------------------------------------------------ */

interface LoafSpec {
  /** Height in the elevation: how far the loaf rose. */
  height: number;
  /** How far the ear stands above the crust (0: the cut only tore open). */
  ear: number;
  /** How deep the cut opened. */
  bloom: number;
  raster: BreadRaster;
  /** Flour lines of the proofing basket. */
  rings: boolean;
  seeds: boolean;
  /** Crumb in section: pore radii, how many, and how they crowd. */
  pores: { count: number; radius: [number, number]; gap: number; bias: number };
  /** Crust band in section. */
  crust: number;
}

const LOAVES: Record<'weizen' | 'vollkorn' | 'roggen' | 'saaten', LoafSpec> = {
  weizen: {
    height: 70,
    ear: 10,
    bloom: 9,
    raster: 'dough',
    rings: true,
    seeds: false,
    pores: { count: 30, radius: [1.6, 6.2], gap: 1.5, bias: 1.5 },
    crust: 2.4,
  },
  vollkorn: {
    height: 60,
    ear: 5,
    bloom: 6.5,
    raster: 'coarse',
    rings: true,
    seeds: false,
    pores: { count: 46, radius: [1.1, 3.4], gap: 1.3, bias: 1.6 },
    crust: 2.8,
  },
  saaten: {
    height: 59,
    ear: 4,
    bloom: 6,
    raster: 'dough',
    rings: false,
    seeds: true,
    pores: { count: 34, radius: [1.2, 3.6], gap: 1.5, bias: 1.5 },
    crust: 2.6,
  },
  roggen: {
    height: 51,
    ear: 0,
    bloom: 6,
    raster: 'dense',
    rings: true,
    seeds: false,
    pores: { count: 150, radius: [0.7, 1.5], gap: 0.9, bias: 1.4 },
    crust: 3.2,
  },
};

type LoafKind = keyof typeof LOAVES;

/** Side elevation of a loaf: the outline with its ear, the opened cut, the flour lines. */
function loafElevation(kind: LoafKind) {
  const { height: h, ear, bloom } = LOAVES[kind];
  const top = GROUND - h;
  const start: Point = [27, GROUND];
  const cornerLeft: Cubic = [start, [16, GROUND], [11, GROUND - 7], [12, GROUND - 0.36 * h]];
  const domeLeft: Cubic = [cornerLeft[3], [14, GROUND - 0.82 * h], [44, top], [80, top]];
  const domeRight: Cubic = [
    domeLeft[3],
    [116, top],
    [146, GROUND - 0.82 * h],
    [148, GROUND - 0.36 * h],
  ];
  const cornerRight: Cubic = [domeRight[3], [149, GROUND - 7], [144, GROUND], [133, GROUND]];

  // The cut runs along the loaf: from A on the left shoulder to B right of the top.
  const [beforeCut, afterStart] = splitCubic(domeLeft, 0.5);
  const [underEarRight, afterCut] = splitCubic(domeRight, 0.34);
  const a = beforeCut[3];
  const b = afterCut[0];
  const span = b[0] - a[0];
  // The ear leaves the crust at A, keeps close to it and lifts to its edge shortly before B.
  const peak: Point = [b[0] - 9, top - ear];
  const earC1: Point = [a[0] + span * 0.3, afterStart[1][1] - ear * 0.1];
  const earC2: Point = [a[0] + span * 0.66, top - ear * 0.62];
  // The lower lip of the cut sags below the top by `bloom`.
  const lipControl = (top + bloom - (a[1] + b[1]) / 8) / 0.75;
  const lipC1: Point = [a[0] + span * 0.3, lipControl];
  const lipC2: Point = [a[0] + span * 0.72, lipControl];
  // The ear itself: a blade of ink along its edge, thicker the higher the ear stands.
  const blade = 1 + ear * 0.2;
  const heel: Point = [peak[0] + (b[0] - peak[0]) * 0.5, peak[1] + (b[1] - peak[1]) * 0.5];
  const bladeD = `M${pt(a)}C${pt(earC1)} ${pt(earC2)} ${pt(peak)}L${pt(heel)}C${pt([earC2[0] + 6, earC2[1] + blade * 1.9])} ${pt([earC1[0], earC1[1] + blade])} ${pt(a)}Z`;

  const outline = new Outline().moveTo(start).curveTo(cornerLeft[1], cornerLeft[2], cornerLeft[3]);
  outline.curveTo(beforeCut[1], beforeCut[2], a);
  if (ear > 0) {
    outline.curveTo(earC1, earC2, peak).lineTo(b);
  } else {
    outline.curveTo(afterStart[1], afterStart[2], afterStart[3]);
    outline.curveTo(underEarRight[1], underEarRight[2], b);
  }
  outline.curveTo(afterCut[1], afterCut[2], afterCut[3]);
  outline.curveTo(cornerRight[1], cornerRight[2], cornerRight[3]);

  // The opened cut: from A along the upper edge (ear or crust) to B, back along the lip.
  const upper =
    ear > 0
      ? `C${pt(earC1)} ${pt(earC2)} ${pt(peak)}L${pt(b)}`
      : `C${pt(afterStart[1])} ${pt(afterStart[2])} ${pt(afterStart[3])}C${pt(underEarRight[1])} ${pt(underEarRight[2])} ${pt(b)}`;
  const lipBack = `C${pt(lipC2)} ${pt(lipC1)} ${pt(a)}`;
  const opening = `M${pt(a)}${upper}${lipBack}Z`;
  const lip = `M${pt(a)}C${pt(lipC1)} ${pt(lipC2)} ${pt(b)}`;
  const openingOutline = new Outline().moveTo(a);
  if (ear > 0) openingOutline.curveTo(earC1, earC2, peak).lineTo(b);
  else {
    openingOutline.curveTo(afterStart[1], afterStart[2], afterStart[3]);
    openingOutline.curveTo(underEarRight[1], underEarRight[2], b);
  }
  openingOutline.curveTo(lipC2, lipC1, a);

  // Flour of the basket: below its edge the flank is white, with one more ring.
  const ring = (y: number) =>
    `M8 ${round(y)}C50 ${round(y + 4)} 110 ${round(y + 4)} 152 ${round(y)}`;
  const flourEdge = ring(GROUND - 0.33 * h);
  const flour = `${flourEdge}V${GROUND + 6}H8Z`;
  const rings = [flourEdge, ring(GROUND - 0.17 * h)];

  return {
    outline,
    opening,
    openingPolygon: openingOutline.polygon,
    lip,
    blade: ear > 0 ? bladeD : undefined,
    flour,
    rings,
    top,
  };
}

/** Seeds on the crust: small grains, some dark, some light, a few on the very top. */
function seedParts(polygon: Point[], blocked: Point[], top: number, height: number): BreadPart[] {
  const places = scatter(polygon, {
    seed: 41,
    count: 34,
    radius: [2.3, 3.1],
    margin: -1.2,
    gap: 1.4,
    x: [14, 146],
    y: [top - 2, top + height * 0.62],
    allow: (point) => !inside(blocked, point),
  });
  const random = seeded(7);
  return places.map(({ x, y, r }, index) => {
    const dark = index % 3 === 0;
    const grain = ellipse(x, y, r, r * (dark ? 0.42 : 0.5), random() * 180);
    return part(grain, 'thin', dark ? 'ink' : 'paper');
  });
}

function loafParts(kind: LoafKind): BreadDrawingData {
  const spec = LOAVES[kind];
  const loaf = loafElevation(kind);
  const parts: BreadPart[] = [part(loaf.outline.d, 'none', spec.raster)];
  if (spec.rings) {
    parts.push(part(loaf.flour, 'none', 'paper', 'shape'));
    for (const ring of loaf.rings) parts.push(part(ring, 'thin', 'none', 'shape'));
  }
  parts.push(part(loaf.opening, 'none', 'paper'), part(loaf.lip, 'thin'));
  if (loaf.blade) parts.push(part(loaf.blade, 'none', 'ink'));
  if (spec.seeds) {
    parts.push(...seedParts(loaf.outline.polygon, loaf.openingPolygon, loaf.top, spec.height));
  }
  parts.push(part(loaf.outline.d, 'edge'));
  return { silhouette: loaf.outline.d, parts };
}

/* ------------------------------------------------------------------ */
/* Toast, focaccia, ciabatta, baguette in elevation                    */
/* ------------------------------------------------------------------ */

/** The tin loaf from its long side: straight sides, three domes; `width` is its length. */
function toastFace(left: number, width: number, base: number, shoulder: number, rise: number) {
  const dome = width / 3;
  const outline = new Outline().moveTo([left + 3, base]);
  outline.curveTo([left + 1, base], [left, base - 1], [left, base - 3]);
  outline.lineTo([left, shoulder + 2]);
  for (let index = 0; index < 3; index += 1) {
    const from = left + dome * index;
    const to = from + dome;
    outline.curveTo(
      [from + 1, shoulder - rise * 1.3],
      [to - 1, shoulder - rise * 1.3],
      [to, shoulder + 2],
    );
  }
  outline.lineTo([left + width, base - 3]);
  outline.curveTo([left + width, base - 1], [left + width - 1, base], [left + width - 3, base]);
  const seams = [1, 2].map((index) => {
    const x = left + dome * index;
    return `M${round(x)} ${round(shoulder + 2)}C${round(x - 1)} ${round(shoulder + 16)} ${round(x + 1)} ${round(base - 14)} ${round(x)} ${base}`;
  });
  return { outline, seams, dome };
}

function toastParts(): BreadDrawingData {
  const toast = toastFace(22, 116, GROUND, GROUND - 46, 15);
  return {
    silhouette: toast.outline.d,
    parts: [
      part(toast.outline.d, 'none', 'soft'),
      ...toast.seams.map((seam) => part(seam, 'thin')),
      part(toast.outline.d, 'edge'),
    ],
  };
}

/** Focaccia as in version 01: a flat slab, the top dimpled by the fingers. */
const FOCACCIA =
  'M14 118V104C14 99 18 97 24 96C36 93 42 98 52 96C62 93 68 98 80 96C92 93 98 98 108 96C118 93 124 97 136 96C142 97 146 99 146 104V118Z';

function focacciaOutline() {
  const outline = new Outline().moveTo([14, 118]).lineTo([14, 104]);
  outline.curveTo([14, 99], [18, 97], [24, 96]).curveTo([36, 93], [42, 98], [52, 96]);
  outline.curveTo([62, 93], [68, 98], [80, 96]).curveTo([92, 93], [98, 98], [108, 96]);
  outline.curveTo([118, 93], [124, 97], [136, 96]).curveTo([142, 97], [146, 99], [146, 104]);
  outline.lineTo([146, 118]);
  return outline;
}

function focacciaParts(): BreadDrawingData {
  return {
    silhouette: FOCACCIA,
    parts: [part(FOCACCIA, 'none', 'dough'), part(FOCACCIA, 'edge')],
  };
}

/**
 * Ciabatta: low and wide, the skin taut like a filled cushion (the sides
 * bulge out over the base and tuck under), dusted with flour.
 */
function ciabattaOutline() {
  const g = GROUND;
  const outline = new Outline().moveTo([30, g]);
  outline.curveTo([16, g], [8, g - 6], [8, g - 17]);
  outline.curveTo([8, g - 30], [24, g - 38], [48, g - 40]);
  outline.curveTo([70, g - 41.5], [96, g - 41.5], [116, g - 40]);
  outline.curveTo([138, g - 38], [152, g - 30], [152, g - 17]);
  outline.curveTo([152, g - 6], [144, g], [130, g]);
  return outline;
}

/** Flour on the ciabatta: the top is white down to this edge, the flank shows the dough. */
const CIABATTA_FLOUR_EDGE = `M6 ${GROUND - 20}C40 ${GROUND - 31} 120 ${GROUND - 31} 154 ${GROUND - 20}`;

function ciabattaParts(): BreadDrawingData {
  const outline = ciabattaOutline();
  return {
    silhouette: outline.d,
    parts: [
      part(outline.d, 'none', 'airy'),
      part(`${CIABATTA_FLOUR_EDGE}V0H6Z`, 'none', 'paper', 'shape'),
      part(CIABATTA_FLOUR_EDGE, 'thin', 'none', 'shape'),
      part(outline.d, 'edge'),
    ],
  };
}

const BAGUETTE = 'M8 118C2 118 2 109 8 105C40 97 120 97 152 105C158 109 158 118 152 118Z';
const BAGUETTE_CUTS = 'M30 107L46 101M58 106L74 100M86 106L102 100M114 107L130 102';

function baguetteOutline() {
  const outline = new Outline().moveTo([8, 118]);
  outline.curveTo([2, 118], [2, 109], [8, 105]).curveTo([40, 97], [120, 97], [152, 105]);
  outline.curveTo([158, 109], [158, 118], [152, 118]);
  return outline;
}

function baguetteParts(): BreadDrawingData {
  return {
    silhouette: BAGUETTE,
    parts: [part(BAGUETTE, 'none', 'dough'), part(BAGUETTE_CUTS, 'thin'), part(BAGUETTE, 'edge')],
  };
}

function elevation(kind: BreadKind): BreadDrawingData {
  switch (kind) {
    case 'toast':
      return toastParts();
    case 'focaccia':
      return focacciaParts();
    case 'ciabatta':
      return ciabattaParts();
    case 'baguette':
      return baguetteParts();
    default:
      return loafParts(kind);
  }
}

/* ------------------------------------------------------------------ */
/* Set b: half elevation, half section                                 */
/* ------------------------------------------------------------------ */

interface CrumbSpec {
  outline: Outline;
  pores: { count: number; radius: [number, number]; gap: number; bias: number };
  crust: number;
  /** Pores wider than high (a flat bread spreads). */
  squash: number;
  seed: number;
  seeds?: boolean;
  /** Bran in the crumb: short ink flecks. */
  flecks?: boolean;
}

function crumbSpec(kind: BreadKind): CrumbSpec {
  switch (kind) {
    case 'toast':
      return {
        outline: toastFace(22, 116, GROUND, GROUND - 46, 15).outline,
        pores: { count: 170, radius: [0.5, 1], gap: 1.7, bias: 1 },
        crust: 1.6,
        squash: 1,
        seed: 5,
      };
    case 'focaccia':
      return {
        outline: focacciaOutline(),
        pores: { count: 22, radius: [1.2, 4], gap: 1.2, bias: 1.2 },
        crust: 1.6,
        squash: 0.8,
        seed: 6,
      };
    case 'ciabatta':
      return {
        outline: ciabattaOutline(),
        pores: { count: 16, radius: [1.6, 8.5], gap: 1.1, bias: 1 },
        crust: 1.6,
        squash: 0.82,
        seed: 12,
      };
    case 'baguette':
      return {
        outline: baguetteOutline(),
        pores: { count: 16, radius: [1, 3], gap: 1.2, bias: 1.2 },
        crust: 1.8,
        squash: 0.8,
        seed: 8,
      };
    default: {
      const spec = LOAVES[kind];
      return {
        outline: loafElevation(kind).outline,
        pores: spec.pores,
        crust: spec.crust,
        squash: 0.9,
        seed: { weizen: 1, vollkorn: 2, roggen: 3, saaten: 4 }[kind],
        seeds: spec.seeds,
        flecks: kind === 'vollkorn',
      };
    }
  }
}

function halfSection(kind: BreadKind): BreadDrawingData {
  const view = elevation(kind);
  const crumb = crumbSpec(kind);
  const polygon = crumb.outline.polygon;
  const ys = polygon.map(([, y]) => y);
  const top = Math.min(...ys);
  const box = { x: [CENTRE + 1.2, 152] as [number, number], y: [top, GROUND] as [number, number] };

  // Left of the centre line the view, cut off at the line.
  const parts: BreadPart[] = view.parts.map((viewPart) => ({
    ...viewPart,
    clip: viewPart.clip === 'shape' ? 'left-shape' : 'left',
  }));

  // Right of it the section: paper, the crumb, the crust as a solid band.
  parts.push(part(view.silhouette, 'none', 'paper', 'right'));
  const grains = crumb.seeds
    ? scatter(polygon, {
        seed: 90 + crumb.seed,
        count: 16,
        radius: [1.5, 1.9],
        margin: crumb.crust + 0.6,
        gap: 3,
        ...box,
      })
    : [];
  const pores = scatter(polygon, {
    seed: 20 + crumb.seed,
    count: crumb.pores.count,
    radius: crumb.pores.radius,
    margin: crumb.crust + 0.8,
    gap: crumb.pores.gap,
    bias: crumb.pores.bias,
    taken: grains,
    ...box,
  });
  const random = seeded(60 + crumb.seed);
  const poreD = pores
    .map(({ x, y, r }) => ellipse(x, y, r, r * crumb.squash, (random() - 0.5) * 50))
    .join('');
  parts.push(part(poreD, 'thin', 'none', 'right-shape'));
  if (grains.length > 0) {
    const grainD = grains.map(({ x, y, r }) => ellipse(x, y, r, r * 0.45, random() * 180)).join('');
    parts.push(part(grainD, 'none', 'ink', 'right-shape'));
  }
  if (crumb.flecks) {
    const flecks = scatter(polygon, {
      seed: 77,
      count: 26,
      radius: [0.9, 1.3],
      margin: crumb.crust + 0.4,
      gap: 0.4,
      taken: pores,
      ...box,
    });
    const fleckD = flecks.map(({ x, y, r }) => ellipse(x, y, r, r * 0.34, random() * 180)).join('');
    parts.push(part(fleckD, 'none', 'ink', 'right-shape'));
  }
  parts.push(part(view.silhouette, crumb.crust * 2, 'none', 'right-shape'));
  // The centre line (Strichpunktlinie) where view and section meet.
  parts.push(part(`M${CENTRE} ${round(top - 9)}V${GROUND + 5}`, 'axis'));
  return { silhouette: view.silhouette, parts };
}

/* ------------------------------------------------------------------ */
/* Set c: seen slightly from above                                     */
/* ------------------------------------------------------------------ */

function loafOblique(kind: LoafKind): BreadDrawingData {
  const spec = LOAVES[kind];
  // From above the loaf shows its back as well: a little more height than in the elevation.
  const h = spec.height * 0.92 + 14;
  const g = GROUND;
  const top = g - h;
  const outline = new Outline().moveTo([80, g]);
  outline.curveTo([44, g], [10, g - 8], [10, g - 0.42 * h]);
  outline.curveTo([10, g - 0.84 * h], [42, top], [80, top]);
  outline.curveTo([118, top], [150, g - 0.84 * h], [150, g - 0.42 * h]);
  outline.curveTo([150, g - 8], [116, g], [80, g]);

  const parts: BreadPart[] = [part(outline.d, 'none', spec.raster)];

  if (spec.rings) {
    // Where the flour of the basket ends: below it the flank is white, with its rings.
    const edge = (drop: number, sag: number) =>
      `M8 ${round(g - drop * h)}C40 ${round(g - sag * h)} 120 ${round(g - sag * h)} 152 ${round(g - drop * h)}`;
    const flourEdge = edge(0.5, 0.22);
    parts.push(part(`${flourEdge}V${g + 6}H8Z`, 'none', 'paper', 'shape'));
    parts.push(part(flourEdge, 'thin', 'none', 'shape'));
    parts.push(part(edge(0.34, 0.07), 'thin', 'none', 'shape'));
  }

  // The cut across the top: its lower lip, and above it the ear as a blade of ink.
  const y = top + 0.3 * h;
  const lift = spec.ear * 1.4;
  const sag = 3 + spec.bloom * 0.55;
  const from: Point = [27, y + 4];
  const to: Point = [135, y - 3];
  const lip = `C58 ${round(y + sag + 2)} 104 ${round(y + sag)} ${pt(to)}`;
  const crest: [Point, Point] = [
    [54, y - 5 - lift * 0.7],
    [106, y - 9 - lift],
  ];
  const openingOutline = new Outline().moveTo(from).curveTo(crest[0], crest[1], to);
  openingOutline.curveTo([104, y + sag], [58, y + sag + 2], from);
  parts.push(part(openingOutline.d, 'none', 'paper'));
  parts.push(part(`M${pt(from)}${lip}`, 'thin'));
  const crestD = `M${pt(from)}C${pt(crest[0])} ${pt(crest[1])} ${pt(to)}`;
  if (spec.ear > 0) {
    const blade = 1.2 + spec.ear * 0.42;
    const under = `C${round(crest[1][0])} ${round(crest[1][1] + blade * 1.6)} ${round(crest[0][0])} ${round(crest[0][1] + blade * 1.6)} ${pt(from)}`;
    parts.push(part(`${crestD}${under}Z`, 'thin', 'ink'));
  } else {
    // Rye tears open without an ear; its floured crust cracks.
    parts.push(part(crestD, 'thin'));
    parts.push(
      part(
        `M40 ${round(g - 0.3 * h)}l5 -6l6 2M70 ${round(g - 0.2 * h)}l4 -7M96 ${round(g - 0.19 * h)}l6 -5l5 3M122 ${round(g - 0.3 * h)}l3 -7M56 ${round(g - 0.1 * h)}l5 -4M108 ${round(g - 0.08 * h)}l4 -5`,
        'thin',
        'none',
        'shape',
      ),
    );
  }

  if (spec.seeds) {
    const places = scatter(outline.polygon, {
      seed: 23,
      count: 70,
      radius: [2.1, 2.9],
      margin: 0.4,
      gap: 1.6,
      x: [12, 148],
      y: [top, g - 0.14 * h],
      allow: (point) => !inside(openingOutline.polygon, point),
    });
    const random = seeded(9);
    for (const [index, place] of places.entries()) {
      const dark = index % 3 === 0;
      const grain = ellipse(
        place.x,
        place.y,
        place.r,
        place.r * (dark ? 0.42 : 0.5),
        random() * 180,
      );
      parts.push(part(grain, 'thin', dark ? 'ink' : 'paper'));
    }
  }

  parts.push(part(outline.d, 'edge'));
  return { silhouette: outline.d, parts };
}

function toastOblique(): BreadDrawingData {
  const depth: Point = [16, -10];
  const base = GROUND;
  const shoulder = GROUND - 40;
  const front = toastFace(14, 112, base, shoulder, 14);
  const back = toastFace(14 + depth[0], 112, base + depth[1], shoulder + depth[1], 14);
  const right = 14 + 112;
  const side = `M${right} ${base - 3}L${right + depth[0]} ${base - 3 + depth[1]}V${shoulder + 2 + depth[1]}L${right} ${shoulder + 2}Z`;
  const silhouette = new Outline().moveTo([17, base]);
  silhouette.curveTo([15, base], [14, base - 1], [14, base - 3]).lineTo([14, shoulder + 2]);
  // Over the back domes, then down the far side.
  silhouette.curveTo([15, shoulder - 18], [24, shoulder - 28], [30, shoulder - 8]);
  for (let index = 0; index < 3; index += 1) {
    const from = 30 + front.dome * index;
    const to = from + front.dome;
    silhouette.curveTo([from + 1, shoulder - 28.2], [to - 1, shoulder - 28.2], [to, shoulder - 8]);
  }
  silhouette.lineTo([right + depth[0], base - 3 + depth[1]]).lineTo([right - 2, base]);
  return {
    silhouette: silhouette.d,
    parts: [
      part(back.outline.d, 'thin', 'paper'),
      part(side, 'thin', 'paper'),
      part(front.outline.d, 'none', 'soft'),
      ...front.seams.map((seam) => part(seam, 'thin')),
      part(front.outline.d, 'edge'),
    ],
  };
}

function focacciaOblique(): BreadDrawingData {
  const g = GROUND;
  const topFace = `M19 ${g - 14}H141Q147 ${g - 14} 145 ${g - 19}L134 ${g - 42}Q132 ${g - 46} 127 ${g - 46}H33Q28 ${g - 46} 26 ${g - 42}L15 ${g - 19}Q13 ${g - 14} 19 ${g - 14}Z`;
  const outline = new Outline().moveTo([18, g]);
  outline.curveTo([15, g], [13.6, g - 1.5], [13.6, g - 4]).lineTo([13.6, g - 16]);
  outline.lineTo([26, g - 42]).curveTo([28, g - 46], [30, g - 46], [33, g - 46]);
  outline.lineTo([127, g - 46]).curveTo([130, g - 46], [132, g - 46], [134, g - 42]);
  outline.lineTo([146.4, g - 16]).lineTo([146.4, g - 4]);
  outline.curveTo([146.4, g - 1.5], [145, g], [142, g]);
  const dimples = [
    ...[36, 58, 80, 102, 124].map((x) => ellipse(x, g - 22.5, 4.4, 2, 0)),
    ...[47, 69, 91, 113].map((x) => ellipse(x, g - 30.5, 3.9, 1.7, 0)),
    ...[42, 61, 80, 99, 118].map((x) => ellipse(x, g - 38, 3.4, 1.4, 0)),
  ].join('');
  return {
    silhouette: outline.d,
    parts: [
      part(outline.d, 'none', 'dough'),
      part(topFace, 'thin', 'paper'),
      part(dimples, 'thin', 'dough'),
      part(outline.d, 'edge'),
    ],
  };
}

function ciabattaOblique(): BreadDrawingData {
  const g = GROUND;
  const outline = new Outline().moveTo([80, g]);
  outline.curveTo([40, g], [11, g - 3], [8, g - 16]);
  outline.curveTo([5, g - 31], [22, g - 43], [46, g - 45]);
  outline.curveTo([70, g - 47], [100, g - 47], [118, g - 46]);
  outline.curveTo([141, g - 44], [155, g - 33], [152, g - 17]);
  outline.curveTo([149, g - 4], [120, g], [80, g]);
  const flank = `M6 ${g - 19}C40 ${g - 8} 120 ${g - 8} 154 ${g - 20}`;
  // Traces of the floured cloth: a few short strokes, slanted across the top.
  const flour = [
    [40, 22, 9],
    [62, 30, 11],
    [84, 24, 8],
    [104, 31, 10],
    [124, 25, 7],
  ]
    .map(([x, up, length]) => `M${x} ${g - up}l${round(length * 0.38)} ${-length}`)
    .join('');
  return {
    silhouette: outline.d,
    parts: [
      part(outline.d, 'none', 'paper'),
      part(flour, 'thin', 'none', 'shape'),
      part(`${flank}V${g + 6}H6Z`, 'none', 'paper', 'shape'),
      part(`${flank}V${g + 6}H6Z`, 'none', 'airy', 'shape'),
      part(flank, 'thin', 'none', 'shape'),
      part(outline.d, 'edge'),
    ],
  };
}

function oblique(kind: BreadKind): BreadDrawingData {
  switch (kind) {
    case 'toast':
      return toastOblique();
    case 'focaccia':
      return focacciaOblique();
    case 'ciabatta':
      return ciabattaOblique();
    case 'baguette':
      return baguetteParts();
    default:
      return loafOblique(kind);
  }
}

/** The drawing of one bread in one set. */
export function breadDrawing(set: BreadSet, kind: BreadKind): BreadDrawingData {
  if (set === 'b') return halfSection(kind);
  if (set === 'c') return oblique(kind);
  return elevation(kind);
}
