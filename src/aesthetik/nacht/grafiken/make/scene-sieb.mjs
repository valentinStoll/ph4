// G3, the sieve (flour page). Whole-grain meal lies in a drum sieve. The
// sieve is shaken; with every stroke a puff of flour falls through the mesh,
// grain by grain, and builds a soft mound on the board, as wide as the sieve.
// The meal in the sieve sinks, and what cannot pass stays: the bran. That is
// what a flour type is: how much of the grain went through.
//
// Seen from above at 24°, light from the upper left. Lengths in cm, 26 px a cm.
import { clamp, mix, noise1, noise2, randomSource, smooth } from './stipple-kit.mjs';

const FRAME_W = 480;
const FRAME_H = 572;
const PX = 26;
const CX = 236;
const BASE = 470; // screen y of the board under the sieve's centre
const ELEVATION = (24 * Math.PI) / 180;
const SIN_E = Math.sin(ELEVATION);
const COS_E = Math.cos(ELEVATION);
const TAN_E = SIN_E / COS_E;

const RADIUS = 8; // the sieve
const INNER = 7.6;
const MESH = 10; // height of the mesh above the board
const RIM = 14.6; // upper edge of the hoop
const MEAL_START = 2.7; // depth of the meal in the sieve
const BRAN_DEPTH = 0.45; // what stays
const MOUND_HEIGHT = 4.3;
const MOUND_RADIUS = 7.9;
const SHAKE = 0.34; // cm to each side
const STROKES = 13;
const SHAKE_FROM = 0.07;
const SHAKE_TO = 0.84;
const FALL = 0.105; // share of the film a grain falls to the board
const LIGHT = [-0.66, 0.42, 0.62]; // x, towards the eye, up

const project = (x, y, z) => ({ x: CX + x * PX, y: BASE - (z * COS_E - y * SIN_E) * PX });

// ───────── the movements ─────────
/** How much of the flour has left the sieve: fast at first, then less and less. */
const emptied = (t) => 1 - Math.pow(1 - clamp((t - SHAKE_FROM - 0.01) / 0.72), 1.7);
/** The mound lags by the fall. */
const moundAt = (t) => emptied(t - FALL * 0.8);
/** The strokes: left, right, fading out at the end. */
function shakeAt(t) {
  const x = (t - SHAKE_FROM) / (SHAKE_TO - SHAKE_FROM);
  if (x <= 0 || x >= 1) return 0;
  return Math.sin(2 * Math.PI * STROKES * x) * smooth(x / 0.04) * (1 - smooth((x - 0.72) / 0.28));
}
/** A grain in the air: it speeds up, then the air holds it. */
const fallCurve = (u) => 0.42 * u * u + 0.58 * u;
const mealLevel = (t) => MESH + mix(MEAL_START, BRAN_DEPTH, emptied(t));

// ───────── the mound on the board ─────────
const moundProfile = (r) => Math.pow(Math.max(0, 1 - r * r), 2);
function moundTone(point, t) {
  const grown = moundAt(t);
  if (grown <= 0.004) return 0;
  const { r, angle } = point;
  const x = r * Math.cos(angle);
  const y = r * Math.sin(angle);
  if (r > 1) {
    // Dust around the foot.
    const dust = 0.2 * (1 - smooth((r - 1) / 0.13)) * noise2(x * 9, y * 9, 3);
    return dust * smooth(grown * 3);
  }
  const height = grown * MOUND_HEIGHT;
  // Slope of the mound: dz/dr.
  const slope = (-4 * r * Math.max(0, 1 - r * r) * height) / MOUND_RADIUS;
  const length = Math.hypot(slope, 1);
  const normal = [
    (-slope * Math.cos(angle)) / length,
    (-slope * Math.sin(angle)) / length,
    1 / length,
  ];
  const facing = normal[1] * COS_E + normal[2] * SIN_E;
  if (facing < 0.03) return 0;
  const lit = normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2];
  // Flour is white: few dots in the light, a soft flank away from it.
  let shade = 0.05 + 0.7 * Math.pow(clamp((0.8 - lit) / 0.7), 1.35);
  // Where the mound turns away from the eye its outline shows.
  shade += 0.3 * (1 - smooth((facing - 0.03) / 0.16)) * smooth(grown * 2.2 - 0.9);
  // Soft lumps, and small craters where the last grains fell.
  shade += 0.07 * (noise2(x * 5 + 3, y * 5, 7) - 0.5) * smooth(grown * 2);
  shade += 0.1 * smooth((noise2(x * 21, y * 21, 8) - 0.74) / 0.1);
  // The foot: it lies on the board, darker on the far side of the light.
  shade += 0.16 * smooth((r - 0.92) / 0.08) * clamp(0.5 + x * 0.7 + y * 0.35);
  // A thin dusting has no form yet.
  const dusting = 0.07 + 0.05 * noise2(x * 7, y * 7, 9);
  return clamp(mix(dusting, shade, Math.pow(grown, 0.7)), 0, 0.9);
}

