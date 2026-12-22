/**
 * Geometry of the second authenticity round (docs/aesthetik/echtheit-2.md):
 * flour dust (F-Staub, F4b) and the loaf taken apart (F9). Everything is set
 * by a fixed seed, so the page is the same on every build.
 */
import { seededRandom, smoothPath, type Point } from '../../lib/handDrawn';

const round1 = (value: number) => Math.round(value * 10) / 10;

export interface Speck {
  x: number;
  y: number;
  r: number;
  /** 0 to 1. */
  alpha: number;
}

interface DustOptions {
  width: number;
  height: number;
  /** Single specks spread over the whole field. */
  loose: number;
  /** Places where flour fell: each holds `perCluster` specks, dense in its middle. */
  clusters: number;
  perCluster: number;
  /** 0: even over the height; 1: nearly everything lies at the bottom, where dust settles. */
  settle?: number;
  seed: number;
}

/**
 * Flour dust: most specks lie alone and are tiny; a few places hold more,
 * each wiped a little in one direction. No grid, no even noise.
 */
export function flourDust({
  width,
  height,
  loose,
  clusters,
  perCluster,
  settle = 0,
  seed,
}: DustOptions): Speck[] {
  const random = seededRandom(seed);
  /** Two uniform numbers summed: a soft bell without a library. */
  const bell = () => random() + random() - 1;
  const drop = (share: number) => (settle ? share ** (1 / (1 + settle * 4)) : share);
  const specks: Speck[] = [];
  for (let index = 0; index < loose; index++) {
    specks.push({
      x: round1(random() * width),
      y: round1(drop(random()) * height),
      r: round1(0.3 + random() ** 4 * 0.8),
      alpha: round1(0.3 + random() * 0.5),
    });
  }
  for (let cluster = 0; cluster < clusters; cluster++) {
    const centre: Point = [random() * width, drop(random()) * height];
    const spread = 14 + random() * 26;
    const wipe = random() * Math.PI;
    for (let index = 0; index < perCluster; index++) {
      const along = bell() * spread * 1.8;
      const across = bell() * spread * 0.6;
      const x = centre[0] + Math.cos(wipe) * along - Math.sin(wipe) * across;
      const y = centre[1] + Math.sin(wipe) * along + Math.cos(wipe) * across;
      if (x < 0 || x > width || y < 0 || y > height) continue;
      // Dense and fine in the middle of the place, thin at its edge.
      const far = Math.min(1, Math.hypot(along / 1.8, across / 0.6) / spread);
      specks.push({
        x: round1(x),
        y: round1(y),
        r: round1(0.3 + random() ** 3 * 0.8),
        alpha: round1(0.85 - far * 0.5),
      });
    }
  }
  return specks;
}

/* ---------- F9: the loaf taken apart ---------- */

/** Middle axis of the loaf in the drawing. */
export const LOAF_AXIS = 190;

/**
 * Profile of a round loaf from the side, as points from left to right. The
 * right shoulder stands a little higher (the side of the ear), and no stretch
 * of it is a pure arc.
 */
function dome(
  half: number,
  height: number,
  base: number,
  from = 0,
  to = Math.PI,
  steps = 26,
): Point[] {
  const points: Point[] = [];
  for (let index = 0; index <= steps; index++) {
    const angle = from + ((to - from) * index) / steps;
    const lift = Math.max(0, Math.sin(angle)) ** 0.72 * (1 + 0.07 * Math.sin(angle * 1.3 - 0.5));
    points.push([LOAF_AXIS - half * Math.cos(angle), base - height * lift]);
  }
  return points;
}

/**
 * Pushes points off their place by up to `amount`, slowly changing: a hand,
 * not a ruler. With `pinned` the first and the last point stay where they are.
 */
function unsteady(points: Point[], amount: number, seed: number, pinned = false): Point[] {
  const random = seededRandom(seed);
  let drift = 0;
  return points.map(([x, y], index) => {
    drift = drift * 0.6 + (random() - 0.5) * amount;
    const hold = pinned ? Math.max(0, Math.sin((Math.PI * index) / (points.length - 1))) ** 0.5 : 1;
    return [x + drift * 0.5 * hold, y + drift * hold];
  });
}

/** A piece of the crust shell between two angles: outer line, and back along the inner one. */
function shellPiece(from: number, to: number, base: number, seed: number, thick = 12) {
  const outer = unsteady(dome(134, 98, base, from, to, 14), 1.1, seed);
  const inner = unsteady(dome(134 - thick, 98 - thick, base, from, to, 14), 0.9, seed + 1);
  return {
    band: smoothPath([...outer, ...inner.reverse()], true),
    outer: smoothPath(outer),
  };
}

