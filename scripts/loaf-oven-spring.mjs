// The home page's loaf and its oven spring: V-B (Valentin, 2026-12-22: "Ich
// nehme V-B, so wie er jetzt ist. Er ersetzt den echten Laib."). Made as one of
// two variants for the test page /aesthetik/laib/ (Valentin, 2026-12-22: "so
// natürlich wie möglich … bisschen unregelmäßig, der Schnitt am Anfang nicht
// ganz gerade, sondern mit leichter Rundung, kleine Mikrorisse beim
// Aufgehen"). Plan: docs/laib-plan.md, section "Varianten".
//
//   node scripts/loaf-oven-spring.mjs              writes the two site files (V-B)
//   node scripts/loaf-oven-spring.mjs a            writes V-A for the test page
//   node scripts/loaf-oven-spring.mjs b --strip F  also writes a frame strip to F (PNG)
//   node scripts/loaf-oven-spring.mjs --flat       writes only loaf-flat.webp (the 404)
//
// Site files (public/assets/):
//   loaf-oven-spring.bin  every dot of the drawing with its path, for
//                         src/lib/ovenSpringLoaf.ts
//   loaf-baked.webp       the baked loaf as a still (reduced motion, no script,
//                         link preview)
//   loaf-flat.webp        the same loaf as it comes out when it has not risen:
//                         low, spread, the score still shut, no ear (the 404
//                         page; Valentin, 2026-12-23: "einfach der Laib von der
//                         Startseite, wie er nicht aufgegangen ist")
// V-A, the other variant, stays on the test page only
// (src/aesthetik/laib/assets/loaf-a.bin and .webp).
//
// One model of a loaf, stippled with dots of one size; every dot is a point
// of the skin and moves with it (the method of the first loaf, in the git
// history of this file before V-B). What the variants added:
//   score    drawn by hand: an arc with a small hook where the blade went in;
//   rise     uneven: every dot rises with its own delay (one side is ahead),
//            and the baked loaf stands slightly lopsided;
//   open     the score does not open from its exact middle, nor evenly;
//   edge     the lower edge of the burst is torn: wavy, no dashed line;
//   cracks   micro cracks grow while the loaf rises. A crack is a thin row of
//            dots; it grows because each of its dots has its own first moment.
// V-A keeps shape, view and light of the first loaf. V-B follows
// src/assets/photos/mischbrot.jpg: rounder, turned so the score runs
// diagonally, the cap all floured, a dark rough burst, flour that cracks open
// on the wall as the skin stretches (also oval.jpg), a forked notch at the end.
//
// Nothing here runs in a build: the five files are committed.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

const VARIANTS = {
  a: {
    seed: 220223,
    elevation: 38,
    yaw: 0,
    pxPerCm: 33.6,
    centreX: 446,
    boardY: 339,
    boardTop: 280,
    raw: { length: 12.1, width: 9.6, height: 5.3, girth: 1.3 },
    baked: { length: 12.5, width: 10, height: 7.6, girth: 1.6 },
    scoreFrom: -10.5,
    scoreTo: 10.8,
    /**
     * The cut in the dough, plan cm. On the round top a cut that looks straight
     * from the camera runs from -2.7 in the middle to +0.8 at the ends; this one
     * is flatter, so it shows as an arc, with a slight S and a hook at the left.
     */
    scoreY: (along) =>
      -2.3 +
      1.75 * along * along +
      0.2 * along -
      0.3 * Math.sin(Math.PI * along) * (1 - along * along) +
      0.4 * Math.exp(-(((along + 0.93) / 0.1) ** 2)),
    bloomWidth: 5.3,
    capShare: 0.3,
    /** Where the score opens first (share of its length from the middle) and how unevenly. */
    openFrom: -0.22,
    openNoise: 0.3,
    flouredCap: false,
    flourLight: 0.6,
    darkBurst: false,
    crackle: 0,
  },
  b: {
    seed: 220224,
    elevation: 43,
    yaw: 17,
    pxPerCm: 31.6,
    centreX: 446,
    boardY: 332,
    boardTop: 250,
    raw: { length: 11.3, width: 10.1, height: 5.2, girth: 1.3 },
    baked: { length: 11.7, width: 10.5, height: 7.5, girth: 1.6 },
    scoreFrom: -9.9,
    scoreTo: 10.1,
    scoreY: (along) =>
      -1.9 +
      1.3 * along * along -
      0.3 * along +
      0.45 * Math.exp(-(((along + 0.92) / 0.11) ** 2)) -
      0.45 * Math.sin(1.7 * along) * (1 - along * along),
    bloomWidth: 5.9,
    capShare: 0.26,
    openFrom: 0.25,
    openNoise: 0.38,
    flouredCap: true,
    flourLight: 0.82,
    darkBurst: true,
    crackle: 1,
  },
};
const NAME = /^[ab]$/.test(process.argv[2] ?? '') ? process.argv[2] : 'b';
const V = VARIANTS[NAME];
/** V-B is the site's loaf; V-A lives on the test page only. */
const OUT = NAME === 'b' ? join(ROOT, 'public/assets') : join(ROOT, 'src/aesthetik/laib/assets');
const DOTS_FILE = NAME === 'b' ? 'loaf-oven-spring.bin' : `loaf-${NAME}.bin`;
const STILL_FILE = NAME === 'b' ? 'loaf-baked.webp' : `loaf-${NAME}.webp`;
mkdirSync(OUT, { recursive: true });

// ───────── frame and camera (cm; the frame of the site's loaf: 900 × 581) ─────────
const FRAME_W = 900;
const FRAME_H = 581;
const INK = [10, 10, 10]; // --ink
const DOT_RADIUS = 1.2;
const DURATION_MS = 7000;
// The stills keep 32 steps of coverage at the dots' edges: a third smaller, no visible difference.
const STILL_ALPHA_STEPS = 31;

const ELEVATION = (V.elevation * Math.PI) / 180;
const SIN_E = Math.sin(ELEVATION);
const COS_E = Math.cos(ELEVATION);
const YAW = (V.yaw * Math.PI) / 180;
const SIN_Y = Math.sin(YAW);
const COS_Y = Math.cos(YAW);
const PX_PER_CM = V.pxPerCm;
const CENTRE_X = V.centreX;
const BOARD_Y = V.boardY; // screen y of the point under the loaf's centre
const LIGHT = normalize([-0.72, -0.25, 0.6]); // from the upper left, slightly from the front
const RING_COUNT = 8;