// ───────── the sieve ─────────
/** Screen y of the front edge of the hoop's top at frame x (the shaken sieve is close enough). */
function hidesBehindFront(x, y, z) {
  // A point inside the sieve is hidden when the front wall rises in front of it.
  const wallY = Math.sqrt(Math.max(0, INNER * INNER - x * x));
  return z + (wallY - y) * TAN_E < RIM - 0.02 ? y > wallY - (RIM - z) / TAN_E : false;
}
function mealTone(point, t) {
  const level = mealLevel(t);
  const { r, angle } = point;
  const x = INNER * r * Math.cos(angle);
  const y = INNER * r * Math.sin(angle);
  if (hidesBehindFront(x, y, level)) return 0;
  const left = emptied(t);
  // Meal: light, with flecks of bran in it. In the hoop's shade on the left.
  let shade =
    0.13 + 0.16 * smooth((-x / INNER - 0.25) / 0.6) + 0.05 * (noise2(x * 6, y * 6, 13) - 0.5);
  shade += 0.34 * smooth((noise2(x * 13, y * 13, 14) - 0.7) / 0.08);
  // What stays: flakes of bran, coarse and dark, lying on the mesh.
  const flake = smooth((noise2(x * 5.5 + 9, y * 7, 15) - 0.43) / 0.07);
  const speck = smooth((noise2(x * 17, y * 17, 16) - 0.6) / 0.1);
  const bran = Math.max(0.82 * flake, 0.5 * speck, 0.04);
  // Between the flakes the mesh shows: wires, evenly apart.
  const wire = Math.min(
    Math.abs(((x / 0.36) % 1) + (x < 0 ? 1 : 0) - 0.5),
    Math.abs(((y / 0.36) % 1) + (y < 0 ? 1 : 0) - 0.5),
  );
  const mesh = 0.5 * smooth((wire - 0.36) / 0.08);
  // The flakes come out as the flour around them goes.
  const bared = smooth((left - 0.35 - 0.4 * noise2(x * 2, y * 2, 17)) / 0.3);
  return clamp(mix(shade, Math.max(bran, mesh), bared), 0, 0.9);
}
function innerWallTone(point, t) {
  const { a, z } = point; // a: angle around the far half (−π/2 left … π/2 right)
  const x = INNER * Math.sin(a);
  const y = -INNER * Math.cos(a);
  if (z < mealLevel(t) + 0.03 || hidesBehindFront(x, y, z)) return 0;
  // The inside of the hoop: the light falls on its right half, the left lies in shade.
  const lit = -Math.sin(a) * LIGHT[0] + Math.cos(a) * LIGHT[1] * 0.4;
  let shade = 0.2 + 0.5 * Math.pow(clamp((0.55 - lit) / 1.1), 1.2);
  // Flour dust clings where the meal stood.
  if (z < MESH + MEAL_START) shade *= 0.72 + 0.2 * noise1(a * 14, 22);
  // Under the rolled edge.
  shade += 0.25 * (1 - smooth((RIM - z) / 0.3));
  return clamp(shade, 0, 0.9);
}
function outerWallTone(point) {
  const { a, z } = point; // a: angle around the near half
  const lit = Math.sin(a) * LIGHT[0] + Math.cos(a) * LIGHT[1];
  let shade = 0.08 + 0.66 * Math.pow(clamp((0.8 - lit) / 1.5), 1.25);
  shade -= 0.14 * smooth((a - 1.22) / 0.33);
  // Brushed metal: faint rings around the hoop.
  shade += 0.035 * (noise1(z * 9, 51) - 0.5);
  // Rolled edges above and below, and the seam with its two rivets.
  const edge = Math.min(RIM - z, z - MESH + 0.25);
  shade = Math.max(shade, 0.9 * (1 - smooth((edge - 0.05) / 0.07)));
  shade += 0.22 * (1 - smooth((Math.abs(edge - 0.42) - 0.03) / 0.06));
  const seam = INNER * Math.abs(a - 0.62);
  shade = Math.max(shade, 0.7 * (1 - smooth((seam - 0.03) / 0.05)));
  for (const rivetZ of [MESH + 1.1, RIM - 1.3]) {
    const off = Math.hypot(INNER * (a - 0.66) - 0.42, z - rivetZ);
    shade = Math.max(shade, 0.92 * (1 - smooth((off - 0.13) / 0.05)));
  }
  return clamp(shade, 0, 0.93);
}
/** The top of the hoop: a narrow ring, all around. */
function rimTone(point) {
  const { angle, across } = point; // across: 0 inner edge … 1 outer edge
  const edge = Math.min(across, 1 - across);
  let shade = 0.1 + 0.25 * clamp(0.5 + 0.6 * Math.cos(angle));
  shade = Math.max(shade, 0.9 * (1 - smooth((edge - 0.1) / 0.14)));
  return shade;
}

