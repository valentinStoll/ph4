/**
 * Geometry of the grain cross-section in the head of the flour page
 * (src/components/flour-page/GrainSection.astro; Valentin, 2026-12-21:
 * "Querschnitt durchs Korn im Kopf rechts: ja, sehr gute Idee.").
 *
 * A wheat kernel cut lengthwise through its crease, germ at the base, brush
 * on top. Proportions after the kernel diagram "Wheat-kernel nutrition" of
 * Wikimedia Commons (length about twice the width, the germ in the lower
 * quarter on the back of the kernel, a thin shell, a brush on top) and the
 * usual shares by weight (endosperm 83 %, bran 14 %, germ 3 %).
 *
 *   wall       the bran where the cut goes through it: thin material, so the
 *              2px line of the family (SPEC §12); it runs down the back of
 *              the kernel and up the floor of the crease
 *   cheek      the half of the kernel behind the crease, in view: 1px
 *   endosperm  its outline is the aleurone layer under the bran and, at the
 *              germ, the scutellum; stippled like a botanical plate, denser
 *              under the bran, where the kernel is richer in protein, and
 *              loose in the mealy middle (a seeded scatter, no tile)
 *   embryo     the germ's shoot and root inside the germ
 *   brush      the hairs at the top
 *
 * Beside it a detail of the wall at a larger, free scale: from the inside
 * out the endosperm with its starch granules, the one row of aleurone
 * cells, the dark seed coat, the cross cells and the long cells of the
 * fruit coat. Brackets over it name the two parts, brackets under it say
 * how far out each flour of the finder is milled.
 *
 * Everything is computed at build time and seeded, so the drawing never
 * changes between builds.
 */
import { pointInPolygon, seededRandom } from './flourBagGeometry';

type Point = [number, number];
/** A start point and cubic segments (two controls and the end, each). */
type Curve = { start: Point; segments: [Point, Point, Point][]; closed?: boolean };

const round = (value: number) => Math.round(value * 100) / 100;

/** The kernel is drawn in a box of 88 × 180 and placed with this scale and offset. */
const KERNEL = { x: 8, y: 20, scale: 1.3 };
const place = ([x, y]: Point): Point => [KERNEL.x + x * KERNEL.scale, KERNEL.y + y * KERNEL.scale];

const placed = (curve: Curve): Curve => ({
  start: place(curve.start),
  segments: curve.segments.map((segment) => segment.map(place) as [Point, Point, Point]),
  closed: curve.closed,
});

const toPath = ({ start, segments, closed }: Curve) =>
  `M${round(start[0])} ${round(start[1])}` +
  segments
    .map((segment) => `C${segment.map(([x, y]) => `${round(x)} ${round(y)}`).join(' ')}`)
    .join('') +
  (closed ? 'Z' : '');

/** The curve as a polygon, for the stipple. */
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

function distanceToOutline([x, y]: Point, polygon: Point[]) {
  let nearest = Infinity;
  for (let index = 0; index < polygon.length; index += 1) {
    const [ax, ay] = polygon[index];
    const [bx, by] = polygon[(index + 1) % polygon.length];
    const dx = bx - ax;
    const dy = by - ay;
    const along = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    nearest = Math.min(nearest, Math.hypot(x - ax - along * dx, y - ay - along * dy));
  }
  return nearest;
}

/* ------------------------------------------------------------------ */
/* The kernel                                                          */
/* ------------------------------------------------------------------ */

/** The cut bran: down the back of the kernel (right), up the floor of the crease (left). */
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

/** The cheek behind the crease, in view. */
const CHEEK: Curve = {
  start: [43, 177],
  segments: [
    [
      [20, 166],
      [0, 132],
      [0, 88],
    ],
    [
      [0, 46],
      [16, 8],
      [46, 1],
    ],
  ],
};

/** The endosperm: aleurone under the bran, the scutellum at the germ. */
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

/** Shoot and root of the germ. */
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

/** Where the word for the germ points, and where the detail is taken. */
const GERM_POINT: Point = [68, 151];
const DETAIL_POINT: Point = [85, 59];

/** The stipple of the endosperm: dense under the bran, loose in the middle. */
function endospermStipple(outline: Point[]) {
  const random = seededRandom(4);
  const pitch = 4;
  const rowHeight = pitch * 0.866;
  const xs = outline.map(([x]) => x);
  const ys = outline.map(([, y]) => y);
  const marks: string[] = [];
  let row = 0;
  for (let y = Math.min(...ys); y <= Math.max(...ys); y += rowHeight, row += 1) {
    for (let x = Math.min(...xs) + (row % 2 ? pitch / 2 : 0); x <= Math.max(...xs); x += pitch) {
      const point: Point = [x + (random() - 0.5) * pitch * 0.8, y + (random() - 0.5) * pitch * 0.8];
      const chance = random();
      if (!pointInPolygon(point, outline)) continue;
      const depth = distanceToOutline(point, outline);
      if (depth < 2.4) continue;
      if (chance > Math.max(0.3, 1 - (depth - 2.4) / 24)) continue;
      marks.push(`M${round(point[0])} ${round(point[1])}h0`);
    }
  }
  return marks.join('');
}