export interface Pore {
  d: string;
}

/** Holes of the crumb: spread over the whole cut, larger towards the middle, none touching. */
function pores(base: number, half: number, height: number, seed: number): Pore[] {
  const random = seededRandom(seed);
  /** Top of the crumb above x, from the same profile as `dome`. */
  const topAt = (x: number) => {
    const angle = Math.acos(Math.max(-1, Math.min(1, (LOAF_AXIS - x) / half)));
    return base - height * Math.sin(angle) ** 0.72 * (1 + 0.07 * Math.sin(angle * 1.3 - 0.5));
  };
  const placed: { x: number; y: number; r: number }[] = [];
  for (let attempt = 0; attempt < 4000 && placed.length < 46; attempt++) {
    const x = LOAF_AXIS + (random() * 2 - 1) * (half - 8);
    const y = base - 5 - random() * (height - 8);
    const middle = 1 - Math.abs(x - LOAF_AXIS) / half;
    const r = 1.8 + random() ** 2.2 * (4 + middle * 8);
    const edge = 5 + r;
    if (y - edge < topAt(x - r) || y - edge < topAt(x + r) || y + r > base - 3) continue;
    if (placed.some((pore) => Math.hypot(pore.x - x, pore.y - y) < pore.r + r + 2.2)) continue;
    placed.push({ x, y, r });
  }
  return placed.map(({ x, y, r }) => {
    const long = 1 + random() * 0.8;
    const turn = -0.6 + random() * 0.7;
    const ring: Point[] = [];
    for (let index = 0; index < 9; index++) {
      const angle = (index / 9) * Math.PI * 2;
      const reach = r * (0.8 + random() * 0.4);
      const px = Math.cos(angle) * reach * long;
      const py = Math.sin(angle) * reach;
      ring.push([
        x + px * Math.cos(turn) - py * Math.sin(turn),
        y + px * Math.sin(turn) + py * Math.cos(turn),
      ]);
    }
    return { d: smoothPath(ring, true) };
  });
}

/**
 * The loaf in four parts on one axis, pulled apart upwards: ear, crust
 * shell (in two pieces, the ear came from between them), crumb, base.
 */
export function explodedLoaf() {
  const SHELL_BASE = 176;
  const CRUMB_BASE = 304;
  const BASE_Y = 352;
  const EAR_FROM = 1.78;
  const EAR_TO = 2.3;
  const crumbTop = unsteady(dome(121, 86, CRUMB_BASE), 1, 11, true);
  // The floor: nearly straight, it lay on the pot.
  const crumbFloor = `L${LOAF_AXIS + 60} ${CRUMB_BASE + 2.2}L${LOAF_AXIS - 40} ${CRUMB_BASE + 2.6}Z`;
  const baseTop = unsteady(
    [-124, -80, -30, 30, 80, 124].map((x): Point => [LOAF_AXIS + x, BASE_Y + (x * x) / 9000]),
    0.8,
    21,
  );
  const baseBottom = unsteady(
    [124, 96, 40, -40, -96, -124].map((x): Point => [
      LOAF_AXIS + x * 0.97,
      BASE_Y + 9.5 - (x * x) / 5200,
    ]),
    0.8,
    22,
  );
  // The ear: the stretch of shell between the two pieces, with the flap that
  // stood up along the cut; its free edge is a sharp tip.
  const earOuter = unsteady(dome(134, 98, SHELL_BASE, EAR_FROM, EAR_TO, 9), 0.9, 31);
  const earInner = unsteady(dome(124, 88, SHELL_BASE, EAR_FROM, EAR_TO, 9), 0.9, 32).reverse();
  const [startX, startY] = earOuter[0];
  const [innerX, innerY] = earInner[earInner.length - 1];
  const earOutline: Point[] = [
    [innerX, innerY],
    [innerX - 13, innerY - 7],
    [startX - 27, startY - 23],
    [startX - 9, startY - 7],
    ...earOuter,
    ...earInner,
  ];
  return {
    shellBase: SHELL_BASE,
    crumbBase: CRUMB_BASE,
    baseY: BASE_Y,
    shell: [shellPiece(0, EAR_FROM, SHELL_BASE, 41), shellPiece(EAR_TO, Math.PI, SHELL_BASE, 43)],
    ear: `M${earOutline.map(([x, y]) => `${round1(x)} ${round1(y)}`).join('L')}Z`,
    crumb: `${smoothPath(crumbTop)}${crumbFloor}`,
    pores: pores(CRUMB_BASE, 121, 86, 51),
    base: smoothPath([...baseTop, ...baseBottom], true),
  };
}