const RAW = V.raw;
const BAKED = V.baked;
/** How lopsided the loaf stands: the dough a little, the baked loaf more. */
const RAW_TILT = 0.3;
function shapeAt(rise) {
  const mix = (key) => RAW[key] + (BAKED[key] - RAW[key]) * rise;
  return {
    length: mix('length'),
    width: mix('width'),
    height: mix('height'),
    girth: mix('girth'),
    tilt: RAW_TILT + (1 - RAW_TILT) * rise,
  };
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
const hash3 = (a, b, c) => hash2(Math.imul(a | 0, 73856093) ^ Math.imul(c | 0, 83492791), b);
/** Smooth 1D value noise in [0, 1]. */
function noise1(x, seed) {
  const cell = Math.floor(x);
  const t = x - cell;
  const a = hash2(cell, seed);
  const b = hash2(cell + 1, seed);
  return a + (b - a) * t * t * (3 - 2 * t);
}
/** Smooth 2D value noise in [0, 1]. */
function noise2(x, y, seed) {
  const cx = Math.floor(x);
  const cy = Math.floor(y);
  const tx = smooth(x - cx);
  const ty = smooth(y - cy);
  const corner = (dx, dy) => hash3(cx + dx, cy + dy, seed);
  const top = corner(0, 0) + (corner(1, 0) - corner(0, 0)) * tx;
  const bottom = corner(0, 1) + (corner(1, 1) - corner(0, 1)) * tx;
  return top + (bottom - top) * ty;
}

// ───────── the movements over time (t from 0 to 1) ─────────
// As on the site: rise 0.4–4.8 s, open 0.7–4.0, ear 3.5–5.5, brown 4.4–6.6,
// settle 4.9–7. New: a place rises on its own clock, `riseClock`.
const CURVE_STEPS = 64;
function riseAt(t) {
  const x = clamp((t - 0.05) / 0.63);
  const climb = (1 - Math.pow(1 - x, 2.4)) * smooth(x / 0.22);
  return 1.02 * climb - 0.02 * smooth((t - 0.7) / 0.3);
}
function openAt(t) {
  const x = clamp((t - 0.1) / 0.47);
  return 0.06 * smooth(x / 0.25) + 0.94 * (1 - Math.pow(1 - smooth((x - 0.1) / 0.9), 1.3));
}
function earAt(t) {
  return smooth((t - 0.5) / 0.29);
}
function brownAt(t) {
  return smooth((t - 0.63) / 0.31);
}
/** The score opens somewhere first; `lag` (0 there … 1 at the last place) holds a place back. */
const SPREAD = 0.55;
const localProgress = (progress, lag) => clamp(progress * (1 + SPREAD) - SPREAD * lag);
/**
 * The uneven rise: a place with rise lag 1 runs on a slower clock, t^(1 + RISE_WARP).
 * Both clocks meet at 0 and at 1; in between the slow side is up to half a second behind.
 */
const RISE_WARP = 0.34;
const riseClock = (t, riseLag) => Math.pow(clamp(t), 1 + RISE_WARP * riseLag);

// ───────── the score (cm of the baked loaf) ─────────
const SCORE_FROM = V.scoreFrom;
const SCORE_TO = V.scoreTo;
const SCORE_MID = (SCORE_FROM + SCORE_TO) / 2;
const SCORE_HALF = (SCORE_TO - SCORE_FROM) / 2;
const SLIT_WIDTH = 0.13; // the fresh cut
const BLOOM_WIDTH = V.bloomWidth; // the burst at its widest, across the loaf
const CAP_SHARE = V.capShare; // share of the burst the cap gives way to; the rest slides down in front
const SLIDE_POWER = 1.15; // how the slide fades away from the score
const EAR_HEIGHT = 1.5;
const EAR_REACH = 4; // how far behind its edge the cap is lifted
const BLOOM_BULGE = 0.3;

const alongScore = (x) => (x - SCORE_MID) / SCORE_HALF;
/** The burst is widest a little off the middle, and its two ends differ. */
function lensAt(x) {
  const along = alongScore(x);
  if (Math.abs(along) >= 1) return 0;
  const skewed = along + 0.13 * (1 - along * along);
  return Math.pow(Math.max(0, 1 - skewed * skewed), along < 0 ? 0.52 : 0.68);
}
/** How late a place of the score opens: 0 first … 1 last. Not from the exact middle, not evenly. */
function lagAt(x) {
  const along = alongScore(x - 0.6);
  const from = V.openFrom;
  const distance = (along - from) / (along < from ? 1 + from : 1 - from);
  const uneven = V.openNoise * (noise1(x * 0.42 + 3, 80) - 0.5) * (1 - distance * distance);
  return clamp(distance * distance + uneven);
}
const onScore = (x) => x > SCORE_FROM && x < SCORE_TO;
/** The torn lower edge: the burst is not equally wide along the cut. */
const tornEdge = (x) =>
  1 +
  0.16 * (noise1(x * 0.55, 81) - 0.5) +
  0.1 * (noise1(x * 1.7, 82) - 0.5) +
  0.05 * (noise1(x * 5.3, 83) - 0.5);
function bloomWidth(x, open) {
  const lens = lensAt(x);
  const slit = SLIT_WIDTH * Math.sqrt(lens);
  return slit + Math.max(0, BLOOM_WIDTH * lens * tornEdge(x) - slit) * open;
}
/** The cut in the dough: where both edges lie before the loaf opens. Drawn by hand. */
const scoreY = (x) => V.scoreY(alongScore(x)) + 0.07 * (noise1(x * 0.9, 84) - 0.5);
/** The upper edge of the opening: the ear's foot. */
const earY = (x, open) => scoreY(x) + CAP_SHARE * bloomWidth(x, open);
/** Height of the ear's edge: ragged along the cut. */
function earHeight(x, ear) {
  const ragged = 0.8 + 0.34 * noise1(x * 2.3, 3) + 0.14 * (noise1(x * 7.1, 4) - 0.5);
  return EAR_HEIGHT * lensAt(x) * ragged * ear;
}
/** Half width of the loaf's plan at x. */
const rimAt = (x) => BAKED.width * Math.sqrt(Math.max(0, 1 - (x / BAKED.length) ** 2));
/** How far the slide of the skin reaches: in front of the score, and behind it. */
const slideReach = (x) => 0.96 * (scoreY(x) + rimAt(x));
const retreatReach = (x) => 0.92 * (rimAt(x) - scoreY(x));
/** By how much the skin is pushed together across the score, `rest` 1 at the score … 0 where the slide ends. */
const squeezeOf = (shift, rest, reach) =>
  1 - (shift * SLIDE_POWER * Math.pow(rest, SLIDE_POWER - 1)) / reach;

/** When the score at x has opened to `value` (0 … 1), as t. */
function timeWhenOpen(x, value) {
  const lag = lagAt(x);
  for (let step = 0; step <= 400; step++) {
    if (localProgress(openAt(step / 400), lag) >= value) return step / 400;
  }
  return 1;
}

// ───────── a point of the drawing and where it is ─────────
// kind 'skin'  { x, y, upper }  plan position on the baked, unopened loaf (cm)
//      'bloom' { x, across }    across: 0 under the ear … 1 at the lower edge
//      'face'  { x, up }        the ear's cut face, up: 0 at its foot … 1 at the edge
//      'board' { sx, sy }       the contact shadow, fixed on the board
/** World cm (the loaf already turned by the yaw) to frame px. */
function project(x, y, z) {
  return [CENTRE_X + x * PX_PER_CM, BOARD_Y - (y * SIN_E + z * COS_E) * PX_PER_CM];
}
/** The lopsided loaf: its height varies over the plan (unit coordinates). The right side ends higher. */
const tiltAt = (ux, uy) =>
  0.055 * ux - 0.025 * uy + 0.05 * (noise2(ux * 1.6 + 5, uy * 1.6 + 5, 85) - 0.5);
/** How late a place rises: 0 ahead (the right, where the shadow falls) … 1 behind. */
function riseLagAt(ux, uy) {
  return clamp(0.5 - 0.62 * ux + 0.12 * uy + 0.36 * (noise2(ux * 1.3, uy * 1.3, 86) - 0.5));
}

/** Plan position of a point on the unopened loaf, for the rise lag. */
function planOf(point) {
  if (point.kind === 'skin') return [point.x, point.y];
  return [point.x, scoreY(point.x)];
}
function pointRiseLag(point) {
  if (point.kind === 'board') return 0;
  if (point.riseLag === undefined) {
    const [x, y] = planOf(point);
    const ux = x / BAKED.length;
    const uy = y / BAKED.width;
    // The foot keeps the common clock: the shadow on the board is cut to it.
    const uz = point.upper === false ? 0 : Math.sqrt(Math.max(0, 1 - ux * ux - uy * uy));
    point.riseLag = riseLagAt(ux, uy) * smooth(uz / 0.5);
  }
  return point.riseLag;
}

/** Where a point is for a shape and local open/ear values, or null when it is not on the visible skin. */
function place(point, shape, open, ear) {
  if (point.kind === 'board') return { sx: point.sx, sy: point.sy };
  const { x } = point;
  let y;
  let lift = 0;
  let upper = true;
  let squeeze = 1; // how much closer the dots lie than on the baked loaf (above 1: further apart)
  if (point.kind === 'skin') {
    y = point.y;
    upper = point.upper;
    if (upper && onScore(x)) {
      const below = scoreY(x) - y;
      if (below >= 0) {
        const reach = slideReach(x);
        if (below < reach) {
          const rest = 1 - below / reach;
          const share = 1 - CAP_SHARE;
          y -= share * bloomWidth(x, open) * Math.pow(rest, SLIDE_POWER);
          squeeze =
            squeezeOf(share * bloomWidth(x, open), rest, reach) /
            squeezeOf(share * bloomWidth(x, 1), rest, reach);
        }
      } else {
        const behind = -below;
        const reach = retreatReach(x);
        if (behind < reach) {
          const rest = 1 - behind / reach;
          y += CAP_SHARE * bloomWidth(x, open) * Math.pow(rest, SLIDE_POWER);
          squeeze =
            squeezeOf(CAP_SHARE * bloomWidth(x, open), rest, reach) /
            squeezeOf(CAP_SHARE * bloomWidth(x, 1), rest, reach);
        }
        if (behind < EAR_REACH) lift = earHeight(x, ear) * Math.pow(1 - behind / EAR_REACH, 1.4);
      }
    }
  } else if (point.kind === 'bloom') {
    const width = bloomWidth(x, open);
    y = earY(x, open) - point.across * width;
    lift = BLOOM_BULGE * open * lensAt(x) * Math.pow(Math.sin(Math.PI * point.across), 0.7);
    squeeze = width / bloomWidth(x, 1);
  } else {
    y = earY(x, open);
    lift = point.up * earHeight(x, ear);
    squeeze = ear;
  }
  const ux = x / BAKED.length;
  const uy = y / BAKED.width;
  const rest = 1 - ux * ux - uy * uy;
  if (rest < 0) return null;
  const uz = (upper ? 1 : -1) * Math.sqrt(rest);
  const height = shape.height * (1 + shape.tilt * tiltAt(ux, uy));
  const own = normalize([ux / shape.length, uy / shape.width, uz / height]);
  const lx = shape.length * ux + lift * own[0];
  const ly = shape.width * uy + lift * own[1];
  const wz = shape.girth + height * uz + lift * own[2];
  // The loaf is turned on the board.
  const normal = [own[0] * COS_Y - own[1] * SIN_Y, own[0] * SIN_Y + own[1] * COS_Y, own[2]];
  const [sx, sy] = project(lx * COS_Y - ly * SIN_Y, lx * SIN_Y + ly * COS_Y, wz);
  const facing = normal[1] * -COS_E + normal[2] * SIN_E;
  return { sx, sy, normal, z: wz, uz, facing, squeeze, seen: facing > 0.015 && wz >= 0 };
}

// ───────── cracks: thin lines that grow ─────────
/**
 * A sheet of cracks over a rectangle of some surface coordinates (cm): per
 * cell how dark the crack is there and from when (t) it shows.
 */
class CrackSheet {
  constructor(x0, x1, y0, y1, cell = 0.03) {
    Object.assign(this, { x0, y0, cell });
    this.columns = Math.ceil((x1 - x0) / cell);
    this.rows = Math.ceil((y1 - y0) / cell);
    this.strength = new Float32Array(this.columns * this.rows);
    this.birth = new Float32Array(this.columns * this.rows).fill(2);
  }
  /** One piece of a crack from a to b, `halfWidth` cm wide, showing from `birthA` (at a) to `birthB`. */
  stroke(ax, ay, bx, by, halfWidth, birthA, birthB, strength) {
    const reach = halfWidth + this.cell;
    const fromColumn = Math.max(0, Math.floor((Math.min(ax, bx) - reach - this.x0) / this.cell));
    const toColumn = Math.min(
      this.columns - 1,
      Math.ceil((Math.max(ax, bx) + reach - this.x0) / this.cell),
    );
    const fromRow = Math.max(0, Math.floor((Math.min(ay, by) - reach - this.y0) / this.cell));
    const toRow = Math.min(
      this.rows - 1,
      Math.ceil((Math.max(ay, by) + reach - this.y0) / this.cell),
    );
    const dx = bx - ax;
    const dy = by - ay;
    const lengthSquared = dx * dx + dy * dy || 1e-9;
    for (let row = fromRow; row <= toRow; row++) {
      for (let column = fromColumn; column <= toColumn; column++) {
        const px = this.x0 + (column + 0.5) * this.cell;
        const py = this.y0 + (row + 0.5) * this.cell;
        const at = clamp(((px - ax) * dx + (py - ay) * dy) / lengthSquared);
        const distance = Math.hypot(px - ax - at * dx, py - ay - at * dy);
        if (distance >= halfWidth) continue;
        const value = strength * Math.sqrt(1 - (distance / halfWidth) ** 2);
        const index = row * this.columns + column;
        if (value <= this.strength[index]) continue;
        this.strength[index] = value;
        this.birth[index] = Math.min(this.birth[index], birthA + (birthB - birthA) * at);
      }
    }
  }
  /** How dark the cracks are at a place at time t. */
  toneAt(x, y, t) {
    const column = Math.floor((x - this.x0) / this.cell);
    const row = Math.floor((y - this.y0) / this.cell);
    if (column < 0 || row < 0 || column >= this.columns || row >= this.rows) return 0;
    const index = row * this.columns + column;
    const strength = this.strength[index];
    return strength ? strength * smooth((t - this.birth[index]) / 0.035) : 0;
  }
}

const crackRandom = randomSource(V.seed + 7);
/**
 * Lets a crack run: it wanders, thins out towards its tip, may fork, and
 * breaks off (`gaps`: share of its length left out). It grows from its root:
 * every piece shows a little later than the one before.
 */
function growCrack(sheet, crack) {
  const {
    length,
    halfWidth,
    strength = 0.92,
    wander = 0.5,
    forks = 0.5, // per cm
    growth = 0.035, // t per cm
    gaps = 0,
    inside = () => true,
    depth = 0,
  } = crack;
  let { x, y, angle, birth } = crack;
  const STEP = 0.07;
  let gapLeft = 0;
  for (let run = 0; run < length; run += STEP) {
    angle += wander * (crackRandom() - 0.5) * 0.7;
    const nextX = x + Math.cos(angle) * STEP;
    const nextY = y + Math.sin(angle) * STEP;
    if (!inside(nextX, nextY)) return;
    const taper = Math.pow(1 - run / length, 0.6);
    const nextBirth = birth + growth * STEP;
    if (gapLeft > 0) gapLeft -= STEP;
    else {
      sheet.stroke(
        x,
        y,
        nextX,
        nextY,
        halfWidth * (0.45 + 0.55 * taper),
        birth,
        nextBirth,
        strength,
      );
      if (crackRandom() < gaps * STEP * 2.2) gapLeft = 0.1 + 0.35 * crackRandom();
    }
    if (depth < 2 && run > 0.15 && crackRandom() < forks * STEP) {
      const side = crackRandom() < 0.5 ? -1 : 1;
      growCrack(sheet, {
        ...crack,
        x: nextX,
        y: nextY,
        angle: angle + side * (0.45 + 0.6 * crackRandom()),
        length: (length - run) * (0.3 + 0.4 * crackRandom()),
        halfWidth: halfWidth * 0.8,
        birth: nextBirth,
        depth: depth + 1,
      });
    }
    x = nextX;
    y = nextY;
    birth = nextBirth;
  }
}

/** Cracks of the skin, in plan cm of the unopened loaf: they move with the skin. */
const skinCracks = new CrackSheet(-BAKED.length, BAKED.length, -BAKED.width, BAKED.width);
/** Marks on the torn surface, in cm along the cut and across the burst at its widest. */
const burstMarks = new CrackSheet(SCORE_FROM, SCORE_TO, 0, BLOOM_WIDTH * 1.25);
const insideLoaf = (x, y) => (x / BAKED.length) ** 2 + (y / BAKED.width) ** 2 < 0.94;
const between = (low, high) => low + (high - low) * crackRandom();
{
  // 1. Small tears at the lower lip of the burst, running down into the skin.
  const tears = V.flouredCap ? 6 : 9;
  for (let index = 0; index < tears; index++) {
    const x = SCORE_FROM + ((index + between(0.15, 0.85)) / tears) * (SCORE_TO - SCORE_FROM) * 0.9;
    if (lensAt(x) < 0.3) continue;
    growCrack(skinCracks, {
      x,
      y: scoreY(x) - 0.02,
      angle: -Math.PI / 2 + between(-0.6, 0.6),
      length: between(0.3, V.flouredCap ? 1.5 : 1.0),
      halfWidth: 0.05,
      forks: V.flouredCap ? 1.1 : 0.6,
      birth: timeWhenOpen(x, between(0.2, 0.75)),
      inside: (cx, cy) => insideLoaf(cx, cy) && cy < scoreY(cx),
    });
  }
  // 2. Where the cut ends the skin tears on a little, forked.
  for (const [x, direction] of [
    [SCORE_FROM + 0.1, Math.PI],
    [SCORE_TO - 0.1, 0],
  ]) {
    const notch = V.flouredCap && direction === 0; // mischbrot.jpg: the notch into the floured rim
    growCrack(skinCracks, {
      x,
      y: scoreY(x),
      angle: direction + (notch ? -0.75 : between(-0.3, 0.3)),
      length: notch ? 2.3 : between(0.8, 1.3),
      halfWidth: notch ? 0.075 : 0.05,
      wander: 0.6,
      forks: notch ? 1.0 : 0.9,
      growth: 0.05,
      birth: timeWhenOpen(x, 0.5),
      inside: insideLoaf,
    });
  }
  // 3. One hairline crack in the wall (as on weizenbrot.jpg, on the right), late in the rise.
  for (const [ux, uy, birth] of [[0.36, -0.73, 0.4]]) {
    growCrack(skinCracks, {
      x: ux * BAKED.length,
      y: uy * BAKED.width,
      angle: -Math.PI / 2 + between(-0.3, 0.3),
      length: between(1.1, 1.4),
      halfWidth: 0.036,
      strength: 0.75,
      wander: 0.9,
      forks: 0.45,
      growth: 0.1,
      birth,
      inside: insideLoaf,
    });
  }

  // The torn surface.
  const acrossMax = BLOOM_WIDTH;
  const onBurst = (x, across) =>
    x > SCORE_FROM && x < SCORE_TO && across > 0.2 && across < acrossMax;
  if (V.darkBurst) {
    // Cross tears: the rough surface rips again as it is pulled wide.
    for (let index = 0; index < 16; index++) {
      const x = between(SCORE_FROM + 2, SCORE_TO - 2);
      growCrack(burstMarks, {
        x,
        y: between(0.2, 0.9) * acrossMax,
        angle:
          (crackRandom() < 0.5 ? 1 : -1) * between(0.25, 1.1) + (crackRandom() < 0.5 ? Math.PI : 0),
        length: between(0.8, 2.6),
        halfWidth: 0.06,
        strength: 0.95,
        wander: 0.7,
        forks: 1.0,
        growth: 0.04,
        birth: timeWhenOpen(x, between(0.35, 0.95)),
        inside: onBurst,
      });
    }
  } else {
    // Strata along the cut, as today, but each wanders, forks and breaks off.
    const strata = 6;
    for (let line = 0; line < strata; line++) {
      for (const direction of [0, Math.PI]) {
        const x = between(-3, 3) + SCORE_MID;
        growCrack(burstMarks, {
          x,
          y: (0.2 + (0.68 / (strata - 1)) * line + between(-0.03, 0.03)) * acrossMax,
          angle: direction + between(-0.05, 0.05),
          length: between(6, 10),
          halfWidth: 0.07,
          strength: 0.42,
          wander: 0.09,
          forks: 0.1,
          growth: 0.012,
          gaps: 0.55,
          birth: timeWhenOpen(x, between(0.4, 0.7)),
          inside: onBurst,
        });
      }
    }
  }
}

/**
 * Flour that cracks open (oval.jpg and mischbrot.jpg, near the foot): cells on
 * the skin, in unit-sphere coordinates so that they do not stretch on the wall.
 * Returns the gap to the nearest cell border (cm), a number per border and one per cell.
 */
const CRACKLE_CELL = 1.05; // cm
function crackleAt(ux, uy, uz) {
  // Bent a little, so the cells are no clean honeycomb.
  const bend = (seed) => 0.55 * (noise2(ux * 4.1 + seed, uy * 4.1 - seed, 94) - 0.5);
  const px = (ux * BAKED.length) / CRACKLE_CELL + bend(1);
  const py = (uy * BAKED.width) / CRACKLE_CELL + bend(7);
  const pz = (uz * BAKED.height) / CRACKLE_CELL + bend(13);
  const cx = Math.floor(px);
  const cy = Math.floor(py);
  const cz = Math.floor(pz);
  let nearest = 9;
  let second = 9;
  let nearestId = 0;
  let secondId = 0;
  for (let dz = -1; dz <= 1; dz++) {
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const gx = cx + dx;
        const gy = cy + dy;
        const gz = cz + dz;
        const id = hash3(gx, gy, gz * 7 + 1);
        const distance = Math.hypot(
          gx + hash3(gx, gy, gz * 7 + 2) - px,
          gy + hash3(gx, gy, gz * 7 + 3) - py,
          gz + hash3(gx, gy, gz * 7 + 4) - pz,
        );
        if (distance < nearest) {
          second = nearest;
          secondId = nearestId;
          nearest = distance;
          nearestId = id;
        } else if (distance < second) {
          second = distance;
          secondId = id;
        }
      }
    }
  }
  return {
    gap: ((second - nearest) * CRACKLE_CELL) / 2,
    border: (nearestId + secondId) % 1,
    // Not every border cracks.
    open: (nearestId * secondId * 977) % 1 > 0.38,
    cell: nearestId,
  };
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
/**
 * How much of the all-white cap behind the cut there is. The risen loaf has
 * it (1); the loaf that did not rise has none (0): its score never opened, so
 * the rings of the basket run over the whole top (Valentin, 2026-12-23: "Die
 * Mehlringe sind aber nur unterhalb des Schnitts").
 */
