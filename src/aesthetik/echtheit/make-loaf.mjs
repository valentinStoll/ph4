// The round loaf of the authenticity test page, drawn after Valentin's photo
// src/assets/photos/rund.jpg (docs/aesthetik/31-echtheit.md, proposal 9 and
// sheet 3): lopsided, the flour spiral of the cane basket with its cracks, the
// score as the darkest edge with a light ear, light from the upper left, a
// shadow it stands on, dots of two sizes set one by one.
//
//   node src/aesthetik/echtheit/make-loaf.mjs
//
// Writes src/aesthetik/echtheit/assets/loaf-rund.webp (committed). Nothing
// here runs in a build.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = join(dirname(fileURLToPath(import.meta.url)), 'assets', 'loaf-rund.webp');
const WIDTH = 900;
const HEIGHT = 640;
const INK = '#0a0a0a';
const SMALL = 1.15;
const LARGE = 1.9;

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let mixed = state;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}
const random = seededRandom(3121);
const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const mix = (a, b, t) => a + (b - a) * clamp(t);
const smooth = (from, to, value) => {
  const t = clamp((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

// ───────── noise ─────────
const hash = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
function noise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  return mix(
    mix(hash(ix, iy), hash(ix + 1, iy), sx),
    mix(hash(ix, iy + 1), hash(ix + 1, iy + 1), sx),
    sy,
  );
}
/** Distance to the nearest border between cells of a scattered grid: cracks. */
function crackDistance(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  let first = 9;
  let second = 9;
  for (let dy = -1; dy <= 1; dy++) {
    for (let dx = -1; dx <= 1; dx++) {
      const cx = ix + dx + hash(ix + dx + 7.3, iy + dy + 1.9);
      const cy = iy + dy + hash(ix + dx + 3.1, iy + dy + 8.7);
      const distance = Math.hypot(x - cx, y - cy);
      if (distance < first) [first, second] = [distance, first];
      else if (distance < second) second = distance;
    }
  }
  return second - first;
}

// ───────── the loaf as a body (u to the right, v towards the viewer, both -1..1) ─────────
const RADIUS = 322;
const RISE = 178;
const CENTRE = [436, 338];
const ELEVATION = (51 * Math.PI) / 180;
const SIN_E = Math.sin(ELEVATION);
const COS_E = Math.cos(ELEVATION);
const LIGHT = normalize([-0.62, -0.42, 0.66]);
const VIEW = [0, COS_E, SIN_E];

function normalize([x, y, z]) {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
}

/** The outline is no circle: one side fuller, a dent where the basket pressed. */
const rimAt = (angle) =>
  1 +
  0.035 * Math.sin(angle * 2 + 0.9) +
  0.022 * Math.sin(angle * 3 - 0.6) +
  0.012 * Math.sin(angle * 5);

/** The score: from the far rim round the right shoulder and back in, as in the photo. */
const SCORE = [
  [0.02, -0.9],
  [0.27, -0.76],
  [0.47, -0.5],
  [0.56, -0.18],
  [0.5, 0.12],
  [0.33, 0.33],
  [0.13, 0.42],
];
const SCORE_LINE = [];
for (let index = 0; index < SCORE.length - 1; index++) {
  const p0 = SCORE[Math.max(0, index - 1)];
  const p1 = SCORE[index];
  const p2 = SCORE[index + 1];
  const p3 = SCORE[Math.min(SCORE.length - 1, index + 2)];
  for (let step = 0; step < 12; step++) {
    const t = step / 12;
    const at = (axis) =>
      0.5 *
      (2 * p1[axis] +
        (-p0[axis] + p2[axis]) * t +
        (2 * p0[axis] - 5 * p1[axis] + 4 * p2[axis] - p3[axis]) * t * t +
        (-p0[axis] + 3 * p1[axis] - 3 * p2[axis] + p3[axis]) * t * t * t);
    SCORE_LINE.push([at(0), at(1)]);
  }
}
SCORE_LINE.push(SCORE[SCORE.length - 1]);

/** Signed distance to the score (positive: on the bloom side, to the right of it) and how far along it (0..1). */
function scoreAt(u, v) {
  let nearest = Infinity;
  let side = 1;
  let along = 0;
  for (let index = 0; index < SCORE_LINE.length - 1; index++) {
    const [x1, y1] = SCORE_LINE[index];
    const [x2, y2] = SCORE_LINE[index + 1];
    const dx = x2 - x1;
    const dy = y2 - y1;
    const t = clamp(((u - x1) * dx + (v - y1) * dy) / (dx * dx + dy * dy));
    const distance = Math.hypot(u - x1 - t * dx, v - y1 - t * dy);
    if (distance < nearest) {
      nearest = distance;
      side = dx * (v - y1) - dy * (u - x1) < 0 ? 1 : -1;
      along = (index + t) / (SCORE_LINE.length - 1);
    }
  }
  return { distance: nearest * side, along };
}

/** Height of the skin over the board, 0..1 and a little more: the ear side stands higher. */
function heightAt(u, v) {
  const angle = Math.atan2(v, u);
  const rho = Math.hypot(u, v) / rimAt(angle);
  if (rho >= 1) return 0;
  const dome = (1 - rho ** 3.1) ** 0.47;
  const lopsided = 1 + 0.13 * smooth(-0.5, 0.7, u) - 0.05 * smooth(0.1, 0.9, v);
  const { distance, along } = scoreAt(u, v);
  const open = Math.sin(Math.PI * clamp(along)) ** 0.7;
  // The ear lifts on the flour side of the score; the bloom lies lower behind it.
  const ear = distance < 0 ? 0.075 * open * Math.exp(-((distance / 0.09) ** 2)) : 0;
  const bloom = distance >= 0 ? -0.05 * open * Math.exp(-((distance / 0.12) ** 2)) : 0;
  return dome * lopsided + (ear + bloom) * smooth(1, 0.8, rho);
}

function project(u, v) {
  const z = heightAt(u, v) * RISE;
  return [CENTRE[0] + u * RADIUS, CENTRE[1] + v * RADIUS * SIN_E - z * COS_E];
}

function normalAt(u, v) {
  const step = 0.006;
  const dzdu = ((heightAt(u + step, v) - heightAt(u - step, v)) * RISE) / (2 * step * RADIUS);
  const dzdv = ((heightAt(u, v + step) - heightAt(u, v - step)) * RISE) / (2 * step * RADIUS);
  return normalize([-dzdu, -dzdv, 1]);
}

// ───────── what the skin is made of: how dark it is before the light ─────────
const FLOUR_CENTRE = [-0.3, -0.36];
const RING = 0.074;
const LEAVES = [
  { at: [-0.5, -0.02], length: 0.3, width: 0.085, turn: -0.5 },
  { at: [-0.14, 0.3], length: 0.3, width: 0.09, turn: -0.62 },
  { at: [-0.66, -0.34], length: 0.17, width: 0.05, turn: -0.42 },
];

function toneAt(u, v) {
  const angle = Math.atan2(v, u);
  const rho = Math.hypot(u, v) / rimAt(angle);
  const { distance, along } = scoreAt(u, v);
  const open = Math.sin(Math.PI * clamp(along)) ** 0.6;
  const ragged = noise(u * 38, v * 38) * 0.6 + noise(u * 90, v * 90) * 0.4;

  // The wall of the loaf stood in the basket: flour all round, with the rings of the cane as level lines.
  const height = heightAt(u, v);
  const onWall = smooth(0.8, 0.9, rho);
  const ring =
    (height * 7.4 + 0.2 * noise(u * 3, v * 3)) % 1 < 0.2 && noise(u * 21, v * 21 + 4) > 0.25;
  const wallTone = (tone) => mix(tone, ring ? 0.62 : 0.14, onWall);

  // The burnt edge of the ear: the darkest thing in the picture.
  const edge = (0.022 + 0.07 * open) * (0.55 + 0.9 * ragged);
  if (distance >= -0.004 && distance < edge) return { tone: 1, large: true };

  // Bare crust and the bloom, to the right of the score.
  const crust = 0.56 + 0.24 * noise(u * 5, v * 5) + 0.07 * (noise(u * 40, v * 40) - 0.5);
  if (distance >= edge) {
    const torn = smooth(edge + 0.26 * open + 0.03, edge + 0.03, distance) * open;
    // The bloom tore open: lighter, with streaks that run away from the edge.
    const streak = noise(along * 110, distance * 7) > 0.6 ? 0.34 : 0;
    return { tone: mix(mix(crust, ring ? 0.8 : 0.5, onWall * 0.7), 0.13 + streak, torn) };
  }

  // The leaves cut into the flour: crust shows, darker along the lower lip.
  for (const leaf of LEAVES) {
    const dx = u - leaf.at[0];
    const dy = v - leaf.at[1];
    const a = dx * Math.cos(leaf.turn) + dy * Math.sin(leaf.turn);
    const b = -dx * Math.sin(leaf.turn) + dy * Math.cos(leaf.turn);
    const half = leaf.width * (1 - (a / leaf.length) ** 2);
    if (Math.abs(a) < leaf.length && Math.abs(b) < half) {
      const lip = b / half;
      if (lip > 0.55 || lip < -0.86) return { tone: 0.95, large: lip > 0.55 };
      return { tone: 0.36 + 0.3 * smooth(-0.6, 0.55, lip) + 0.25 * (noise(a * 60, b * 60) - 0.5) };
    }
  }

  // Flour: light, with the grooves of the cane as a spiral and cracks where the skin stretched.
  const fromCentre = Math.hypot(u - FLOUR_CENTRE[0], v - FLOUR_CENTRE[1]);
  const around = Math.atan2(v - FLOUR_CENTRE[1], u - FLOUR_CENTRE[0]);
  const turn = (fromCentre / RING + around / 6.2832 + 0.045 * noise(u * 7, v * 7)) % 1;
  const groove = Math.abs(((turn + 1) % 1) - 0.5) < 0.17 && noise(u * 13 + 5, v * 13) > 0.22;
  const stretched = smooth(0.25, 0.8, fromCentre);
  const crack = crackDistance(u * 7, v * 7) < 0.03 * stretched && noise(u * 4 + 9, v * 4) > 0.5;
  // The flour thins out towards the score on the near side and at the rim.
  const thin = smooth(0.74, 0.98, rho) * 0.25 + smooth(0.5, 0.95, v) * 0.2;
  if (crack) return { tone: 0.8 };
  if (groove) return { tone: wallTone(0.6 + thin) };
  return { tone: wallTone(0.06 + thin + 0.04 * noise(u * 30, v * 30)) };
}

function darknessAt(u, v) {
  const normal = normalAt(u, v);
  const facing = normal[0] * VIEW[0] + normal[1] * VIEW[1] + normal[2] * VIEW[2];
  if (facing <= 0.02) return null;
  const lambert = Math.max(0, normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2]);
  const { tone, large } = toneAt(u, v);
  const lit = 0.48 + 0.52 * lambert ** 0.85;
  // Towards the outline the skin turns away: a few more dots hold the edge.
  const edge = 0.3 * (1 - facing) ** 2.4;
  return { darkness: clamp(1 - (1 - tone) * lit + edge), large };
}

// ───────── set the dots ─────────
const CELL = 4;
const COLUMNS = Math.ceil(WIDTH / CELL);
const ROWS = Math.ceil(HEIGHT / CELL);
const grid = Array.from({ length: COLUMNS * ROWS }, () => []);
const dots = [];

function place(x, y, darkness, large) {
  if (darkness < 0.035 || x < 2 || y < 2 || x > WIDTH - 2 || y > HEIGHT - 2) return;
  const reach = Math.min(17, (2.05 + 0.75 * (1 - darkness)) / Math.sqrt(darkness));
  const column = Math.floor(x / CELL);
  const row = Math.floor(y / CELL);
  const span = Math.ceil(reach / CELL);
  for (let dy = -span; dy <= span; dy++) {
    for (let dx = -span; dx <= span; dx++) {
      const c = column + dx;
      const r = row + dy;
      if (c < 0 || r < 0 || c >= COLUMNS || r >= ROWS) continue;
      for (const other of grid[r * COLUMNS + c]) {
        if (Math.hypot(other.x - x, other.y - y) < Math.min(reach, other.reach)) return;
      }
    }
  }
  const big = (large || darkness > 0.93) && random() < 0.4;
  const dot = { x, y, reach, radius: (big ? LARGE : SMALL) * (0.9 + random() * 0.2) };
  grid[row * COLUMNS + column].push(dot);
  dots.push(dot);
}

// The loaf.
for (let attempt = 0; attempt < 1_400_000; attempt++) {
  const u = random() * 2.2 - 1.1;
  const v = random() * 2.2 - 1.1;
  if (heightAt(u, v) <= 0) continue;
  const result = darknessAt(u, v);
  if (!result) continue;
  const [x, y] = project(u, v);
  place(x, y, result.darkness, result.large);
}

// What it stands on: the shadow falls to the lower right, darkest where loaf and board meet.
for (let attempt = 0; attempt < 500_000; attempt++) {
  const x = random() * WIDTH;
  const y = random() * HEIGHT;
  const u = (x - CENTRE[0]) / RADIUS;
  const v = (y - CENTRE[1]) / (RADIUS * SIN_E);
  const angle = Math.atan2(v, u);
  const outside = Math.hypot(u, v) / rimAt(angle) - 1;
  if (outside < 0) continue;
  // Away from the light: towards +u and +v.
  const lee = clamp(Math.cos(angle - 0.62));
  const length = 0.04 + 0.26 * lee ** 1.6;
  const darkness = (1 - smooth(0, length, outside) ** 0.7) * (0.3 + 0.7 * lee ** 0.5);
  place(x, y, darkness, outside < 0.02);
}

const circles = dots
  .map(
    (dot) =>
      `<circle cx="${dot.x.toFixed(1)}" cy="${dot.y.toFixed(1)}" r="${dot.radius.toFixed(2)}"/>`,
  )
  .join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" fill="${INK}">${circles}</svg>`;
const image = await sharp(Buffer.from(svg), { density: 144 }).webp({ lossless: true }).toBuffer();
writeFileSync(OUT, image);
console.log(`loaf-rund.webp: ${dots.length} dots, ${Math.round(image.length / 1024)} kb`);