/** Narrow shadow of the mound on the board, thrown to the right and to the front. */
function boardTone(point, t) {
  const grown = moundAt(t);
  if (grown < 0.05) return 0;
  const x = (point.sx - CX) / PX;
  const y = (point.sy - BASE) / PX / SIN_E;
  if (Math.hypot(x, y) < MOUND_RADIUS * 0.995) return 0;
  const reach = 0.5 * grown;
  const distance = Math.hypot(
    (x - reach) / (MOUND_RADIUS * 1.01),
    (y - 0.45 * reach) / (MOUND_RADIUS * 1.03),
  );
  if (distance >= 1) return 0;
  const shade = 0.9 * smooth((1 - distance) / 0.03);
  return shade < 0.3 ? 0 : shade;
}

// ───────── the grains in the air ─────────
function makeGrains(count, random) {
  const grains = [];
  const span = SHAKE_TO - SHAKE_FROM;
  while (grains.length < count) {
    // When it leaves: by the rate of the emptying, pulled to the nearest stroke.
    const share = random();
    const leaves = SHAKE_FROM + 0.01 + 0.72 * (1 - Math.pow(1 - share, 1 / 1.7));
    const stroke = Math.round(((leaves - SHAKE_FROM) / span) * STROKES * 2 - 0.5) + 0.5;
    const puff = SHAKE_FROM + (stroke / (STROKES * 2)) * span;
    const start = mix(leaves, puff, 0.62) + 0.012 * (random() - 0.5);
    if (start > 0.9) continue;
    const stray = random() < 0.035;
    const r = Math.sqrt(random()) * (stray ? 1.22 : 0.985);
    const angle = 2 * Math.PI * random();
    grains.push({
      kind: 'grain',
      start,
      x: MOUND_RADIUS * r * Math.cos(angle) * 0.96,
      y: MOUND_RADIUS * r * Math.sin(angle) * 0.96,
      r,
      // A breath of air: every grain drifts a little.
      drift: 0.5 * (random() - 0.5),
      slow: 0.85 + 0.4 * random(),
    });
  }
  return grains;
}
function grainTone(point, t) {
  if (t < point.start) return 0;
  const u = (t - point.start) / FALL;
  const z = MESH * (1 - fallCurve(clamp(u)));
  if (u >= 1) return point.r > 1.02 ? 1 : 0; // a stray grain stays on the board
  const mound = point.r < 1 ? moundAt(t) * MOUND_HEIGHT * moundProfile(point.r) : 0;
  return z > mound ? 1 : 0;
}