let capFlour = 1;
/** The flour on a skin point and how thick it lies (thick flour is what cracks). */
function flourOf(point) {
  if (point.flour !== undefined) return point.flour;
  const { x, y } = point;
  let flour = flourBand(x, y);
  if (V.flouredCap) {
    // mischbrot.jpg: the cap behind the cut is white all over, brushed in streaks;
    // on the wall the rings of the basket are broad.
    const radius = Math.hypot(x / BAKED.length, y / BAKED.width);
    const behind = y - scoreY(clamp(x, SCORE_FROM, SCORE_TO));
    const cap = capFlour * smooth(behind / 0.5) * smooth((0.99 - radius) / 0.05);
    const streaks = 0.72 + 0.28 * noise2(x * 0.5 + y * 0.25, y * 1.9, 87);
    const patchy = smooth((noise2(x * 0.33, y * 0.33, 88) - 0.2) / 0.25);
    const { turns } = ringPhase(x, y);
    const broad = smooth((0.5 + 0.5 * Math.cos(2 * Math.PI * turns) - 0.3) / 0.3);
    // The tear pushes flour up along its lower lip: a white rim.
    const lip =
      onScore(x) && behind < 0 ? (1 - smooth(-behind / 1.1)) * Math.pow(lensAt(x), 0.4) : 0;
    flour = Math.max(
      cap * streaks * (0.55 + 0.45 * patchy),
      (1 - cap) * Math.max(broad, 0.9 * lip) * smooth((0.97 - radius) / 0.06),
    );
  }
  point.flour = flour;
  return flour;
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
  // Ray in world cm, turned back into the loaf's own axes.
  const wx = u;
  const wy = v * SIN_E;
  const ox = (wx * COS_Y + wy * SIN_Y) / shape.length;
  const oy = (-wx * SIN_Y + wy * COS_Y) / shape.width;
  const oz = (v * COS_E - shape.girth) / shape.height;
  const dx = (COS_E * SIN_Y) / shape.length;
  const dy = (COS_E * COS_Y) / shape.width;
  const dz = -SIN_E / shape.height;
  const a = dx * dx + dy * dy + dz * dz;
  const b = 2 * (ox * dx + oy * dy + oz * dz);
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
  const tall = (shape.height + shape.girth) / (BAKED.height + BAKED.girth);
  const wx = (sx - CENTRE_X) / PX_PER_CM - 0.9 * tall;
  const wy = v * SIN_E + (v * COS_E * COS_E) / SIN_E + 1.0 * tall;
  const dx = (wx * COS_Y + wy * SIN_Y) / (shape.length * 0.975);
  const dy = (-wx * SIN_Y + wy * COS_Y) / (shape.width * 0.985);
  const distance = Math.hypot(dx, dy);
  if (distance >= 1) return 0;
  // No loose dots around it: the shadow ends at an edge.
  const shade = 0.95 * smooth((1 - distance) / 0.04);
  return shade < 0.3 ? 0 : shade;
}

