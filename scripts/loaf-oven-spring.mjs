// The loaf of the home page and its oven spring (Valentin, 2026-12-21: the
// loaf of aesthetics proposal 2202a, "light from one side", with a realistic
// rise and burst).
//
//   node scripts/loaf-oven-spring.mjs            writes the two site files
//   node scripts/loaf-oven-spring.mjs --strip F  also writes a frame strip to F (PNG)
//
// Writes into public/assets/:
//   loaf-baked.webp     the baked loaf as a still (reduced motion, no script, 404)
//   loaf-oven-spring.bin  every dot of the drawing with its path, for
//                         src/lib/ovenSpringLoaf.ts
//
// Nothing here runs in a build: both files are committed.
//
// The drawing is one model of a loaf (an ellipsoid on a board, seen from 38°)
// stippled with dots of one size; the density of the dots follows the light,
// as in 2202a. Each dot is a point of the loaf's skin and moves with it:
//   rise   the loaf grows, far more in height than in width or length;
//   open   the score spreads along its line, from the middle to both ends; the
//          skin below it slides down and the bloom (the torn, lighter surface)
//          appears in between;
//   ear    the edge of the cap above the score lifts, its cut face shows dark.
// A dot's position is the baked position minus three stored offsets, weighted
// by how far rise, open and ear still are from 1; when it is drawn follows
// from the light of each moment (see `visibleSpan`).
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'public', 'assets');
mkdirSync(OUT, { recursive: true });

// ───────── frame and camera (cm; the frame of the old sprite: 900 × 581) ─────────
const FRAME_W = 900;
const FRAME_H = 581;
const INK = [10, 10, 10]; // --ink
const DOT_RADIUS = 1.2;
const DURATION_MS = 7000;

const ELEVATION = (38 * Math.PI) / 180;
const SIN_E = Math.sin(ELEVATION);
const COS_E = Math.cos(ELEVATION);
const PX_PER_CM = 33.6;
const CENTRE_X = 446;
const BOARD_Y = 339; // screen y of the point under the loaf's centre
const LIGHT = normalize([-0.72, -0.25, 0.6]); // from the upper left, slightly from the front
const RING_COUNT = 8;

/** Half axes and the height of the widest girth: scored dough, and the baked loaf ("ca. 25 × 20 cm"). */
const RAW = { length: 12.1, width: 9.6, height: 5.3, girth: 1.3 };
const BAKED = { length: 12.5, width: 10, height: 7.6, girth: 1.6 };
function shapeAt(rise) {
  const mix = (key) => RAW[key] + (BAKED[key] - RAW[key]) * rise;
  return { length: mix('length'), width: mix('width'), height: mix('height'), girth: mix('girth') };
}

function normalize([x, y, z]) {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
}
const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const smooth = (value) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