export function siebScene() {
  const grains = makeGrains(6500, randomSource(81207));
  const tones = {
    mound: moundTone,
    meal: mealTone,
    inner: innerWallTone,
    outer: outerWallTone,
    rim: rimTone,
    board: boardTone,
    grain: grainTone,
  };
  const shakePx = SHAKE * PX;
  return {
    name: 'sieb',
    frameW: FRAME_W,
    frameH: FRAME_H,
    durationMs: 7500,
    seed: 30517,
    effort: 1.5,
    sampleCount: 257,
    channels: [
      { name: 'mound', curve: moundAt, unit: 0.85 },
      { name: 'sink', curve: emptied, unit: 0.5 },
      { name: 'shake', curve: shakeAt, unit: 0.1 },
      { name: 'fall', curve: fallCurve, unit: 2.1, duration: FALL },
    ],
    layers: [
      {
        name: 'mound',
        sources: [
          {
            share: 0.8,
            draw: (random) => ({
              kind: 'mound',
              r: Math.sqrt(random()) * 1.14,
              angle: 2 * Math.PI * random(),
            }),
          },
          {
            share: 0.12,
            draw: (random) => ({
              kind: 'board',
              sx: FRAME_W * random(),
              sy: BASE - 40 + (FRAME_H - BASE + 40) * random(),
            }),
          },
        ],
      },
      {
        // The meal is spaced as it lies at the start, the bared wall as at the end.
        name: 'meal',
        at: 0,
        grid: 'meal',
        sources: [
          {
            share: 0.45,
            draw: (random) => ({
              kind: 'meal',
              r: Math.sqrt(random()),
              angle: 2 * Math.PI * random(),
            }),
          },
        ],
      },
      {
        name: 'sieve',
        grid: 'sieve',
        sources: [
          {
            share: 0.5,
            draw: (random) => ({
              kind: 'outer',
              a: Math.asin(2 * random() - 1),
              z: MESH - 0.25 + (RIM - MESH + 0.25) * random(),
            }),
          },
          {
            share: 0.3,
            draw: (random) => ({
              kind: 'inner',
              a: Math.asin(2 * random() - 1),
              z: MESH + (RIM - MESH) * random(),
            }),
          },
          {
            share: 0.2,
            draw: (random) => ({ kind: 'rim', angle: 2 * Math.PI * random(), across: random() }),
          },
        ],
      },
      { name: 'grains', particles: grains },
    ],
    starts: (point) => (point.kind === 'grain' ? [0, 0, 0, point.start] : null),
    pose(point, [mound, sink, shake, fall]) {
      const sway = shake * shakePx;
      switch (point.kind) {
        case 'mound': {
          const x = MOUND_RADIUS * point.r * Math.cos(point.angle);
          const y = MOUND_RADIUS * point.r * Math.sin(point.angle);
          return project(x, y, mound * MOUND_HEIGHT * moundProfile(Math.min(1, point.r)));
        }
        case 'meal': {
          const spot = project(
            INNER * point.r * Math.cos(point.angle),
            INNER * point.r * Math.sin(point.angle),
            MESH + mix(MEAL_START, BRAN_DEPTH, sink),
          );
          return { x: spot.x + sway, y: spot.y };
        }
        case 'inner': {
          const spot = project(INNER * Math.sin(point.a), -INNER * Math.cos(point.a), point.z);
          return { x: spot.x + sway, y: spot.y };
        }
        case 'outer': {
          const spot = project(RADIUS * Math.sin(point.a), RADIUS * Math.cos(point.a), point.z);
          return { x: spot.x + sway, y: spot.y };
        }
        case 'rim': {
          const radius = mix(INNER, RADIUS + 0.12, point.across);
          const spot = project(radius * Math.cos(point.angle), radius * Math.sin(point.angle), RIM);
          return { x: spot.x + sway, y: spot.y };
        }
        case 'grain': {
          const spot = project(point.x, point.y, MESH * (1 - fall));
          return { x: spot.x + point.drift * PX * fall, y: spot.y };
        }
        default:
          return { x: point.sx, y: point.sy };
      }
    },
    tone: (point, t) => tones[point.kind](point, t),
  };
}
