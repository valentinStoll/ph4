/**
 * Geometry of the head drawing of the flour page, variant 3 "Sieb"
 * (src/components/flour-page/SieveDiagram.astro; Valentin, 2026-12-21:
 * "Variante 3 (Sieb) so nehmen."; mockup docs/mehl-varianten.md).
 *
 * The way from the grain to the bag: the wheat kernel in section with its
 * three parts as the baker sees them (mehlkörper, schale, keimling), then
 * "gemahlen", then three columns: "fein gesiebt" (bran and germ stay on the
 * mesh, only flour falls through), "grob gesiebt" (a part of the bran falls
 * through too), "ungesiebt" (everything falls into the bag). Under each
 * column the bag of the finder on a shelf line, the flour's name under it.
 * Facts (Valentin, 2026-12-21, point 4): "Typenmehle ohne Keimling, 1050 mit
 * mehr Schale, nur Vollkorn mit allem."
 *
 * The kernel: a wheat kernel cut lengthwise through its crease, germ at the
 * base, brush on top. Proportions after the kernel diagram "Wheat-kernel
 * nutrition" of Wikimedia Commons (length about twice the width, the germ in
 * the lower quarter on the back, a thin shell, a brush on top).
 *   wall       the cut bran: thin material, the 2px line of the family
 *   endosperm  its outline (1px) and the flour in it as dots
 *   embryo     the germ
 *   brush      the hairs at the top
 * Bran pieces are short arcs in the bran's 2px line; flour is dots.
 *
 * Three layouts of the same content (Valentin: "Schmalere Fassung. Unter den
 * Text rücken am Desktop fände ich blöd."; 2026-12-22: "Mittlere Größe ab
 * etwa 1200 px: ja, von mir aus."):
 *   wide    the mockup: the kernel left with its words, the rail to the
 *           right over the three columns (553px);
 *   medium  the same arrangement, smaller: a smaller grain, tighter columns,
 *           the column words on two lines (454px);
 *   narrow  the kernel over the columns, its words at its right, the meal
 *           falls into a rail over the columns; tighter columns, smaller
 *           grain, the column words on two lines (276px).
 *
 * Everything is computed at build time and seeded, so the drawing never
 * changes between builds.
 */
import type { PantryFlourId } from './flourMixes';
import { pointInPolygon, seededRandom } from './flourBagGeometry';

type Point = [number, number];
/** A start point and cubic segments (two controls and the end, each). */
type Curve = { start: Point; segments: [Point, Point, Point][]; closed?: boolean };

const round = (value: number) => Math.round(value * 100) / 100;

/* ------------------------------------------------------------------ */
/* The kernel, in its own units (wall box x 17–88, y 1–181)            */
/* ------------------------------------------------------------------ */

const WALL: Curve = {
  start: [46, 1],
  segments: [
    [
      [70, 4],
      [88, 46],
      [88, 92],
    ],
    [
      [88, 132],
      [80, 162],
      [62, 176],
    ],
    [
      [56, 180.5],
      [49, 181],
      [43, 177],
    ],
    [
      [25, 156],
      [17, 124],
      [17, 90],
    ],
    [
      [17, 58],
      [26, 26],
      [46, 1],
    ],
  ],
  closed: true,
};

const ENDOSPERM: Curve = {
  start: [46, 9],
  segments: [
    [
      [65, 13],
      [84, 50],
      [84, 92],
    ],
    [
      [84, 103],
      [83.3, 113],
      [82, 122],
    ],
    [
      [69, 125],
      [55, 146],
      [49, 168],
    ],
    [
      [33, 150],
      [21, 122],
      [21, 90],
    ],
    [
      [21, 62],
      [30, 32],
      [46, 9],
    ],
  ],
  closed: true,
};

const EMBRYO: Curve = {
  start: [78, 134],
  segments: [
    [
      [72, 140],
      [62, 154],
      [57, 166],
    ],
    [
      [59, 169],
      [61.5, 169],
      [63, 167],
    ],
    [
      [70, 158],
      [76.5, 147],
      [78, 134],
    ],
  ],
  closed: true,
};

