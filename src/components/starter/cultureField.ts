/**
 * Geometry of the culture field on the starter page (CultureField.astro): a
 * look through the microscope at what lives in the starter. A schema at a
 * true scale, not a picture of Valentin's starter.
 *
 * What is true to scale (4px per µm, so the 10 µm bar is 40px):
 * - The yeast cell is an oval of about 6 by 7 µm, within the usual 5–10 µm
 *   of baker's yeast, and carries a bud.
 * - Lactic acid bacteria are rods of about 0.8 µm by 2–4 µm, single or end
 *   to end in short chains, as lactobacilli grow.
 * - The count: 100 rods for the one yeast cell. Reviews of sourdough give lactic
 *   acid bacteria at about 10^8–10^9 and yeasts at about 10^6–10^7 per gram,
 *   and name the ratio of the two "generally 100:1" (De Vuyst and Neysens,
 *   Trends in Food Science & Technology 16, 2005; De Vuyst et al., Food
 *   Microbiology 37, 2014, doi:10.1016/j.fm.2013.06.002). It varies from
 *   starter to starter by a factor of ten and more.
 * What is not: how densely the cells lie. A real drop under the microscope
 * is diluted and stained; here the field is filled until it reads.
 *
 * Every cell is placed on its own by a seeded random walk over the field
 * (the same picture at every build): no grid, no repeated tile. A cell is
 * only set down where it keeps its distance from all the others and from
 * the two leader lines.
 */

/** Screen px per µm. */
export const PX_PER_MICROMETRE = 4;
export const SCALE_BAR_MICROMETRES = 10;
/** Rods per yeast cell (see above). */
export const RODS_PER_YEAST = 100;

const FIELD_RADIUS = 100;
const YEAST_COUNT = 1;
const ROD_WIDTH = 3.2;
/** Free ink-to-ink distance between two cells. */
const CLEARANCE = 3;
const SEED = 4;

export interface YeastCell {
  x: number;
  y: number;
  /** Half axes of the oval. */
  rx: number;
  ry: number;
  /** Degrees. */
  rotation: number;
  /** The vacuole inside, in the cell's own axes. */
  vacuole: { x: number; y: number; r: number };
  /** A bud at the cell's pole, in the cell's own axes. */
  bud?: { x: number; y: number; rx: number; ry: number };
}