/**
 * How dark the drawing is at a point, already divided by how much closer the
 * dots lie there than on the baked loaf (so a dot's threshold can be compared
 * with it directly). 0 when the point is not seen. `state`: the shape of the
 * moment, local open and ear, `brown` 0 … 1 (more dots, nothing else) and t.
 */
function toneAt(point, { shape, open, ear, brown, rise, t }) {
  if (point.kind === 'board') return boardShade(point.sx, point.sy, shape);
  const spot = place(point, shape, open, ear);
  if (!spot || !spot.seen) return 0;
  const lens = lensAt(point.x);
  // The edge chars first, the band under it follows.
  const edgeBrown = smooth(brown * 2.2);
  const bandBrown = smooth(brown * 1.5 - 0.45);
  if (point.kind === 'face') {
    // The ear's cut face: torn and light when it folds up, then brown; fibres run up it.
    const fibre = 0.78 + 0.3 * noise1(point.x * 9.3, 60) * noise1(point.x * 2.1 + point.up * 3, 61);
    const band = 0.3 + (0.8 * fibre - 0.3) * bandBrown;
    const edge = point.up > 0.74 ? 0.3 + 0.66 * edgeBrown : 0;
    return Math.min(0.96, Math.max(band, edge)) * spot.squeeze;
  }
  if (point.kind === 'bloom') {
    const depth = point.across * bloomWidth(point.x, open);
    // The cut itself; once the loaf is open, the uneven line under the ear (as on the site).
    const uneven = smooth(open * 3);
    const swell = 0.35 + 1.5 * noise1(point.x * 1.3, 70) * noise1(point.x * 3.1 + 2, 71);
    const gap = Math.max(
      smooth((0.34 - noise1(point.x * 0.9 + 4, 72)) / 0.14),
      smooth((0.22 - noise1(point.x * 2.9, 73)) / 0.22),
    );
    const lineWidth = 1 + uneven * (swell * 1.4 * (1 - 0.85 * gap) - 1);
    const lineTone = 1 - uneven * (0.6 * gap + 0.1 * (1 - gap) * noise1(point.x * 8.7, 74));
    const cut = 0.95 * lineTone * (1 - smooth((depth - 0.07 * lineWidth) / (0.1 * lineWidth)));
    // The shade under the ear: wider as the ear lifts, deeper as it browns.
    const crevice = (0.12 + 0.42 * ear * Math.sqrt(lens)) * lineWidth;
    const shade =
      (0.5 + 0.45 * bandBrown) *
      lineTone *
      ear *
      (1 - smooth((depth - 0.6 * crevice) / (0.8 * crevice)));
    const body = bodyShade(spot.normal, spot.z, spot.facing);
    const acrossCm = point.across * BLOOM_WIDTH;
    const marks = burstMarks.toneAt(point.x, acrossCm, t) * Math.sqrt(lens);
    let torn;
    if (V.darkBurst) {
      // mischbrot.jpg: the burst is the dark, rough part: mottled, blistered, and it rips again.
      const mottle =
        noise2(point.x * 1.3, acrossCm * 1.9, 90) * 0.5 +
        noise2(point.x * 4.3, acrossCm * 5.1, 91) * 0.5;
      const rough = 0.2 + 0.42 * smooth((mottle - 0.3) / 0.45);
      // It browns late, like the ear: light and torn first.
      const baked = 0.45 + 0.55 * smooth(brown * 1.3 + 0.15 * open);
      torn = Math.min(0.9, (rough + 0.32 * body) * baked);
    } else {
      // Lighter than the crust.
      torn = 0.03 + 0.38 * body;
    }
    return Math.max(cut, shade, torn, marks) * spot.squeeze;
  }
  let shade = bodyShade(spot.normal, spot.z, spot.facing);
  if (point.upper) {
    const flour = flourOf(point);
    shade *= 1 - V.flourLight * flour;
    if (V.flouredCap) {
      // Under so much flour the form still has to close.
      shade += 0.16 * flour * Math.pow(1 - clamp(spot.facing), 3);
      shade = Math.max(shade, 0.035 * flour);
    }
    if (V.crackle && flour > 0.3) {
      // The flour cracks where the skin stretches most: on the wall and at the cap's rim.
      if (point.crackle === undefined) {
        const ux = point.x / BAKED.length;
        const uy = point.y / BAKED.width;
        const uz = Math.sqrt(Math.max(0, 1 - ux * ux - uy * uy));
        const zone =
          smooth((0.62 - uz) / 0.25) *
            smooth((noise2(point.x * 0.3 + 9, point.y * 0.3, 92) - 0.12) / 0.3) +
          // On top only behind the cut: the white rim of the lip stays whole.
          0.8 *
            smooth((uz - 0.55) / 0.2) *
            smooth((point.y - scoreY(clamp(point.x, SCORE_FROM, SCORE_TO))) / 0.6) *
            smooth((noise2(point.x * 0.24, point.y * 0.24 + 4, 93) - 0.5) / 0.2);
        point.crackle = { ...crackleAt(ux, uy, uz), zone: clamp(zone) };
      }
      const { gap, border, cell, zone, open: cracks } = point.crackle;
      if (zone > 0 && cracks) {
        // Each border opens at its own moment of the rise and then widens.
        const birth = 0.1 + 0.42 * border;
        const grown = smooth((t - birth) / 0.22) * (0.4 + 0.6 * rise);
        const width = (0.03 + 0.05 * cell) * zone * grown;
        if (gap < width) {
          const crack = 0.86 * Math.sqrt(1 - gap / width) * smooth(flour / 0.5);
          shade = Math.max(shade, crack * smooth(grown * 3));
        }
      }
    }
    shade = Math.max(shade, skinCracks.toneAt(point.x, point.y, t));
  }
  if (point.upper && onScore(point.x)) {
    const below = scoreY(point.x) - point.y;
    if (below < 0) {
      // The lifted cap leans away from the light; its very edge chars.
      const behind = -below;
      shade += 0.12 * ear * lens * smooth(behind / 0.5) * (1 - smooth((behind - 0.5) / 1.9));
      if (behind < 0.3) {
        const ragged = 0.55 + 0.45 * noise1(point.x * 4.3, 6);
        const charred = behind < 0.3 * ragged ? 0.94 : 0;
        shade = Math.max(shade, charred * edgeBrown * Math.pow(lens, 0.3));
      }
    } else if (below < 1.2) {
      // The torn lower edge of the skin: a line of uneven weight, never dashed,
      // and under it the rolled lip in a little shade.
      const torn = smooth(open * 5) * Math.pow(lens, 0.3);
      shade += 0.14 * torn * (1 - smooth(below / 1.2));
      const weight = noise1(point.x * 1.9, 5) * noise1(point.x * 0.7 + 3, 7);
      const lineWidth = 0.1 + 0.62 * weight;
      if (below < lineWidth) {
        const firm = 0.5 + 0.45 * smooth((weight - 0.12) / 0.2);
        shade = Math.max(shade, firm * torn * Math.sqrt(1 - below / lineWidth));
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
function stateAt(t, lag, riseLag) {
  const rise = riseAt(riseClock(t, riseLag));
  return {
    shape: shapeAt(rise),
    open: localProgress(openAt(t), lag),
    ear: localProgress(earAt(t), lag),
    brown: brownAt(t),
    rise,
    t,
  };
}
const pointLag = (point) => (point.kind === 'board' ? 0 : lagAt(point.x));
/** The darkest the point ever gets over the bake. */
function darkestTone(point) {
  const lag = pointLag(point);
  const riseLag = pointRiseLag(point);
  let darkest = 0;
  for (let index = 0; index < SAMPLE_TIMES.length; index += 6) {
    darkest = Math.max(darkest, toneAt(point, stateAt(SAMPLE_TIMES[index], lag, riseLag)));
  }
  return darkest;
}

const random = randomSource(V.seed);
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
  sy: V.boardTop + (FRAME_H - V.boardTop) * random(),
});

/**
 * Throws darts level by level: a dot of a level keeps the level's distance
 * to every dot before it, so the dots up to any level are evenly spread.
 * `whereOf` gives the frame position the distance is measured at, or null;
 * `toneOf` how dark the drawing gets at a point.
 */
function throwDarts({ grid, sources, whereOf, levels = LEVELS, toneOf = darkestTone }) {
  const dots = [];
  for (const level of levels) {
    const spacing = spacingForShade(level);
    for (const { draw, share } of sources) {
      const tries = Math.round(share * Math.max(50000, 2400000 / (spacing * spacing)));
      for (let attempt = 0; attempt < tries; attempt++) {
        const point = draw();
        const where = whereOf(point);
        if (!where || !grid.isFree(where[0], where[1], spacing)) continue;
        if (toneOf(point) < level) continue;
        grid.add(where[0], where[1]);
        dots.push({ point, level });
      }
    }
  }
  return dots;
}

console.log(`variant ${NAME}: ${LEVELS.length} levels`);

// ───────── the loaf that did not rise (404) ─────────
// The same model in one state of its own, not a moment of the bake: the dough
// has spread instead of rising (lower and wider than it went in), the score
// has hardly opened and nothing lifted an ear, but the crust is baked. Its
// dots are thrown for this state alone; nothing moves.
if (process.argv.includes('--flat')) {
  capFlour = 0;
  const FLAT_SHAPE = { length: 12.3, width: 10.8, height: 3.7, girth: 1.05, tilt: RAW_TILT };
  const FLAT_STATE = { shape: FLAT_SHAPE, open: 0.05, ear: 0, brown: 1, rise: 0, t: 0.12 };
  const FLAT_MARGIN = 6; // px of paper round the drawing
  const FLAT_DARKER = 1.3;
  const flatPosition = (point) => {
    const spot = place(point, FLAT_SHAPE, FLAT_STATE.open, FLAT_STATE.ear);
    return spot && spot.seen ? [spot.sx, spot.sy] : null;
  };
  // `toneAt` is divided by how much closer the dots lie than on the baked loaf; these dots lie here.
  const flatTone = (point) => {
    const tone = toneAt(point, FLAT_STATE);
    if (point.kind === 'board' || tone === 0) return tone;
    // So flat a loaf lies almost all in the light: a little darker, or it is no body.
    const { squeeze } = place(point, FLAT_SHAPE, FLAT_STATE.open, FLAT_STATE.ear);
    return Math.min(0.96, (FLAT_DARKER * tone) / squeeze);
  };
  const flatDots = [
    ...throwDarts({
      grid: new DotGrid(),
      sources: [
        { draw: randomSkinPoint, share: 1 },
        { draw: randomBloomPoint, share: 0.1 },
      ],
      whereOf: flatPosition,
      toneOf: flatTone,
    }),
    ...throwDarts({
      grid: new DotGrid(),
      sources: [{ draw: randomBoardPoint, share: 0.35 }],
      whereOf: (point) => [point.sx, point.sy],
      toneOf: flatTone,
    }),
  ].map(({ point }) => (point.kind === 'board' ? [point.sx, point.sy] : flatPosition(point)));
  const reach = DOT_RADIUS + FLAT_MARGIN;
  const left = Math.floor(Math.min(...flatDots.map(([x]) => x)) - reach);
  const top = Math.floor(Math.min(...flatDots.map(([, y]) => y)) - reach);
  const width = Math.ceil(Math.max(...flatDots.map(([x]) => x)) + reach) - left;
  const height = Math.ceil(Math.max(...flatDots.map(([, y]) => y)) + reach) - top;
  const alpha = new Float32Array(width * height);
  for (const [x, y] of flatDots) stampDot(alpha, width, height, x - left, y - top, DOT_RADIUS);
  alpha.forEach((value, index) => {
    alpha[index] = Math.round(value * STILL_ALPHA_STEPS) / STILL_ALPHA_STEPS;
  });
  await sharp(toRgba({ alpha, width, height }), { raw: { width, height, channels: 4 } })
    .webp({ lossless: true, effort: 6 })
    .toFile(join(OUT, 'loaf-flat.webp'));
  console.log(`loaf-flat.webp written: ${flatDots.length} dots, ${width} x ${height} px`);
  process.exit(0);
}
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
    { draw: randomBloomPoint, share: V.darkBurst ? 0.3 : 0.2 },
    { draw: randomFacePoint, share: 0.05 },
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
  const riseLag = pointRiseLag(point);
  let first = -1;
  let last = -1;
  for (let index = 0; index < SAMPLE_TIMES.length; index++) {
    if (toneAt(point, stateAt(SAMPLE_TIMES[index], lag, riseLag)) < level) continue;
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
const OPEN_UNIT = 1.25;
const EAR_UNIT = 0.5;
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
  // 0 board (never moves), 1 skin the score does not move, 2 skin that only
  // slides straight down the frame, 3 everything else at the score.
  record.tier =
    point.kind === 'board'
      ? 0
      : record.ear.some(Boolean) || record.open[0] !== 0
        ? 3
        : record.open[1] !== 0
          ? 2
          : 1;
  record.moves = record.tier >= 2;
  record.from = span.from;
  record.to = span.to;
  record.lagStep = Math.round(record.lag * 255);
  record.riseLagStep = Math.round(pointRiseLag(point) * 255);
  if (record.x < 0 || record.y < 0 || record.x >= FRAME_W || record.y >= FRAME_H) {
    dropped += 1;
    continue;
  }
  records.push(record);
}
// Sorted by tier: each tier stores only what its dots need. Within a tier the
// dots that are drawn all through the bake come first; they store no span.
for (const record of records) record.always = record.from === 0 && record.to === 255;
records.sort(
  (first, second) =>
    first.tier - second.tier || Number(second.always) - Number(first.always) || first.y - second.y,
);
const total = records.length;
const tierCounts = [0, 1, 2, 3].map(
  (tier) => records.filter((record) => record.tier === tier).length,
);
const [boardCount, , slideCount, fullCount] = tierCounts;
const alwaysCounts = [0, 1, 2, 3].map(
  (tier) => records.filter((record) => record.tier === tier && record.always).length,
);
const spanned = records.filter((record) => !record.always);
console.log(
  `records: ${total} (board, still, sliding, ear and burst: ${tierCounts}), dropped ${dropped}`,
);

// ───────── the file ─────────
// As the site's file (scripts/loaf-oven-spring.mjs), with version 3 and two
// additions: a sixth float, the rise warp, and one more column at the end,
// uint8 rise lag[] for all dots but the board.
const curves = [riseAt, openAt, earAt].flatMap((curve) =>
  Array.from({ length: CURVE_STEPS + 1 }, (_, index) => curve(index / CURVE_STEPS)),
);
const headerInts = [
  0x46414f4c,
  3,
  total,
  boardCount,
  slideCount,
  fullCount,
  DURATION_MS,
  FRAME_W,
  FRAME_H,
  CURVE_STEPS,
  ...alwaysCounts,
];
const headerFloats = [DOT_RADIUS, RISE_UNIT, OPEN_UNIT, EAR_UNIT, SPREAD, RISE_WARP, ...curves];
const padded = (bytes) => Math.ceil(bytes / 4) * 4;
const risingCount = total - boardCount;
const movingCount = slideCount + fullCount;
const size =
  headerInts.length * 4 +
  headerFloats.length * 4 +
  padded(total * 3) +
  2 * padded(spanned.length) +
  3 * padded(risingCount) +
  2 * padded(movingCount) +
  3 * padded(fullCount);
const file = new ArrayBuffer(size);
let offset = 0;
new Uint32Array(file, offset, headerInts.length).set(headerInts);
offset += headerInts.length * 4;
new Float32Array(file, offset, headerFloats.length).set(headerFloats);
offset += headerFloats.length * 4;
const POSITION_STEPS = 4096;
const packed = new Uint8Array(file, offset, total * 3);
records.forEach((record, index) => {
  const px = Math.min(POSITION_STEPS - 1, Math.round((record.x / FRAME_W) * POSITION_STEPS));
  const py = Math.min(POSITION_STEPS - 1, Math.round((record.y / FRAME_H) * POSITION_STEPS));
  const value = px | (py << 12);
  packed[index * 3] = value & 255;
  packed[index * 3 + 1] = (value >> 8) & 255;
  packed[index * 3 + 2] = value >> 16;
  // Drawn where the page draws it.
  record.x = (px * FRAME_W) / POSITION_STEPS;
  record.y = (py * FRAME_H) / POSITION_STEPS;
});
offset += padded(total * 3);
function writeColumn(ArrayType, count, valueOf, from = 0) {
  const column = new ArrayType(file, offset, count);
  for (let index = 0; index < count; index++) column[index] = valueOf(records[from + index]);
  offset += padded(count);
}
for (const key of ['from', 'to']) {
  new Uint8Array(file, offset, spanned.length).set(spanned.map((record) => record[key]));
  offset += padded(spanned.length);
}
writeColumn(Int8Array, risingCount, (record) => record.rise[0], boardCount);
writeColumn(Int8Array, risingCount, (record) => record.rise[1], boardCount);
writeColumn(Int8Array, movingCount, (record) => record.open[1], total - movingCount);
writeColumn(Uint8Array, movingCount, (record) => record.lagStep, total - movingCount);
writeColumn(Int8Array, fullCount, (record) => record.open[0], total - fullCount);
writeColumn(Int8Array, fullCount, (record) => record.ear[0], total - fullCount);
writeColumn(Int8Array, fullCount, (record) => record.ear[1], total - fullCount);
writeColumn(Uint8Array, risingCount, (record) => record.riseLagStep, boardCount);
writeFileSync(join(OUT, DOTS_FILE), Buffer.from(file));
console.log(`${DOTS_FILE}: ${size} bytes`);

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
  const open = curveValue(1, t);
  const ear = curveValue(2, t);
  const step = t >= 1 ? 255 : Math.floor(t * TIME_STEPS);
  const radius = DOT_RADIUS * scale;
  for (const record of records) {
    if (step < record.from || (record.to !== 255 && step >= record.to)) continue;
    const rise = curveValue(0, riseClock(t, (record.riseLagStep ?? 0) / 255));
    let x = record.x - (1 - rise) * record.rise[0] * RISE_UNIT;
    let y = record.y - (1 - rise) * record.rise[1] * RISE_UNIT;
    if (record.moves) {
      const lag = record.lagStep / 255;
      const openHere = 1 - localProgress(open, lag);
      const earHere = 1 - localProgress(ear, lag);
      x -= openHere * record.open[0] * OPEN_UNIT + earHere * record.ear[0] * EAR_UNIT;
      y -= openHere * record.open[1] * OPEN_UNIT + earHere * record.ear[1] * EAR_UNIT;
    }
    stampDot(alpha, width, height, x * scale, y * scale, radius);
  }
  return { alpha, width, height };
}
/** One dot into an alpha layer. */
function stampDot(alpha, width, height, cx, cy, radius) {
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
bakedFrame.alpha.forEach((value, index) => {
  bakedFrame.alpha[index] = Math.round(value * STILL_ALPHA_STEPS) / STILL_ALPHA_STEPS;
});
await sharp(toRgba(bakedFrame), { raw: { width: FRAME_W, height: FRAME_H, channels: 4 } })
  .webp({ lossless: true, effort: 6 })
  .toFile(join(OUT, STILL_FILE));
console.log(`${STILL_FILE} written`);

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