/** The hairs of the brush: foot and tip, set by hand, no two alike. */
const BRUSH: [Point, Point][] = [
  [
    [40.5, 6],
    [33, -5],
  ],
  [
    [43, 3],
    [38.5, -11],
  ],
  [
    [45, 1.5],
    [43.5, -15],
  ],
  [
    [46.5, 1],
    [47.5, -12],
  ],
  [
    [48.5, 1.5],
    [52, -14],
  ],
  [
    [51, 2.5],
    [57.5, -8],
  ],
];

/** The wall's box in kernel units. */
const BOX = { left: 17, top: 1, width: 71, height: 180 };
/** Where the word "keimling" points: in the germ, in kernel units. */
const GERM_POINT: Point = [69.2, 156];

const toPath = ({ start, segments, closed }: Curve) =>
  `M${round(start[0])} ${round(start[1])}` +
  segments
    .map((segment) => `C${segment.map(([x, y]) => `${round(x)} ${round(y)}`).join(' ')}`)
    .join('') +
  (closed ? 'Z' : '');

/** The curve as a polygon. */
function toPolygon({ start, segments }: Curve, stepsPerSegment = 24): Point[] {
  const points: Point[] = [];
  let from = start;
  for (const [controlA, controlB, to] of segments) {
    for (let step = 0; step < stepsPerSegment; step += 1) {
      const t = step / stepsPerSegment;
      const u = 1 - t;
      points.push([
        u ** 3 * from[0] +
          3 * u * u * t * controlA[0] +
          3 * u * t * t * controlB[0] +
          t ** 3 * to[0],
        u ** 3 * from[1] +
          3 * u * u * t * controlA[1] +
          3 * u * t * t * controlB[1] +
          t ** 3 * to[1],
      ]);
    }
    from = to;
  }
  return points;
}

/** Where a horizontal line at `y` crosses the polygon: its leftmost or rightmost point. */
function crossingAt(polygon: Point[], y: number, side: 'left' | 'right') {
  const xs: number[] = [];
  for (let index = 0; index < polygon.length; index += 1) {
    const [ax, ay] = polygon[index];
    const [bx, by] = polygon[(index + 1) % polygon.length];
    if (ay > y !== by > y) xs.push(ax + ((bx - ax) * (y - ay)) / (by - ay));
  }
  return side === 'left' ? Math.min(...xs) : Math.max(...xs);
}

/* ------------------------------------------------------------------ */
/* The diagram                                                         */
/* ------------------------------------------------------------------ */

export type SieveLayout = 'wide' | 'medium' | 'narrow';
export type SieveStep = 'fine' | 'coarse' | 'none';

/** The three columns: the step, its words (one line wide, two narrow), the bag under it. */
export const SIEVE_COLUMNS: { step: SieveStep; words: string[]; flour: PantryFlourId }[] = [
  { step: 'fine', words: ['fein', 'gesiebt'], flour: 'hell' },
  { step: 'coarse', words: ['grob', 'gesiebt'], flour: '1050' },
  { step: 'none', words: ['ungesiebt'], flour: 'weizenvollkorn' },
];

interface LayoutSpec {
  /** Kernel units to px. */
  kernelScale: number;
  /** Top left of the wall's box. */
  kernel: Point;
  /** Left edge of the first column and the distance between columns. */
  columnsLeft: number;
  pitch: number;
  /** The rail that brings the meal to the three columns. */
  rail: number;
  /** Half the width of a sieve. */
  sieveHalf: number;
  sieveTop: number;
  sieveDepth: number;
  /** From the mesh to the top of the bag. */
  fall: number;
  bagWidth: number;
  /** The column words on one line ("fein gesiebt") or two ("fein" / "gesiebt"). */
  wordLines: 1 | 2;
  /** The germ's word below right of the kernel: how far its bent leader reaches out. */
  germReach: number;
  width: number;
}

const LAYOUTS: Record<SieveLayout, LayoutSpec> = {
  wide: {
    kernelScale: 0.936,
    kernel: [82, 30],
    columnsLeft: 240.5,
    pitch: 104,
    rail: 64,
    sieveHalf: 26,
    sieveTop: 88,
    sieveDepth: 20,
    fall: 58,
    bagWidth: 60,
    wordLines: 1,
    germReach: 26,
    width: 553,
  },
  medium: {
    kernelScale: 0.78,
    kernel: [86, 30],
    columnsLeft: 204,
    pitch: 80,
    rail: 60,
    sieveHalf: 23,
    sieveTop: 82,
    sieveDepth: 18,
    fall: 50,
    bagWidth: 52,
    wordLines: 2,
    germReach: 14,
    width: 454,
  },
  narrow: {
    kernelScale: 0.56,
    kernel: [75, 16],
    columnsLeft: 6,
    pitch: 88,
    rail: 166,
    sieveHalf: 22,
    sieveTop: 186,
    sieveDepth: 16,
    fall: 44,
    bagWidth: 44,
    wordLines: 2,
    germReach: 0,
    width: 276,
  },
};