/* ------------------------------------------------------------------ */
/* The detail of the wall                                              */
/* ------------------------------------------------------------------ */

/** The frame of the detail, right of the kernel. */
const DETAIL = { x: 148, y: 69, width: 136, height: 56 };
/** The layers from the inside out, as distances from the left edge of the frame. */
const LAYERS = {
  /** End of the starchy endosperm, start of the aleurone cells. */
  aleurone: 66,
  /** The seed coat, a dark band. */
  seedCoat: 88.5,
  /** The fruit coat begins: cross cells, then long cells. */
  crossCells: 91.2,
  longCells: 102.5,
  /** The outer edge of the kernel. */
  outside: 121,
};

function wallDetail() {
  const { x: left, y: top, height } = DETAIL;
  const bottom = top + height;
  const random = seededRandom(11);

  // Two cell walls cross the endosperm; the cells lie with their length towards the bran.
  const cellWalls: [Point, Point][] = [
    [
      [0, 17],
      [LAYERS.aleurone, 20],
    ],
    [
      [0, 39.5],
      [LAYERS.aleurone, 36.5],
    ],
  ];
  const wallAt = ([from, to]: [Point, Point], x: number) =>
    from[1] + ((to[1] - from[1]) * (x - from[0])) / (to[0] - from[0]);

  // Starch granules: a few large ones, many small ones, none touching.
  const granules: { x: number; y: number; r: number }[] = [];
  const radii = [4.2, 3.8, 3.4, 3.4, 3, 3, 2.6, 2.6, 2.6, 2.2, 2.2, 2.2, 2.2];
  while (radii.length < 54) radii.push(1.1 + random() * 0.7);
  for (const r of radii) {
    for (let attempt = 0; attempt < 60; attempt += 1) {
      const x = 1 + r + random() * (LAYERS.aleurone - 3 - 2 * r);
      const y = -2 + random() * (height + 4);
      const free =
        granules.every((other) => Math.hypot(other.x - x, other.y - y) > other.r + r + 1.2) &&
        cellWalls.every((wall) => Math.abs(wallAt(wall, x) - y) > r + 1.2);
      if (free) {
        granules.push({ x, y, r });
        break;
      }
    }
  }
  const circle = ({ x, y, r }: { x: number; y: number; r: number }) =>
    `M${round(left + x - r)} ${round(top + y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;

  // One row of blocky aleurone cells, no two of the same height.
  const cellEdges = [-7, 10.5, 29, 45.5, 64];
  const aleuroneCells: string[] = [];
  const aleuroneGrains: string[] = [];
  const nuclei: string[] = [];
  for (let index = 0; index < cellEdges.length - 1; index += 1) {
    const cell = {
      x: LAYERS.aleurone + 1.5,
      y: cellEdges[index] + 1,
      width: LAYERS.seedCoat - LAYERS.aleurone - 3,
      height: cellEdges[index + 1] - cellEdges[index] - 2,
    };
    const r = 3;
    aleuroneCells.push(
      `M${round(left + cell.x + r)} ${round(top + cell.y)}h${cell.width - 2 * r}` +
        `a${r} ${r} 0 0 1 ${r} ${r}v${round(cell.height - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${r}` +
        `h${-(cell.width - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${round(-(cell.height - 2 * r))}` +
        `a${r} ${r} 0 0 1 ${r} ${-r}Z`,
    );
    const nucleus = {
      x: cell.x + cell.width * (0.35 + random() * 0.3),
      y: cell.y + cell.height * (0.35 + random() * 0.3),
      r: 1.5,
    };
    nuclei.push(circle(nucleus));
    for (let grain = 0; grain < 7; grain += 1) {
      const x = cell.x + 3 + random() * (cell.width - 6);
      const y = cell.y + 3 + random() * (cell.height - 6);
      if (Math.hypot(x - nucleus.x, y - nucleus.y) < 3.4) continue;
      aleuroneGrains.push(`M${round(left + x)} ${round(top + y)}h0`);
    }
  }

  // Fruit coat: the cross cells lie across the kernel (a ladder in this cut),
  // the long cells along it (lanes with a wall now and then).
  const rungs = [3.5, 9, 13.5, 19.5, 24, 30, 34.5, 39.5, 45.5, 50, 54.5].map(
    (y) => `M${left + LAYERS.crossCells} ${top + y}H${left + LAYERS.longCells}`,
  );
  const lane = (LAYERS.longCells + LAYERS.outside) / 2 + 0.5;
  const lanes =
    `M${left + LAYERS.longCells} ${top}V${bottom}M${left + lane} ${top}V${bottom}` +
    `M${left + LAYERS.longCells} ${top + 13}H${left + lane}` +
    `M${left + LAYERS.longCells} ${top + 44.5}H${left + lane}` +
    `M${left + lane} ${top + 27}H${left + LAYERS.outside}`;

  return {
    frame: { ...DETAIL },
    thin:
      cellWalls
        .map(([from, to]) => `M${left + from[0]} ${top + from[1]}L${left + to[0]} ${top + to[1]}`)
        .join('') +
      granules.map(circle).join('') +
      aleuroneCells.join('') +
      rungs.join('') +
      lanes,
    /** Round dots: the contents of the aleurone cells. */
    grains: aleuroneGrains.join(''),
    /** Solid ink: the nuclei and the seed coat. */
    solid:
      nuclei.join('') +
      `M${left + LAYERS.seedCoat} ${top}H${left + LAYERS.crossCells}V${bottom}H${left + LAYERS.seedCoat}Z`,
    /** The outer edge of the kernel, the same 2px line as on the kernel. */
    edge: `M${left + LAYERS.outside} ${top}V${bottom}`,
  };
}

/** A bracket with ticks over a stretch, at the height `y`. */
const bracket = (from: number, to: number, y: number) =>
  `M${from} ${y - 3}V${y + 3}M${from} ${y}H${to}M${to} ${y - 3}V${y + 3}`;

/** How far out a flour is milled: the endosperm, a part of the outer layers too, everything. */
export type MillingDepth = 'endosperm' | 'partOfBran' | 'whole';

export interface GrainSection {
  width: number;
  height: number;
  wall: string;
  cheek: string;
  endosperm: string;
  stipple: string;
  embryo: string;
  brush: string;
  detail: ReturnType<typeof wallDetail>;
  /** The small square on the kernel and the two lines to the frame of the detail. */
  detailMark: string;
  /** Brackets over the detail: the part, its bracket, where its word stands (centred). */
  parts: { part: 'endosperm' | 'bran'; bracket: string; at: Point }[];
  /** The germ: its leader and where its word starts. */
  germ: { leader: string; at: Point };
  /** Brackets under the detail, one per milling depth; the word starts at `at`. */
  millings: { depth: MillingDepth; bracket: string; at: Point }[];
}

export function grainSection(): GrainSection {
  const endosperm = placed(ENDOSPERM);
  const { x: left, y: top, width, height } = DETAIL;
  const bottom = top + height;

  const mark = place(DETAIL_POINT);
  const markBox = { x: Math.round(mark[0]) - 5, y: Math.round(mark[1]) - 4, size: 9 };
  const detailMark =
    `M${markBox.x} ${markBox.y}h${markBox.size}v${markBox.size}h${-markBox.size}Z` +
    `M${markBox.x + markBox.size} ${markBox.y}L${left} ${top}` +
    `M${markBox.x + markBox.size} ${markBox.y + markBox.size}L${left} ${bottom}`;

  const partsY = top - 9;
  const parts: GrainSection['parts'] = [
    {
      part: 'endosperm',
      bracket: bracket(left, left + LAYERS.aleurone, partsY),
      at: [left + LAYERS.aleurone / 2, partsY - 7],
    },
    {
      part: 'bran',
      bracket: bracket(left + LAYERS.seedCoat, left + LAYERS.outside, partsY),
      at: [left + (LAYERS.seedCoat + LAYERS.outside) / 2, partsY - 7],
    },
  ];

  const reach: Record<MillingDepth, number> = {
    endosperm: LAYERS.aleurone,
    partOfBran: LAYERS.longCells,
    whole: LAYERS.outside,
  };
  const millings = (['endosperm', 'partOfBran', 'whole'] as const).map((depth, row) => {
    const y = bottom + 12 + row * 23;
    return {
      depth,
      bracket: bracket(left, left + reach[depth], y),
      at: [left, y + 14] as Point,
    };
  });

  const germPoint = place(GERM_POINT);
  const germ = {
    leader: `M${round(germPoint[0])} ${round(germPoint[1])}H${left}`,
    at: [left + 6, round(germPoint[1]) + 3.5] as Point,
  };

  return {
    width: left + width,
    height: Math.ceil(KERNEL.y + 181 * KERNEL.scale + 2),
    wall: toPath(placed(WALL)),
    cheek: toPath(placed(CHEEK)),
    endosperm: toPath(endosperm),
    stipple: endospermStipple(toPolygon(endosperm)),
    embryo: toPath(placed(EMBRYO)),
    brush: BRUSH.map(([foot, tip]) => {
      const [fx, fy] = place(foot);
      const [tx, ty] = place(tip);
      return `M${round(fx)} ${round(fy)}L${round(tx)} ${round(ty)}`;
    }).join(''),
    detail: wallDetail(),
    detailMark,
    parts,
    germ,
    millings,
  };
}