/** Deterministic random numbers (mulberry32). */
function randomSource(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash2(a, b) {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
/** Smooth 1D value noise in [0, 1]. */
function noise1(x, seed) {
  const cell = Math.floor(x);
  const t = x - cell;
  const a = hash2(cell, seed);
  const b = hash2(cell + 1, seed);
  return a + (b - a) * t * t * (3 - 2 * t);
}

// ───────── the three movements over time (t from 0 to 1) ─────────
// Timing as in oven footage: the dough wakes slowly, rises fastest in the
// first third and ever slower after; the score creeps open, then bursts while
// the rise is still strong; the ear lifts last, and the loaf settles a little.
const CURVE_STEPS = 64;
function riseAt(t) {
  const x = clamp((t - 0.05) / 0.63);
  const climb = (1 - Math.pow(1 - x, 2.4)) * smooth(x / 0.22);
  return 1.02 * climb - 0.02 * smooth((t - 0.7) / 0.3);
}
function openAt(t) {
  const x = clamp((t - 0.14) / 0.62);
  return 0.1 * smooth(x / 0.35) + 0.8 * smooth((x - 0.27) / 0.43) + 0.1 * smooth((x - 0.62) / 0.38);
}
function earAt(t) {
  const x = clamp((t - 0.36) / 0.56);
  return 1 - Math.pow(1 - smooth(x), 1.5);
}
/** The score opens in the middle first; `lag` (0 middle … 1 ends) holds a place back. */
const SPREAD = 0.55;
const localProgress = (progress, lag) => clamp(progress * (1 + SPREAD) - SPREAD * lag);

// ───────── the score: a slightly bent line across the top (cm of the baked loaf) ─────────
const SCORE_FROM = -8.2;
const SCORE_TO = 9.4;
const SCORE_MID = (SCORE_FROM + SCORE_TO) / 2;
const SCORE_HALF = (SCORE_TO - SCORE_FROM) / 2;
const scoreY = (x) => -0.3 - 0.085 * x + 0.9 * Math.sin((x - SCORE_FROM) * 0.19);
const SLIT_WIDTH = 0.13; // the fresh cut
const BLOOM_WIDTH = 3.1; // the opening at its widest, across the loaf
const EAR_HEIGHT = 0.85;
const EAR_REACH = 2.4; // how far behind its edge the cap is lifted
const BLOOM_BULGE = 0.25;

const alongScore = (x) => (x - SCORE_MID) / SCORE_HALF;
const lensAt = (x) => Math.pow(Math.max(0, 1 - alongScore(x) ** 2), 0.6);
const lagAt = (x) => clamp(alongScore(x - 0.6) ** 2);
const onScore = (x) => x > SCORE_FROM && x < SCORE_TO;
function bloomWidth(x, open) {
  const lens = lensAt(x);
  const slit = SLIT_WIDTH * Math.sqrt(lens);
  return slit + Math.max(0, BLOOM_WIDTH * lens - slit) * open;
}
/** Height of the ear's edge: ragged along the cut. */
function earHeight(x, ear) {
  const ragged = 0.72 + 0.5 * noise1(x * 2.3, 3) + 0.16 * (noise1(x * 7.1, 4) - 0.5);
  return EAR_HEIGHT * Math.pow(lensAt(x), 0.9) * ragged * ear;
}
/** The skin below the score slides down by the bloom's width; the slide fades towards the foot. */
function slideReach(x) {
  const rim = BAKED.width * Math.sqrt(Math.max(0, 1 - (x / BAKED.length) ** 2));
  return 0.92 * (scoreY(x) + rim);
}

// ───────── a point of the drawing and where it is ─────────
// kind 'skin'  { x, y, upper }  plan position on the baked, unopened loaf (cm)
//      'bloom' { x, across }    across: 0 under the ear … 1 at the lower edge
//      'face'  { x, up }        the ear's cut face, up: 0 at its foot … 1 at the edge
//      'board' { sx, sy }       the contact shadow, fixed on the board
function project(x, y, z) {
  return [CENTRE_X + x * PX_PER_CM, BOARD_Y - (y * SIN_E + z * COS_E) * PX_PER_CM];
}

/** Where a point is for a shape and local open/ear values, or null when it is not on the visible skin. */
function place(point, shape, open, ear) {
  if (point.kind === 'board') return { sx: point.sx, sy: point.sy };
  let { x } = point;
  let y;
  let lift = 0;
  let upper = true;
  let squeeze = 1; // how much the dots lie closer together than on the baked loaf
  if (point.kind === 'skin') {
    y = point.y;
    upper = point.upper;
    if (upper && onScore(x)) {
      const below = scoreY(x) - y;
      if (below >= 0) {
        const reach = slideReach(x);
        if (below < reach) {
          const width = bloomWidth(x, open);
          const rest = 1 - below / reach;
          y -= width * Math.pow(rest, 1.5);
          squeeze = 1 - (width * 1.5 * Math.sqrt(rest)) / reach;
        }
      } else if (-below < EAR_REACH) {
        lift = earHeight(x, ear) * Math.pow(1 - -below / EAR_REACH, 1.6);
      }
    }
  } else if (point.kind === 'bloom') {
    const width = bloomWidth(x, open);
    y = scoreY(x) - point.across * width;
    lift = BLOOM_BULGE * open * lensAt(x) * Math.pow(Math.sin(Math.PI * point.across), 0.7);
    squeeze = width / bloomWidth(x, 1);
  } else {
    y = scoreY(x);
    lift = point.up * earHeight(x, ear);
    squeeze = ear;
  }
  const ux = x / BAKED.length;
  const uy = y / BAKED.width;
  const rest = 1 - ux * ux - uy * uy;
  if (rest < 0) return null;
  const uz = (upper ? 1 : -1) * Math.sqrt(rest);
  const normal = normalize([ux / shape.length, uy / shape.width, uz / shape.height]);
  const wx = shape.length * ux + lift * normal[0];
  const wy = shape.width * uy + lift * normal[1];
  const wz = shape.girth + shape.height * uz + lift * normal[2];
  const [sx, sy] = project(wx, wy, wz);
  const facing = normal[1] * -COS_E + normal[2] * SIN_E;
  return { sx, sy, normal, z: wz, facing, squeeze, seen: facing > 0.015 && wz >= 0 };
}

// ───────── tone: how dark a place is (0 light … 1 solid) ─────────
function ringPhase(x, y) {
  const angle = Math.atan2(y / BAKED.width, x / BAKED.length);
  const radius = Math.hypot(x / BAKED.length, y / BAKED.width);
  const wobble = 0.012 * Math.sin(3 * angle + 1.3) + 0.007 * Math.sin(7 * angle + 0.4);
  return { turns: (radius + wobble) * RING_COUNT, radius };
}
/** 0 … 1: how much flour of the proofing basket lies here (light bands). */
function flourBand(x, y) {
  const { turns, radius } = ringPhase(x, y);
  if (radius > 0.97) return 0;
  const wave = 0.5 + 0.5 * Math.cos(2 * Math.PI * turns);
  return smooth((wave - 0.45) / 0.3) * smooth((0.97 - radius) / 0.06);
}
/** Darkness of the loaf from the light alone, as in 2202a. */
function bodyShade(normal, z, facing) {
  const lit = normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2];
  let shade = 0.02 + 0.9 * Math.pow(clamp((0.93 - lit) / 1.3), 1.25);
  // The loaf sits on the board: its foot is dark on the lit side, and on the
  // far side light from the board lifts it off its own shadow.
  const foot = clamp(1 - z / 1.6);
  shade = Math.max(shade, foot * 0.5 * clamp(lit + 0.6));
  shade -= 0.3 * foot * clamp(-lit * 1.5);
  // A trace of an edge on the lit side, so the form still closes.
  shade += 0.1 * Math.pow(1 - clamp(facing), 4);
  return clamp(shade, 0, 0.93);
}

/** View ray of a frame pixel against the loaf's body (no ear): true when the body covers the board there. */
function coversBoard(sx, sy, shape) {
  const u = (sx - CENTRE_X) / PX_PER_CM;
  const v = (BOARD_Y - sy) / PX_PER_CM;
  const ox = u / shape.length;
  const oy = (v * SIN_E) / shape.width;
  const oz = (v * COS_E - shape.girth) / shape.height;
  const dy = COS_E / shape.width;
  const dz = -SIN_E / shape.height;
  const a = dy * dy + dz * dz;
  const b = 2 * (oy * dy + oz * dz);
  const c = ox * ox + oy * oy + oz * oz - 1;
  const discriminant = b * b - 4 * a * c;
  if (discriminant < 0) return false;
  const t = (-b - Math.sqrt(discriminant)) / (2 * a);
  return v * COS_E - t * SIN_E >= 0;
}
/** Narrow contact shadow on the board, thrown to the right and to the front. */
function boardShade(sx, sy, shape) {
  if (coversBoard(sx, sy, shape)) return 0;
  const v = (BOARD_Y - sy) / PX_PER_CM;
  const x = (sx - CENTRE_X) / PX_PER_CM;
  const y = v * SIN_E + (v * COS_E * COS_E) / SIN_E;
  const tall = (shape.height + shape.girth) / (BAKED.height + BAKED.girth);
  const dx = (x - 0.9 * tall) / (shape.length * 0.975);
  const dy = (y + 1.0 * tall) / (shape.width * 0.985);
  const distance = Math.hypot(dx, dy);
  if (distance >= 1) return 0;
  // No loose dots around it: the shadow ends at an edge.
  const shade = 0.95 * smooth((1 - distance) / 0.04);
  return shade < 0.3 ? 0 : shade;
}

/**
 * How dark the drawing is at a point, already divided by how much closer the
 * dots lie there than on the baked loaf (so a dot's threshold can be compared
 * with it directly). 0 when the point is not seen.
 */
function toneAt(point, shape, open, ear) {
  if (point.kind === 'board') return boardShade(point.sx, point.sy, shape);
  const spot = place(point, shape, open, ear);
  if (!spot || !spot.seen) return 0;
  const lens = lensAt(point.x);
  if (point.kind === 'face') return 0.96 * spot.squeeze;
  if (point.kind === 'bloom') {
    // Dark under the ear, deeper as the ear lifts; a fresh slit is dark all through.
    const depth = point.across * bloomWidth(point.x, open);
    const crevice = 0.12 + 0.3 * ear * Math.sqrt(lens);
    const dark = 0.95 * (1 - smooth((depth - 0.6 * crevice) / (0.8 * crevice)));
    // The torn surface: lighter than the crust, with a few strata along the cut.
    let torn = 0.03 + 0.38 * bodyShade(spot.normal, spot.z, spot.facing);
    for (let line = 0; line < 4; line++) {
      const at = 0.3 + 0.17 * line + 0.1 * (noise1(point.x * 0.9, 40 + line) - 0.5);
      const broken = noise1(point.x * 1.7, 50 + line) > 0.3 ? 1 : 0;
      const mark = Math.exp(-(((point.across - at) / 0.026) ** 2));
      torn += 0.4 * broken * mark * smooth(open * 2 - 0.8) * Math.sqrt(lens);
    }
    return Math.max(dark, torn) * spot.squeeze;
  }
  let shade = bodyShade(spot.normal, spot.z, spot.facing);
  if (point.upper) shade *= 1 - 0.6 * flourBand(point.x, point.y);
  if (point.upper && onScore(point.x)) {
    const below = scoreY(point.x) - point.y;
    if (below < 0) {
      // The lifted edge catches the light; the cap behind it leans away from it.
      const behind = -below;
      shade *= 1 - 0.9 * ear * Math.sqrt(lens) * (1 - smooth(behind / 0.4));
      shade += 0.12 * ear * lens * smooth(behind / 0.5) * (1 - smooth((behind - 0.5) / 1.9));
    } else if (below < 1.2) {
      // The torn lower edge of the skin: a firm, slightly broken line, and
      // under it the rolled lip in a little shade.
      const torn = smooth(open * 5) * Math.pow(lens, 0.3);
      shade += 0.14 * torn * (1 - smooth(below / 1.2));
      if (below < 0.36) {
        const broken = noise1(point.x * 3.1, 5) > 0.2 ? 1 : 0.3;
        shade = Math.max(shade, 0.88 * broken * torn);
      }
    }
  }
  return clamp(shade, 0, 0.96) * spot.squeeze;
}

// ───────── dots ─────────
/** Distance between dots that covers the share `shade` of the surface (dart throwing, saturated). */
function spacingForShade(shade) {
  const perArea = -Math.log(1 - Math.min(shade, 0.97)) / (Math.PI * DOT_RADIUS * DOT_RADIUS);
  return Math.sqrt(0.68 / perArea);
}
/** Thresholds from light to dark: a dot of level n is drawn where the tone reaches LEVELS[n]. */
const LEVELS = [];
for (let level = 0.012; level < 0.965; level *= 1.105) LEVELS.push(level);

class DotGrid {
  constructor() {
    this.cell = 2;
    this.columns = Math.ceil(FRAME_W / this.cell) + 2;
    this.cells = new Map();
  }
  key(x, y) {
    return (Math.floor(y / this.cell) + 1) * this.columns + Math.floor(x / this.cell) + 1;
  }
  add(x, y) {
    const key = this.key(x, y);
    const list = this.cells.get(key);
    if (list) list.push(x, y);
    else this.cells.set(key, [x, y]);
  }
  isFree(x, y, spacing) {
    const reach = Math.ceil(spacing / this.cell);
    const cx = Math.floor(x / this.cell) + 1;
    const cy = Math.floor(y / this.cell) + 1;
    for (let gy = cy - reach; gy <= cy + reach; gy++) {
      for (let gx = cx - reach; gx <= cx + reach; gx++) {
        const list = this.cells.get(gy * this.columns + gx);
        if (!list) continue;
        for (let index = 0; index < list.length; index += 2) {
          if (Math.hypot(list[index] - x, list[index + 1] - y) < spacing) return false;
        }
      }
    }
    return true;
  }
}

const BAKED_SHAPE = shapeAt(1);
const RAW_SHAPE = shapeAt(0);
const SAMPLE_TIMES = Array.from({ length: 97 }, (_, index) => index / 96);
function stateAt(t, lag) {
  return {
    shape: shapeAt(riseAt(t)),
    open: localProgress(openAt(t), lag),
    ear: localProgress(earAt(t), lag),
  };
}
const pointLag = (point) => (point.kind === 'board' ? 0 : lagAt(point.x));
/** The darkest the point ever gets over the bake. */
function darkestTone(point) {
  const lag = pointLag(point);
  let darkest = 0;
  for (let index = 0; index < SAMPLE_TIMES.length; index += 8) {
    const { shape, open, ear } = stateAt(SAMPLE_TIMES[index], lag);
    darkest = Math.max(darkest, toneAt(point, shape, open, ear));
  }
  return darkest;
}

const random = randomSource(220221);
function randomSkinPoint() {
  // Even on the sphere: even in height and in angle. A little of the underside shows at the foot.
  const uz = -0.27 + 1.27 * random();
  const angle = 2 * Math.PI * random();
  const ring = Math.sqrt(1 - uz * uz);
  return {
    kind: 'skin',
    x: BAKED.length * ring * Math.cos(angle),
    y: BAKED.width * ring * Math.sin(angle),
    upper: uz >= 0,
  };
}
const randomBloomPoint = () => ({
  kind: 'bloom',
  x: SCORE_FROM + (SCORE_TO - SCORE_FROM) * random(),
  across: random(),
});
const randomFacePoint = () => ({
  kind: 'face',
  x: SCORE_FROM + (SCORE_TO - SCORE_FROM) * random(),
  up: random(),
});
const randomBoardPoint = () => ({
  kind: 'board',
  sx: FRAME_W * random(),
  sy: 280 + (FRAME_H - 280) * random(),
});

/**
 * Throws darts level by level: a dot of a level keeps the level's distance
 * to every dot before it, so the dots up to any level are evenly spread.
 * `whereOf` gives the frame position the distance is measured at, or null.
 */
function throwDarts({ grid, sources, whereOf, levels = LEVELS }) {
  const dots = [];
  for (const level of levels) {
    const spacing = spacingForShade(level);
    for (const { draw, share } of sources) {
      const tries = Math.round(share * Math.max(50000, 2400000 / (spacing * spacing)));
      for (let attempt = 0; attempt < tries; attempt++) {
        const point = draw();
        const where = whereOf(point);
        if (!where || !grid.isFree(where[0], where[1], spacing)) continue;
        if (darkestTone(point) < level) continue;
        grid.add(where[0], where[1]);
        dots.push({ point, level });
      }
    }
  }
  return dots;
}

console.log(`${LEVELS.length} levels`);
// 1. Everything that shows on the baked loaf, spaced on the baked loaf.
const bakedGrid = new DotGrid();
const bakedPosition = (point) => {
  const spot = place(point, BAKED_SHAPE, 1, 1);
  return spot && spot.seen ? [spot.sx, spot.sy] : null;
};
const loafDots = throwDarts({
  grid: bakedGrid,
  sources: [
    { draw: randomSkinPoint, share: 1 },
    { draw: randomBloomPoint, share: 0.12 },
    { draw: randomFacePoint, share: 0.03 },
  ],
  whereOf: bakedPosition,
});
// 2. Skin that only the flat dough shows (its far rim), spaced on the dough.
const rawGrid = new DotGrid();
const rawPosition = (point) => {
  const spot = place(point, RAW_SHAPE, 0, 0);
  return spot && spot.seen ? [spot.sx, spot.sy] : null;
};
for (const { point } of loafDots) {
  const where = rawPosition(point);
  if (where) rawGrid.add(where[0], where[1]);
}
const rimDots = throwDarts({
  grid: rawGrid,
  sources: [{ draw: randomSkinPoint, share: 0.5 }],
  whereOf: (point) => (bakedPosition(point) ? null : rawPosition(point)),
});
// 3. The contact shadow on the board.
const boardDots = throwDarts({
  grid: new DotGrid(),
  sources: [{ draw: randomBoardPoint, share: 0.35 }],
  whereOf: (point) => [point.sx, point.sy],
});
console.log(`dots: loaf ${loafDots.length}, far rim ${rimDots.length}, board ${boardDots.length}`);

// ───────── each dot's path and the span it is drawn in ─────────
const TIME_STEPS = 254; // spans in steps of 1/254; 255 as an end means "to the end"
/** First and last moment the dot is drawn, as steps; null when never. */
function visibleSpan(point, level) {
  const lag = pointLag(point);
  let first = -1;
  let last = -1;
  for (let index = 0; index < SAMPLE_TIMES.length; index++) {
    const { shape, open, ear } = stateAt(SAMPLE_TIMES[index], lag);
    if (toneAt(point, shape, open, ear) < level) continue;
    if (first < 0) first = index;
    last = index;
  }
  if (first < 0) return null;
  const toStep = (index) => Math.round((index / (SAMPLE_TIMES.length - 1)) * TIME_STEPS);
  return {
    from: first === 0 ? 0 : toStep(first - 0.5),
    to: last === SAMPLE_TIMES.length - 1 ? 255 : toStep(last + 0.5),
  };
}

const RISE_UNIT = 0.65; // px per stored step
const OPEN_UNIT = 1;
const EAR_UNIT = 0.3;
const POSITION_UNIT = 1 / 64;
const records = [];
let dropped = 0;
for (const { point, level } of [...loafDots, ...rimDots, ...boardDots]) {
  const span = visibleSpan(point, level);
  if (!span) continue;
  let record;
  if (point.kind === 'board') {
    record = { x: point.sx, y: point.sy, rise: [0, 0], open: [0, 0], ear: [0, 0], lag: 0 };
  } else {
    // Four corners: dough, risen but shut, risen and open, baked.
    const dough = place(point, RAW_SHAPE, 0, 0);
    const risen = place(point, BAKED_SHAPE, 0, 0);
    const opened = place(point, BAKED_SHAPE, 1, 0);
    const baked = place(point, BAKED_SHAPE, 1, 1);
    if (!dough || !risen || !opened || !baked) {
      dropped += 1;
      continue;
    }
    record = {
      x: baked.sx,
      y: baked.sy,
      rise: [risen.sx - dough.sx, risen.sy - dough.sy],
      open: [opened.sx - risen.sx, opened.sy - risen.sy],
      ear: [baked.sx - opened.sx, baked.sy - opened.sy],
      lag: lagAt(point.x),
    };
  }
  const quantize = ([dx, dy], unit) => {
    const qx = Math.round(dx / unit);
    const qy = Math.round(dy / unit);
    if (Math.abs(qx) > 127 || Math.abs(qy) > 127)
      throw new Error(`offset out of range: ${dx} ${dy}`);
    return [qx, qy];
  };
  record.rise = quantize(record.rise, RISE_UNIT);
  record.open = quantize(record.open, OPEN_UNIT);
  record.ear = quantize(record.ear, EAR_UNIT);
  record.moves = record.open.some(Boolean) || record.ear.some(Boolean);
  record.from = span.from;
  record.to = span.to;
  record.lagStep = Math.round(record.lag * 255);
  if (record.x < 0 || record.y < 0 || record.x >= FRAME_W || record.y >= FRAME_H) {
    dropped += 1;
    continue;
  }
  records.push(record);
}
// The dots the score never moves come first; only the others carry open and ear offsets.
records.sort((first, second) => Number(first.moves) - Number(second.moves) || first.y - second.y);
const total = records.length;
const moving = records.filter((record) => record.moves).length;
console.log(`records: ${total} (${moving} at the score), dropped ${dropped}`);

// ───────── the file ─────────
// Header (little endian): 'LOAF', version, dots, dots at the score (the last
// ones), duration ms, frame w, frame h, then float32: dot radius, position
// unit, rise unit, open unit, ear unit, spread, and the three curves with
// CURVE_STEPS + 1 values each (rise, open, ear). Then, each padded to 4 bytes:
// uint16 x[], uint16 y[] (baked position), int8 rise x[], rise y[], uint8
// from[], to[], and for the dots at the score int8 open x[], open y[], ear
// x[], ear y[], uint8 lag[].
const curves = [riseAt, openAt, earAt].flatMap((curve) =>
  Array.from({ length: CURVE_STEPS + 1 }, (_, index) => curve(index / CURVE_STEPS)),
);
const headerInts = [0x46414f4c, 1, total, moving, DURATION_MS, FRAME_W, FRAME_H, CURVE_STEPS];
const headerFloats = [DOT_RADIUS, POSITION_UNIT, RISE_UNIT, OPEN_UNIT, EAR_UNIT, SPREAD, ...curves];
const padded = (bytes) => Math.ceil(bytes / 4) * 4;
const size =
  headerInts.length * 4 +
  headerFloats.length * 4 +
  2 * padded(total * 2) +
  4 * padded(total) +
  5 * padded(moving);
const file = new ArrayBuffer(size);
let offset = 0;
new Uint32Array(file, offset, headerInts.length).set(headerInts);
offset += headerInts.length * 4;
new Float32Array(file, offset, headerFloats.length).set(headerFloats);
offset += headerFloats.length * 4;
function writeColumn(ArrayType, count, valueOf, from = 0) {
  const column = new ArrayType(file, offset, count);
  for (let index = 0; index < count; index++) column[index] = valueOf(records[from + index]);
  offset += padded(count * ArrayType.BYTES_PER_ELEMENT);
}
writeColumn(Uint16Array, total, (record) => Math.round(record.x / POSITION_UNIT));
writeColumn(Uint16Array, total, (record) => Math.round(record.y / POSITION_UNIT));
writeColumn(Int8Array, total, (record) => record.rise[0]);
writeColumn(Int8Array, total, (record) => record.rise[1]);
writeColumn(Uint8Array, total, (record) => record.from);
writeColumn(Uint8Array, total, (record) => record.to);
const still = total - moving;
writeColumn(Int8Array, moving, (record) => record.open[0], still);
writeColumn(Int8Array, moving, (record) => record.open[1], still);
writeColumn(Int8Array, moving, (record) => record.ear[0], still);
writeColumn(Int8Array, moving, (record) => record.ear[1], still);
writeColumn(Uint8Array, moving, (record) => record.lagStep, still);
writeFileSync(join(OUT, 'loaf-oven-spring.bin'), Buffer.from(file));
console.log(`loaf-oven-spring.bin: ${size} bytes`);

// ───────── drawing, the way the page does it (src/lib/ovenSpringLoaf.ts) ─────────
function curveValue(curve, t) {
  const at = clamp(t) * CURVE_STEPS;
  const index = Math.min(CURVE_STEPS - 1, Math.floor(at));
  const values = curves.slice(curve * (CURVE_STEPS + 1), (curve + 1) * (CURVE_STEPS + 1));
  return values[index] + (values[index + 1] - values[index]) * (at - index);
}
/** Alpha layer of the frame at time t (0 … 1), `scale` layer px per frame px. */
function drawFrame(t, scale = 1) {
  const width = Math.round(FRAME_W * scale);
  const height = Math.round(FRAME_H * scale);
  const alpha = new Float32Array(width * height);
  const rise = curveValue(0, t);
  const open = curveValue(1, t);
  const ear = curveValue(2, t);
  const step = t >= 1 ? 255 : Math.floor(t * TIME_STEPS);
  const radius = DOT_RADIUS * scale;
  for (const record of records) {
    if (step < record.from || (record.to !== 255 && step >= record.to)) continue;
    let x = record.x - (1 - rise) * record.rise[0] * RISE_UNIT;
    let y = record.y - (1 - rise) * record.rise[1] * RISE_UNIT;
    if (record.moves) {
      const lag = record.lagStep / 255;
      const openHere = 1 - localProgress(open, lag);
      const earHere = 1 - localProgress(ear, lag);
      x -= openHere * record.open[0] * OPEN_UNIT + earHere * record.ear[0] * EAR_UNIT;
      y -= openHere * record.open[1] * OPEN_UNIT + earHere * record.ear[1] * EAR_UNIT;
    }
    const cx = x * scale;
    const cy = y * scale;
    const x0 = Math.max(0, Math.floor(cx - radius - 1));
    const x1 = Math.min(width - 1, Math.ceil(cx + radius + 1));
    const y0 = Math.max(0, Math.floor(cy - radius - 1));
    const y1 = Math.min(height - 1, Math.ceil(cy + radius + 1));
    for (let py = y0; py <= y1; py++) {
      for (let px = x0; px <= x1; px++) {
        const coverage = clamp(radius + 0.5 - Math.hypot(px + 0.5 - cx, py + 0.5 - cy));
        const index = py * width + px;
        if (coverage > alpha[index]) alpha[index] = coverage;
      }
    }
  }
  return { alpha, width, height };
}
function toRgba({ alpha, width, height }, background) {
  const rgba = Buffer.alloc(width * height * 4);
  for (let index = 0; index < alpha.length; index++) {
    const a = alpha[index];
    if (background) {
      for (let channel = 0; channel < 3; channel++)
        rgba[index * 4 + channel] = Math.round(background[channel] * (1 - a) + INK[channel] * a);
      rgba[index * 4 + 3] = 255;
    } else {
      rgba[index * 4] = INK[0];
      rgba[index * 4 + 1] = INK[1];
      rgba[index * 4 + 2] = INK[2];
      rgba[index * 4 + 3] = Math.round(a * 255);
    }
  }
  return rgba;
}

const bakedFrame = drawFrame(1);
await sharp(toRgba(bakedFrame), { raw: { width: FRAME_W, height: FRAME_H, channels: 4 } })
  .webp({ lossless: true, effort: 6 })
  .toFile(join(OUT, 'loaf-baked.webp'));
console.log('loaf-baked.webp written');

const stripAt = process.argv.indexOf('--strip');
if (stripAt > 0) {
  const times = (process.env.STRIP_TIMES ?? '0,0.15,0.28,0.38,0.46,0.54,0.62,0.72,0.85,1')
    .split(',')
    .map(Number);
  const scale = Number(process.env.STRIP_SCALE ?? 0.6);
  const columns = Number(process.env.STRIP_COLUMNS ?? 5);
  const frames = times.map((t) => drawFrame(t, scale));
  const { width, height } = frames[0];
  const rows = Math.ceil(frames.length / columns);
  await sharp({
    create: { width: width * columns, height: height * rows, channels: 4, background: '#bdbab4' },
  })
    .composite(
      frames.map((frame, index) => ({
        input: toRgba(frame, [189, 186, 180]),
        raw: { width, height, channels: 4 },
        left: (index % columns) * width,
        top: Math.floor(index / columns) * height,
      })),
    )
    .png()
    .toFile(process.argv[stripAt + 1]);
  console.log('strip written', times.join(' '));
}