export interface SieveDiagram {
  layout: SieveLayout;
  width: number;
  height: number;
  kernel: { wall: string; endosperm: string; embryo: string; brush: string; flour: string };
  /** Leader lines (1px), the dot at the end of the leader into the endosperm. */
  leaders: string;
  dot: { cx: number; cy: number };
  /** Words: the parts of the kernel, the step "gemahlen", the column words, the flour names. */
  parts: { part: 'endosperm' | 'bran' | 'germ'; x: number; y: number; anchor: 'start' | 'end' }[];
  milled: { x: number; y: number; anchor: 'start' | 'end' };
  /** The rail and the arrows down to the sieves. */
  rail: string;
  arrowLines: string;
  arrowHeads: string;
  columns: {
    step: SieveStep;
    flour: PantryFlourId;
    words: { text: string; x: number; y: number }[];
    /** Sieve walls and mesh (2px); the mesh dashed fine or coarse. */
    walls: string;
    mesh: string;
    meshDash: string;
    /** Bran pieces (2px arcs) and the germ (a small paper shape), on the mesh or falling. */
    bran: string;
    germs: string;
    /** Flour falling: dots. */
    falling: string;
    bag: { x: number; y: number; width: number };
    names: { x: number; y: number };
  }[];
  shelf: string;
}

/** A piece of bran: a short arc. */
const branPiece = (x: number, y: number, turn: number, size = 7) => {
  const angle = (turn * Math.PI) / 180;
  const at = (u: number, v: number): Point => [
    x + u * Math.cos(angle) - v * Math.sin(angle),
    y + u * Math.sin(angle) + v * Math.cos(angle),
  ];
  const [sx, sy] = at(-size / 2, 0);
  const [cx, cy] = at(0, -size / 2.4);
  const [ex, ey] = at(size / 2, 0);
  return `M${round(sx)} ${round(sy)}Q${round(cx)} ${round(cy)} ${round(ex)} ${round(ey)}`;
};

/** The germ, loose: a small seed shape. */
const loseGerm = (x: number, y: number, turn: number) => {
  const angle = (turn * Math.PI) / 180;
  const at = (u: number, v: number) =>
    `${round(x + u * Math.cos(angle) - v * Math.sin(angle))} ${round(y + u * Math.sin(angle) + v * Math.cos(angle))}`;
  return `M${at(-5, 0)}C${at(-3, -3)} ${at(3, -3)} ${at(5, 0)}C${at(3, 2.4)} ${at(-3, 2.4)} ${at(-5, 0)}Z`;
};