export interface Rod {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface CultureLabel {
  /** The leader: from the cell straight down to the word. */
  leader: string;
  /** Where the first line of the word starts (baseline). */
  at: [number, number];
}

export interface CultureFieldGeometry {
  width: number;
  height: number;
  field: { cx: number; cy: number; r: number };
  yeasts: YeastCell[];
  rods: Rod[];
  rodWidth: number;
  labels: { yeast: CultureLabel; bacteria: CultureLabel };
  /** Line height of the words. */
  lineHeight: number;
  scaleBar: { line: string; at: [number, number] };
}

/** Small seeded generator (mulberry32): the same numbers at every build. */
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

interface Disc {
  x: number;
  y: number;
  r: number;
}

const round = (value: number) => Math.round(value * 10) / 10;

/** A rod as three discs along its axis, for the distance test. */
function discsOfRod(rod: Rod): Disc[] {
  const r = ROD_WIDTH / 2;
  return [0, 0.5, 1].map((t) => ({
    x: rod.x1 + (rod.x2 - rod.x1) * t,
    y: rod.y1 + (rod.y2 - rod.y1) * t,
    r,
  }));
}

/** A yeast cell (with its bud) as discs that cover it. */
function discsOfYeast(cell: YeastCell): Disc[] {
  const angle = (cell.rotation * Math.PI) / 180;
  const turn = (x: number, y: number) => ({
    x: cell.x + x * Math.cos(angle) - y * Math.sin(angle),
    y: cell.y + x * Math.sin(angle) + y * Math.cos(angle),
  });
  const discs: Disc[] = [{ x: cell.x, y: cell.y, r: Math.max(cell.rx, cell.ry) }];
  if (cell.bud) discs.push({ ...turn(cell.bud.x, cell.bud.y), r: cell.bud.ry });
  return discs;
}

const tooClose = (a: Disc[], b: Disc[], gap: number) =>
  a.some((one) =>
    b.some((other) => Math.hypot(one.x - other.x, one.y - other.y) < one.r + other.r + gap),
  );

export function cultureField(): CultureFieldGeometry {
  const random = seededRandom(SEED);
  const between = (min: number, max: number) => min + (max - min) * random();
  const r = FIELD_RADIUS;
  // 1px left and top for the 2px edge of the field.
  const field = { cx: r + 1, cy: r + 1, r };

  // The words hang under the field on two leaders, as steps: the leader of
  // the lower word runs down left of the upper word.
  const yeastLeaderX = 44;
  const bacteriaLeaderX = 24;
  const lineHeight = 13;
  const yeastBaseline = field.cy + r + 24;
  const bacteriaBaseline = yeastBaseline + 2 * lineHeight + 10;

  const occupied: Disc[][] = [];

  // The yeast cell first: it stands over its leader, with its bud. (Further
  // cells would stand anywhere, apart from each other, whole inside the field.)
  const yeasts: YeastCell[] = [];
  const makeYeast = (x: number, y: number, withBud: boolean): YeastCell => {
    const ry = between(13.5, 14.5);
    const rx = ry * between(0.8, 0.86);
    const cell: YeastCell = {
      x: round(x),
      y: round(y),
      rx: round(rx),
      ry: round(ry),
      rotation: Math.round(between(20, 50)),
      vacuole: { x: round(between(-2, 2)), y: round(between(2, 4)), r: round(between(3.6, 4.4)) },
    };
    if (withBud) {
      const budRy = between(5, 6);
      cell.bud = { x: 0, y: round(-(ry + budRy - 1.5)), rx: round(budRy * 0.9), ry: round(budRy) };
    }
    return cell;
  };
  const pointed = makeYeast(yeastLeaderX, field.cy + between(-4, 12), true);
  yeasts.push(pointed);
  occupied.push(discsOfYeast(pointed));
  while (yeasts.length < YEAST_COUNT) {
    const angle = between(-0.9, 0.5);
    const distance = between(0.35, 0.7) * r;
    const cell = makeYeast(
      field.cx + Math.cos(angle) * distance,
      field.cy + Math.sin(angle) * distance,
      true,
    );
    const discs = discsOfYeast(cell);
    if (tooClose(discs, occupied.flat(), 30)) continue;
    yeasts.push(cell);
    occupied.push(discs);
  }

  // The leaders keep a free lane through the field.
  const laneOf = (x: number, fromY: number): Disc[] => {
    const lane: Disc[] = [];
    for (let y = fromY; y <= field.cy + r; y += 3) lane.push({ x, y, r: 2 });
    return lane;
  };

  // Rods: single, or two or three end to end with a slight bend.
  const rods: Rod[] = [];
  const rodTotal = YEAST_COUNT * RODS_PER_YEAST;
  const makeRod = (x: number, y: number, angle: number, length: number): Rod => ({
    x1: round(x - (Math.cos(angle) * length) / 2),
    y1: round(y - (Math.sin(angle) * length) / 2),
    x2: round(x + (Math.cos(angle) * length) / 2),
    y2: round(y + (Math.sin(angle) * length) / 2),
  });
  // The rod the word points at: over its leader, in the lower part of the field.
  const pointedRod = makeRod(bacteriaLeaderX, field.cy + between(40, 50), between(-0.5, 0.5), 10);
  rods.push(pointedRod);
  occupied.push(discsOfRod(pointedRod));
  const pointedRodY = (pointedRod.y1 + pointedRod.y2) / 2;
  const lanes = [
    ...laneOf(yeastLeaderX, pointed.y + pointed.ry),
    ...laneOf(bacteriaLeaderX, pointedRodY + 5),
  ];

  let attempts = 0;
  while (rods.length < rodTotal && attempts < 200000) {
    attempts += 1;
    const chainRoll = random();
    const chainLength = Math.min(
      chainRoll < 0.62 ? 1 : chainRoll < 0.9 ? 2 : 3,
      rodTotal - rods.length,
    );
    // Uniform over the field's area; the edge cuts some cells, as in a real field.
    const distance = Math.sqrt(random()) * (r + 3);
    const direction = between(0, 2 * Math.PI);
    let x = field.cx + Math.cos(direction) * distance;
    let y = field.cy + Math.sin(direction) * distance;
    let angle = between(0, Math.PI);
    const chain: Rod[] = [];
    for (let index = 0; index < chainLength; index += 1) {
      // 2–4 µm long, measured over the round ends.
      const length = between(2, 4) * PX_PER_MICROMETRE - ROD_WIDTH;
      if (index > 0) {
        const previous = chain[index - 1];
        const step = Math.hypot(previous.x2 - previous.x1, previous.y2 - previous.y1) / 2;
        const joint = step + ROD_WIDTH + 1.5;
        x += Math.cos(angle) * joint;
        y += Math.sin(angle) * joint;
        angle += between(-0.4, 0.4);
        x += (Math.cos(angle) * length) / 2;
        y += (Math.sin(angle) * length) / 2;
      }
      chain.push(makeRod(x, y, angle, length));
    }
    const chainDiscs = chain.map(discsOfRod);
    const others = occupied.flat();
    if (chainDiscs.some((discs) => tooClose(discs, others, CLEARANCE))) continue;
    if (chainDiscs.some((discs) => tooClose(discs, lanes, 2))) continue;
    rods.push(...chain);
    occupied.push(...chainDiscs);
  }
  if (rods.length < rodTotal) {
    throw new Error(`cultureField: only ${rods.length} of ${rodTotal} rods found a place`);
  }

  // From the middle of the cell (the cell is drawn over it) straight down,
  // then a short shelf towards the word.
  const leaderOf = (x: number, fromY: number, baseline: number) =>
    `M${x} ${round(fromY)}V${baseline - 3.5}h4`;
  const barY = bacteriaBaseline + lineHeight + 24;
  const barLength = SCALE_BAR_MICROMETRES * PX_PER_MICROMETRE;
  const barX = 0.5;

  return {
    width: 2 * r + 14,
    height: barY + 6,
    field,
    yeasts,
    rods,
    rodWidth: ROD_WIDTH,
    labels: {
      bacteria: {
        leader: leaderOf(bacteriaLeaderX, pointedRodY, bacteriaBaseline),
        at: [bacteriaLeaderX + 8, bacteriaBaseline],
      },
      yeast: {
        leader: leaderOf(yeastLeaderX, pointed.y, yeastBaseline),
        at: [yeastLeaderX + 8, yeastBaseline],
      },
    },
    lineHeight,
    scaleBar: {
      // A line with a tick at each end.
      line: `M${barX} ${barY - 4}v8M${barX} ${barY}h${barLength}M${barX + barLength} ${barY - 4}v8`,
      at: [barX + barLength + 8, barY + 3.5],
    },
  };
}