export function sieveDiagram(layout: SieveLayout): SieveDiagram {
  const spec = LAYOUTS[layout];
  const scale = spec.kernelScale;
  const [kernelX, kernelY] = spec.kernel;
  const place = ([x, y]: Point): Point => [
    kernelX + (x - BOX.left) * scale,
    kernelY + (y - BOX.top) * scale,
  ];
  const placed = (curve: Curve): Curve => ({
    start: place(curve.start),
    segments: curve.segments.map((segment) => segment.map(place) as [Point, Point, Point]),
    closed: curve.closed,
  });
  const kernelWidth = BOX.width * scale;
  const kernelHeight = BOX.height * scale;
  const wall = placed(WALL);
  const wallPolygon = toPolygon(wall);
  const endosperm = placed(ENDOSPERM);
  const endospermPolygon = toPolygon(endosperm);

  // Flour in the endosperm: dots 4.6px apart, kept 2.2px off its outline.
  const random = seededRandom(3);
  const gap = 4.6;
  const inset = 2.2;
  const xs = endospermPolygon.map(([x]) => x);
  const ys = endospermPolygon.map(([, y]) => y);
  const flourDots: string[] = [];
  for (let row = 0, y = Math.min(...ys); y < Math.max(...ys); y += gap, row += 1) {
    for (let x = Math.min(...xs) + (row % 2) * (gap / 2); x < Math.max(...xs); x += gap) {
      const point: Point = [x + (random() - 0.5) * gap * 0.9, y + (random() - 0.5) * gap * 0.9];
      const clear = [
        [0, 0],
        [inset, 0],
        [-inset, 0],
        [0, inset],
        [0, -inset],
      ].every(([dx, dy]) => pointInPolygon([point[0] + dx, point[1] + dy], endospermPolygon));
      if (clear) flourDots.push(`M${round(point[0])} ${round(point[1])}h0`);
    }
  }

  const brush = BRUSH.map(([foot, tip]) => {
    const [fx, fy] = place(foot);
    const [tx, ty] = place(tip);
    return `M${round(fx)} ${round(fy)}L${round(tx)} ${round(ty)}`;
  }).join('');

  // The words of the kernel: wide and medium at its left, narrow at its right.
  const beside = layout !== 'narrow';
  const side = beside ? 'left' : 'right';
  const kernelLeft = kernelX - 4;
  const kernelRight = kernelX + kernelWidth;
  // Beside the kernel the words stand 7px off it, so the longest one
  // ("mehlkörper", 70px) stays inside the drawing (full review).
  const wordsAt = beside ? kernelLeft - 7 : kernelRight + 24;
  const leaderEnd = beside ? kernelLeft - 3 : kernelRight + 20;
  const lineY = (share: number) => Math.round(kernelY + kernelHeight * share) + 0.5;
  let leaders = '';
  const parts: SieveDiagram['parts'] = [];
  const anchor = beside ? 'end' : 'start';

  const branY = lineY(0.26);
  leaders += `M${leaderEnd} ${branY}H${round(crossingAt(wallPolygon, branY, side))}`;
  parts.push({ part: 'bran', x: wordsAt, y: branY + 3.5, anchor });

  const endospermY = lineY(0.5);
  const reach = 26 * (scale / 0.936);
  const dotX = round(
    crossingAt(wallPolygon, endospermY, side) + (side === 'left' ? reach : -reach),
  );
  leaders += `M${leaderEnd} ${endospermY}H${dotX}`;
  parts.push({ part: 'endosperm', x: wordsAt, y: endospermY + 3.5, anchor });

  const [germX, germY] = place(GERM_POINT);
  if (beside) {
    // The germ's word below right of the kernel, its leader bent once.
    const gx = round(germX);
    const gy = lineY(0.86);
    const out = spec.germReach;
    leaders += `M${gx} ${round(gy - 6)}L${round(gx + out)} ${gy + 14}H${round(gx + out + 8)}`;
    parts.push({ part: 'germ', x: round(gx + out + 12), y: gy + 17.5, anchor: 'start' });
  } else {
    // The germ's word at the right as the other two, its leader straight out.
    const gy = lineY(0.86);
    leaders += `M${round(germX)} ${round(germY)}L${round(germX + 6)} ${gy}H${leaderEnd}`;
    parts.push({ part: 'germ', x: wordsAt, y: gy + 3.5, anchor });
  }

  // The rail: wide and medium from the kernel's back to the right over the
  // columns; narrow from the kernel's base down into a rail over the columns.
  const centre = (index: number) =>
    Math.round(spec.columnsLeft + spec.pitch * index + spec.pitch / 2) + 0.5;
  const railY = spec.rail + 0.5;
  let rail: string;
  let milled: SieveDiagram['milled'];
  if (beside) {
    const from = round(crossingAt(wallPolygon, spec.rail, 'right') + 1);
    rail = `M${from} ${railY}H${centre(2)}`;
    milled = { x: round(from + 14), y: spec.rail - 10, anchor: 'start' };
  } else {
    const base = wallPolygon.reduce((low, point) => (point[1] > low[1] ? point : low));
    const feedX = Math.round(base[0]) + 0.5;
    rail = `M${feedX} ${round(base[1] + 1)}V${railY}M${centre(0)} ${railY}H${centre(2)}`;
    // Beside the line just under the kernel's base, clear of the column words.
    milled = { x: feedX - 10, y: round(base[1] + 6), anchor: 'end' };
  }

  // Arrows from the rail down to each sieve: 1px line, solid head 7 × 5px.
  let arrowLines = '';
  let arrowHeads = '';
  const sieveBottom = spec.sieveTop + spec.sieveDepth;
  const bagTop = sieveBottom + spec.fall;
  const bagHeight = Math.round((spec.bagWidth * 196) / 132);
  const shelfY = bagTop + bagHeight;
  const half = spec.sieveHalf;
  const sieveScale = half / 26;

  const columns = SIEVE_COLUMNS.map((column, index) => {
    const cx = centre(index);
    const random = seededRandom(40 + index);
    const tip = spec.sieveTop - 3;
    arrowLines += `M${cx} ${railY}V${tip - 6}`;
    arrowHeads += `M${cx - 2.5} ${tip - 7}H${cx + 2.5}L${cx} ${tip}Z`;

    // The words over the rail: on one line or on two.
    const lines = spec.wordLines === 1 ? [column.words.join(' ')] : column.words;
    const words = lines.map((text, line) => ({
      text,
      x: cx,
      y: spec.rail - 10 - (lines.length - 1 - line) * 12,
    }));

    let walls = '';
    let mesh = '';
    let bran = '';
    let germs = '';
    const meshY = sieveBottom;
    if (column.step !== 'none') {
      walls = `M${cx - half} ${spec.sieveTop}V${meshY + 1}M${cx + half} ${spec.sieveTop}V${meshY + 1}`;
      mesh = `M${cx - half} ${meshY}H${cx + half}`;
      // What stays on the mesh: bran pieces and the germ.
      const stays =
        column.step === 'fine'
          ? [
              [-17, 0, 8],
              [-7, -1, -12],
              [4, 0, 20],
              [15, -1, -6],
              [-12, -6, 14],
              [0, -6, -18],
              [11, -6, 9],
            ]
          : [
              [-16, 0, 10],
              [-5, -1, -14],
              [-10, -6, 6],
            ];
      for (const [dx, dy, turn] of stays)
        bran += branPiece(cx + dx * sieveScale, meshY - 4 + dy, turn);
      germs += loseGerm(
        cx + (column.step === 'fine' ? -1 : 9) * sieveScale,
        meshY - (column.step === 'fine' ? 14 : 5),
        column.step === 'fine' ? -8 : 12,
      );
    }

    // What falls into the bag: flour dots, and the bran that passed.
    const from = column.step === 'none' ? spec.sieveTop + 2 : meshY + 6;
    const to = bagTop - 6;
    const spread = 34 * sieveScale;
    const falling: string[] = [];
    const count = Math.round((to - from) * 0.55);
    for (let dot = 0; dot < count; dot += 1) {
      falling.push(
        `M${round(cx + (random() - 0.5) * spread)} ${round(from + random() * (to - from))}h0`,
      );
    }
    const passing = column.step === 'fine' ? 0 : column.step === 'coarse' ? 3 : 8;
    for (let piece = 0; piece < passing; piece += 1) {
      bran += branPiece(
        cx + (random() - 0.5) * 30 * sieveScale,
        from + 4 + ((to - from - 8) * (piece + 0.5)) / passing,
        (random() - 0.5) * 80,
        5.5,
      );
    }
    if (column.step === 'none') {
      germs +=
        loseGerm(cx + 6 * sieveScale, from + (to - from) * 0.45, 30) +
        loseGerm(cx - 9 * sieveScale, from + (to - from) * 0.8, -20);
    }

    return {
      step: column.step,
      flour: column.flour,
      words,
      walls,
      mesh,
      meshDash: column.step === 'fine' ? '2 2' : '6 5',
      bran,
      germs,
      falling: falling.join(''),
      bag: {
        x: Math.round(cx - spec.bagWidth / 2),
        y: shelfY - bagHeight + 1,
        width: spec.bagWidth,
      },
      names: { x: cx, y: shelfY + 15 },
    };
  });

  const shelf = `M${spec.columnsLeft + 8} ${shelfY + 0.5}H${spec.columnsLeft + spec.pitch * 3 - 8}`;

  return {
    layout,
    width: spec.width,
    height: shelfY + 34,
    kernel: {
      wall: toPath(wall),
      endosperm: toPath(endosperm),
      embryo: toPath(placed(EMBRYO)),
      brush,
      flour: flourDots.join(''),
    },
    leaders,
    dot: { cx: dotX, cy: endospermY },
    parts,
    milled,
    rail,
    arrowLines,
    arrowHeads,
    columns,
    shelf,
  };
}
