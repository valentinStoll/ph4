// Aesthetics round, area A, proposal 2202 (docs/aesthetik/25-auswahl.md): the
// loaf of the home page, drawn from one height model with a fixed random seed.
//
//   node scripts/aesthetik-a-loaf.mjs
//
// Writes into src/aesthetik/2202-loaf/:
//   loaf-<a|b|c|c-small>-body.webp  the loaf without the score zone
//   loaf-<a|b|c|c-small>-cut.webp   the score zone as a sprite of 12 frames
//                                   (0 uncut, 1 the drawn line, 2 to 11 opening)
//   loaf-zones.json                 where the score zone sits in the frame
//   loaf-stack.svg                  version d, about 30 profiles with hidden lines removed
//
// Nothing here runs in a build: the files are committed. The score is a layer
// of its own so that 2305b can open it while the body stands still.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'src', 'aesthetik', '2202-loaf');
mkdirSync(OUT, { recursive: true });

// ───────── frame and model (cm; frame as the existing sprite: 900 × 581) ─────────
const FRAME_W = 900;
const FRAME_H = 581;
const INK = [14, 14, 14];
const FRAME_COUNT = 12;

const ELEVATION = (38 * Math.PI) / 180;
const SIN_E = Math.sin(ELEVATION);
const COS_E = Math.cos(ELEVATION);
const HALF_LENGTH = 12.5; // "ca. 25 × 20 cm"
const HALF_WIDTH = 10;
const HALF_HEIGHT = 7.6;
const CENTRE_HEIGHT = 1.6; // the widest girth sits this high above the board
const PX_PER_CM = 33.6;
const CENTRE_X = 446;
const BOARD_Y = 339; // screen y of the point under the loaf's centre
const LIGHT = normalize([-0.72, -0.25, 0.6]); // from the upper left, slightly from the front
const RING_COUNT = 8;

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
/** Hash of two integers to [0, 1): jitter that does not depend on draw order. */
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

/** World point on the board plane for a frame pixel, and the view ray through it. */
function screenToRay(sx, sy) {
  const u = (sx - CENTRE_X) / PX_PER_CM;
  const v = (BOARD_Y - sy) / PX_PER_CM;
  // Screen up in the world is (0, sinE, cosE); the ray runs along (0, cosE, -sinE).
  return { origin: [u, v * SIN_E, v * COS_E], direction: [0, COS_E, -SIN_E] };
}
function worldToScreen(x, y, z) {
  return [CENTRE_X + x * PX_PER_CM, BOARD_Y - (y * SIN_E + z * COS_E) * PX_PER_CM];
}

/** First hit of the view ray with the loaf (an ellipsoid cut by the board), or null. */
function hitLoaf(sx, sy) {
  const { origin, direction } = screenToRay(sx, sy);
  const ox = origin[0] / HALF_LENGTH;
  const oy = origin[1] / HALF_WIDTH;
  const oz = (origin[2] - CENTRE_HEIGHT) / HALF_HEIGHT;
  const dy = direction[1] / HALF_WIDTH;
  const dz = direction[2] / HALF_HEIGHT;
  const a = dy * dy + dz * dz;
  const b = 2 * (oy * dy + oz * dz);
  const c = ox * ox + oy * oy + oz * oz - 1;
  const discriminant = b * b - 4 * a * c;
  if (discriminant < 0) return null;
  const t = (-b - Math.sqrt(discriminant)) / (2 * a);
  const x = origin[0];
  const y = origin[1] + t * direction[1];
  const z = origin[2] + t * direction[2];
  if (z < 0) return null;
  const normal = normalize([
    x / (HALF_LENGTH * HALF_LENGTH),
    y / (HALF_WIDTH * HALF_WIDTH),
    (z - CENTRE_HEIGHT) / (HALF_HEIGHT * HALF_HEIGHT),
  ]);
  return { x, y, z, normal };
}

/** Where the view ray meets the board (z = 0). */
function hitBoard(sx, sy) {
  const { origin, direction } = screenToRay(sx, sy);
  const t = origin[2] / -direction[2];
  return { x: origin[0], y: origin[1] + t * direction[1] };
}

// ───────── the score: a slightly bent line across the top, its own layer ─────────
const SCORE_FROM = -8.2;
const SCORE_TO = 9.4;
const SCORE_MID = (SCORE_FROM + SCORE_TO) / 2;
const SCORE_HALF = (SCORE_TO - SCORE_FROM) / 2;
const scoreY = (x) =>
  -0.3 - 0.085 * x + 0.9 * Math.sin((x - SCORE_FROM) * 0.19) + 0.1 * (noise1(x * 1.7, 9) - 0.5);
const GASH_MAX = 1.75; // cm, widest opening
const EAR_MAX = 1.15;
const LINE_WIDTH = 0.13;

/** Openness of a frame: 0 uncut, 1 the line, 2 to 11 opening in ten steps. */
function frameState(frame) {
  if (frame === 0) return { cut: false, open: 0 };
  return { cut: true, open: (frame - 1) / 10 };
}

/**
 * 'gash' | 'ear' | null for a point of the loaf's plan. The gash lies on the
 * viewer's side of the score line, the ear (the lifted lip) behind it.
 * `gashDepth` (set as a side effect) is 0 under the ear and 1 at the near edge.
 */
let gashDepth = 0;
function scoreRegion(x, y, state) {
  if (!state.cut || x <= SCORE_FROM || x >= SCORE_TO) return null;
  const along = (x - SCORE_MID) / SCORE_HALF;
  const lens = Math.pow(1 - along * along, 0.75);
  const offset = scoreY(x) - y;
  const gash = Math.max(LINE_WIDTH * Math.sqrt(lens), GASH_MAX * state.open * lens);
  if (offset >= 0 && offset <= gash) {
    gashDepth = offset / gash;
    return 'gash';
  }
  const ear = EAR_MAX * state.open * lens;
  if (offset < 0 && offset >= -ear) return 'ear';
  return null;
}

// ───────── tone: how dark a pixel of the frame is (0 light … 1 solid) ─────────
function ringPhase(x, y) {
  const angle = Math.atan2(y / HALF_WIDTH, x / HALF_LENGTH);
  const radius = Math.hypot(x / HALF_LENGTH, y / HALF_WIDTH);
  const wobble = 0.012 * Math.sin(3 * angle + 1.3) + 0.007 * Math.sin(7 * angle + 0.4);
  return { angle, turns: (radius + wobble) * RING_COUNT, radius };
}

/** Darkness of the loaf body from the light alone (no rings, no score). */
function bodyShade(hit) {
  const [nx, ny, nz] = hit.normal;
  const lit = nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2];
  let shade = 0.02 + 0.9 * Math.pow(clamp((0.93 - lit) / 1.3), 1.25);
  // The loaf sits on the board: its foot is dark on the lit side, and on the
  // far side light from the board lifts it off its own shadow.
  const foot = clamp(1 - hit.z / 1.6);
  shade = Math.max(shade, foot * 0.5 * clamp(lit + 0.6));
  shade -= 0.3 * foot * clamp(-lit * 1.5);
  // A trace of an edge on the lit side, so the form still closes.
  const facing = ny * -COS_E + nz * SIN_E;
  shade += 0.1 * Math.pow(1 - clamp(facing), 4);
  return clamp(shade, 0, 0.93);
}

/** 0 … 1: how much flour of the proofing basket lies here (light bands). */
function flourBand(hit) {
  const { turns, radius } = ringPhase(hit.x, hit.y);
  if (radius > 0.97) return 0;
  const wave = 0.5 + 0.5 * Math.cos(2 * Math.PI * turns);
  return smooth((wave - 0.45) / 0.3) * smooth((0.97 - radius) / 0.06);
}

/** Narrow contact shadow on the board, thrown to the right and to the front. */
function boardShade(sx, sy) {
  const { x, y } = hitBoard(sx, sy);
  const dx = (x - 0.9) / (HALF_LENGTH * 0.975);
  const dy = (y + 1.0) / (HALF_WIDTH * 0.985);
  const distance = Math.hypot(dx, dy);
  if (distance >= 1) return 0;
  return 0.95 * smooth((1 - distance) / 0.05);
}

/** Tone of a frame pixel: { shade, part } with part 'body' | 'gash' | 'ear' | 'board' | null. */
function toneAt(sx, sy, state) {
  const hit = hitLoaf(sx, sy);
  if (!hit) {
    const shade = boardShade(sx, sy);
    return shade > 0 ? { shade, part: 'board', hit: null } : { shade: 0, part: null, hit: null };
  }
  const region = scoreRegion(hit.x, hit.y, state);
  if (region === 'gash') {
    // Solid under the ear, a little open towards the near edge: an opening, not a patch.
    return { shade: 1 - 0.5 * smooth((gashDepth - 0.5) / 0.5), part: 'gash', hit };
  }
  if (region === 'ear') return { shade: 0, part: 'ear', hit };
  return { shade: bodyShade(hit), part: 'body', hit };
}

// ───────── drawing dots ─────────
function createLayer(width, height) {
  return { width, height, alpha: new Float32Array(width * height) };
}
/** Anti-aliased disc; `scale` maps frame px to layer px, `left`/`top` is the layer's origin in the frame. */
function drawDot(layer, x, y, radius, scale = 1, left = 0, top = 0) {
  const cx = (x - left) * scale;
  const cy = (y - top) * scale;
  const r = radius * scale;
  const x0 = Math.max(0, Math.floor(cx - r - 1));
  const x1 = Math.min(layer.width - 1, Math.ceil(cx + r + 1));
  const y0 = Math.max(0, Math.floor(cy - r - 1));
  const y1 = Math.min(layer.height - 1, Math.ceil(cy + r + 1));
  for (let py = y0; py <= y1; py++) {
    for (let px = x0; px <= x1; px++) {
      const coverage = clamp(r + 0.5 - Math.hypot(px + 0.5 - cx, py + 0.5 - cy));
      const index = py * layer.width + px;
      if (coverage > layer.alpha[index]) layer.alpha[index] = coverage;
    }
  }
}
function layerToRgba(layer) {
  const rgba = Buffer.alloc(layer.width * layer.height * 4);
  for (let index = 0; index < layer.alpha.length; index++) {
    rgba[index * 4] = INK[0];
    rgba[index * 4 + 1] = INK[1];
    rgba[index * 4 + 2] = INK[2];
    rgba[index * 4 + 3] = Math.round(layer.alpha[index] * 255);
  }
  return rgba;
}
async function writeWebp(name, rgba, width, height) {
  const file = join(OUT, name);
  await sharp(rgba, { raw: { width, height, channels: 4 } })
    .webp({ lossless: true, effort: 6 })
    .toFile(file);
}

/** Variable-density dart throwing: `spacingAt(x, y)` is the wanted distance to the next dot (0 = none). */
function throwDarts({ random, tries, region, spacingAt, obstacles = [] }) {
  const cell = 2;
  const columns = Math.ceil(FRAME_W / cell);
  const rows = Math.ceil(FRAME_H / cell);
  const grid = new Map();
  const put = (dot) => {
    const key = Math.floor(dot.y / cell) * columns + Math.floor(dot.x / cell);
    const list = grid.get(key);
    if (list) list.push(dot);
    else grid.set(key, [dot]);
  };
  obstacles.forEach(put);
  const dots = [];
  for (let attempt = 0; attempt < tries; attempt++) {
    const x = region.left + random() * region.width;
    const y = region.top + random() * region.height;
    const spacing = spacingAt(x, y);
    if (!spacing) continue;
    const reach = Math.ceil(spacing / cell);
    const cx = Math.floor(x / cell);
    const cy = Math.floor(y / cell);
    let free = true;
    for (let gy = Math.max(0, cy - reach); free && gy <= Math.min(rows - 1, cy + reach); gy++) {
      for (let gx = Math.max(0, cx - reach); gx <= Math.min(columns - 1, cx + reach); gx++) {
        const list = grid.get(gy * columns + gx);
        if (!list) continue;
        if (list.some((dot) => Math.hypot(dot.x - x, dot.y - y) < spacing)) {
          free = false;
          break;
        }
      }
    }
    if (!free) continue;
    const dot = { x, y };
    put(dot);
    dots.push(dot);
  }
  return dots;
}

/** Distance between dots of radius `radius` that covers the share `shade` of the surface. */
function spacingForShade(shade, radius) {
  if (shade < 0.012) return 0;
  const perArea = -Math.log(1 - Math.min(shade, 0.97)) / (Math.PI * radius * radius);
  return Math.sqrt(0.68 / perArea);
}

const UNCUT = frameState(0);
const OPEN = frameState(FRAME_COUNT - 1);

/** Frame rectangle that holds every pixel the score ever changes, padded. */
function scoreZone(padding) {
  let left = FRAME_W;
  let top = FRAME_H;
  let right = 0;
  let bottom = 0;
  for (let y = 0; y < FRAME_H; y++) {
    for (let x = 0; x < FRAME_W; x++) {
      const hit = hitLoaf(x + 0.5, y + 0.5);
      if (!hit || !scoreRegion(hit.x, hit.y, OPEN)) continue;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  left = Math.max(0, left - padding);
  top = Math.max(0, top - padding);
  right = Math.min(FRAME_W - 1, right + padding);
  bottom = Math.min(FRAME_H - 1, bottom + padding);
  return { left, top, width: right - left + 1, height: bottom - top + 1 };
}
const ZONE = scoreZone(10);
const inZone = (dot) =>
  dot.x >= ZONE.left &&
  dot.x < ZONE.left + ZONE.width &&
  dot.y >= ZONE.top &&
  dot.y < ZONE.top + ZONE.height;

/**
 * Writes body and cut sprite of a version. `dotsOfFrame(frame)` returns every
 * dot `{x, y, r}` of that frame in frame px; dots outside the zone must be the
 * same in every frame. `scale` is layer px per frame px.
 */
async function writeVersion(name, dotsOfFrame, scale = 1) {
  const body = createLayer(Math.round(FRAME_W * scale), Math.round(FRAME_H * scale));
  const last = dotsOfFrame(FRAME_COUNT - 1);
  for (const dot of last) if (!inZone(dot)) drawDot(body, dot.x, dot.y, dot.r, scale);
  await writeWebp(`loaf-${name}-body.webp`, layerToRgba(body), body.width, body.height);

  const zoneWidth = Math.round(ZONE.width * scale);
  const zoneHeight = Math.round(ZONE.height * scale);
  const sprite = Buffer.alloc(zoneWidth * zoneHeight * FRAME_COUNT * 4);
  for (let frame = 0; frame < FRAME_COUNT; frame++) {
    const layer = createLayer(zoneWidth, zoneHeight);
    for (const dot of dotsOfFrame(frame)) {
      if (inZone(dot)) drawDot(layer, dot.x, dot.y, dot.r, scale, ZONE.left, ZONE.top);
    }
    layerToRgba(layer).copy(sprite, frame * zoneWidth * zoneHeight * 4);
  }
  await writeWebp(`loaf-${name}-cut.webp`, sprite, zoneWidth, zoneHeight * FRAME_COUNT);
  console.log(`loaf ${name}: ${last.length} dots in the open frame`);
}

// ───────── version a: one dot size, the density follows the light ─────────
function versionA() {
  const radius = 1.2;
  const whole = { left: 0, top: 0, width: FRAME_W, height: FRAME_H };
  // The body without any score: the same dots in every frame.
  const base = throwDarts({
    random: randomSource(2202),
    tries: 2600000,
    region: whole,
    spacingAt: (x, y) => {
      const tone = toneAt(x, y, UNCUT);
      if (!tone.part) return 0;
      let shade = tone.shade;
      if (tone.part === 'body') shade *= 1 - 0.6 * flourBand(tone.hit);
      return spacingForShade(shade, radius);
    },
  });
  // The gash at its widest, solid; each frame takes the dots inside its own gash.
  const gash = throwDarts({
    random: randomSource(22021),
    tries: 500000,
    region: ZONE,
    spacingAt: (x, y) => (toneAt(x, y, OPEN).part === 'gash' ? 1.15 : 0),
  }).map((dot, index) => ({ ...dot, pick: hash2(index, 31) }));
  return (frame) => {
    const state = frameState(frame);
    const dots = [];
    for (const dot of base) {
      if (toneAt(dot.x, dot.y, state).part === 'ear') continue;
      dots.push({ x: dot.x, y: dot.y, r: radius });
    }
    for (const dot of gash) {
      const tone = toneAt(dot.x, dot.y, state);
      if (tone.part === 'gash' && dot.pick < tone.shade)
        dots.push({ x: dot.x, y: dot.y, r: radius });
    }
    return dots;
  };
}

// ───────── version b: stipple engraving, three sizes, basket rings as rows ─────────
function versionB() {
  const SIZES = [0.65, 1.1, 1.6];
  const dotsOnRings = [];
  // Two rows per ring of the basket, traced on the upper half of the loaf.
  for (let ring = 1; ring <= RING_COUNT; ring++) {
    for (let row = 0; row < 2; row++) {
      const turns = ring - 0.5 + (row === 0 ? -0.13 : 0.13);
      const rowSeed = ring * 10 + row;
      let previous = null;
      let travelled = 0;
      let nextAt = hash2(rowSeed, 5) * 4;
      let index = 0;
      const steps = 2400;
      for (let step = 0; step <= steps; step++) {
        const angle = (step / steps) * 2 * Math.PI;
        const wobble =
          0.012 * Math.sin(3 * angle + 1.3) +
          0.007 * Math.sin(7 * angle + 0.4) +
          0.02 * (noise1(angle * 2.2, rowSeed) - 0.5);
        const radius = turns / RING_COUNT - wobble;
        if (radius <= 0 || radius >= 0.985) continue;
        const x = radius * Math.cos(angle) * HALF_LENGTH;
        const y = radius * Math.sin(angle) * HALF_WIDTH;
        const z = CENTRE_HEIGHT + HALF_HEIGHT * Math.sqrt(1 - radius * radius);
        const normal = normalize([
          x / (HALF_LENGTH * HALF_LENGTH),
          y / (HALF_WIDTH * HALF_WIDTH),
          (z - CENTRE_HEIGHT) / (HALF_HEIGHT * HALF_HEIGHT),
        ]);
        const facing = normal[1] * -COS_E + normal[2] * SIN_E;
        const [sx, sy] = worldToScreen(x, y, z);
        if (previous) travelled += Math.hypot(sx - previous[0], sy - previous[1]);
        previous = [sx, sy];
        if (facing <= 0.02 || travelled < nextAt) continue;
        const shade = bodyShade({ x, y, z, normal });
        const size = shade < 0.16 ? 0 : shade < 0.4 ? 1 : 2;
        // The rows break off in the light and have gaps everywhere.
        const gapNoise = noise1(angle * (5 + ring * 1.7), rowSeed + 77);
        const keep = shade > 0.035 && gapNoise < 0.5 + shade * 1.1;
        const dotRadius = SIZES[size];
        nextAt = travelled + dotRadius * (2.3 + (1 - shade) * 1.6) + hash2(index, rowSeed) * 0.8;
        index += 1;
        if (!keep) continue;
        dotsOnRings.push({
          x: sx + (hash2(index, rowSeed + 1) - 0.5) * 1.1,
          y: sy + (hash2(index, rowSeed + 2) - 0.5) * 1.1,
          r: dotRadius,
          planX: x,
          planY: y,
        });
      }
    }
  }
  const whole = { left: 0, top: 0, width: FRAME_W, height: FRAME_H };
  // Loose dots between the rows, only in the shadow, and the foot of the loaf.
  const loose = throwDarts({
    random: randomSource(22022),
    tries: 900000,
    region: whole,
    obstacles: dotsOnRings.map((dot) => ({ x: dot.x, y: dot.y })),
    spacingAt: (x, y) => {
      const tone = toneAt(x, y, UNCUT);
      if (tone.part !== 'body') return 0;
      const share = clamp((tone.shade - 0.34) / 0.55) * 0.62;
      return share > 0.02 ? spacingForShade(share, 1.25) : 0;
    },
  }).map((dot) => {
    const shade = toneAt(dot.x, dot.y, UNCUT).shade;
    const pick = hash2(Math.round(dot.x * 7), Math.round(dot.y * 7));
    const size = pick < (shade - 0.45) * 1.1 ? 2 : pick < shade * 0.95 ? 1 : 0;
    return { ...dot, r: SIZES[size] };
  });
  const shadow = throwDarts({
    random: randomSource(22023),
    tries: 400000,
    region: whole,
    spacingAt: (x, y) => {
      const tone = toneAt(x, y, UNCUT);
      return tone.part === 'board' ? 3.4 - tone.shade * 0.9 : 0;
    },
  }).map((dot) => ({
    ...dot,
    r: hash2(Math.round(dot.x * 5), Math.round(dot.y * 5)) > 0.4 ? SIZES[2] : SIZES[1],
  }));
  const gash = throwDarts({
    random: randomSource(22024),
    tries: 500000,
    region: ZONE,
    spacingAt: (x, y) => (toneAt(x, y, OPEN).part === 'gash' ? 1.9 : 0),
  }).map((dot, index) => ({ ...dot, r: SIZES[2], pick: hash2(index, 37) }));

  return (frame) => {
    const state = frameState(frame);
    const dots = [];
    for (const dot of dotsOnRings) {
      if (scoreRegion(dot.planX, dot.planY, state)) continue;
      dots.push(dot);
    }
    for (const dot of loose) {
      const part = toneAt(dot.x, dot.y, state).part;
      if (part === 'body') dots.push(dot);
    }
    for (const dot of gash) {
      const tone = toneAt(dot.x, dot.y, state);
      if (tone.part === 'gash' && dot.pick < tone.shade) dots.push(dot);
    }
    return dots.concat(shadow);
  };
}

// ───────── version c: the raster "Teig" (offset rows), the dot size carries the light ─────────
function versionC(pitch) {
  // `pitch` in frame px; rows offset by half a pitch as in DrawingPatterns.astro.
  const half = pitch / 2;
  const points = [];
  for (let row = 0; row * half < FRAME_H + half; row++) {
    for (let column = 0; column * pitch < FRAME_W + pitch; column++) {
      points.push({
        x: column * pitch + (row % 2 ? half : 0) + half / 2,
        y: row * half + half / 2,
      });
    }
  }
  const largest = pitch * 0.36;
  return (frame) => {
    const state = frameState(frame);
    const dots = [];
    for (const point of points) {
      const tone = toneAt(point.x, point.y, state);
      if (!tone.part) continue;
      let shade = tone.shade;
      if (tone.part === 'body') shade *= 1 - 0.55 * flourBand(tone.hit);
      if (tone.part === 'board' && shade < 0.6) continue;
      if (shade < 0.012) continue;
      dots.push({ x: point.x, y: point.y, r: Math.max(pitch * 0.045, largest * Math.sqrt(shade)) });
    }
    return dots;
  };
}

// ───────── version d: a stack of profiles, hidden lines removed ─────────
function versionD() {
  const PROFILE_COUNT = 30;
  const scale = 2; // mask px per frame px
  const maskWidth = FRAME_W * scale;
  const maskHeight = FRAME_H * scale;
  const mask = new Uint8Array(maskWidth * maskHeight);
  // In this view the score runs from the front to the back, so every profile shows it as a notch.
  const notchX = (y) => 0.9 + 0.11 * y + 0.5 * Math.sin(y * 0.33);
  const paths = [];
  const baseAngle = Math.asin(CENTRE_HEIGHT / HALF_HEIGHT);
  for (let profile = 0; profile < PROFILE_COUNT; profile++) {
    const y = -HALF_WIDTH * 0.965 + (profile / (PROFILE_COUNT - 1)) * HALF_WIDTH * 1.93;
    const span = Math.sqrt(1 - (y / HALF_WIDTH) ** 2); // the section is an ellipse scaled by this
    const depth = Math.pow(clamp(1 - (y / (HALF_WIDTH * 0.8)) ** 2), 0.8); // notch fades to both ends
    const centre = notchX(y);
    const points = [];
    const samples = 220;
    for (let sample = 0; sample <= samples; sample++) {
      // From the left foot over the top to the right foot.
      const angle = Math.PI + baseAngle - (sample / samples) * (Math.PI + 2 * baseAngle);
      let x = HALF_LENGTH * span * Math.cos(angle);
      let z = CENTRE_HEIGHT + HALF_HEIGHT * span * Math.sin(angle);
      if (z < 0) z = 0;
      // Notch with ear: a cut that falls steeply on the right and lifts a lip on the left.
      const offset = (x - centre) / 1.0;
      if (depth > 0 && Math.sin(angle) > 0.3) {
        const lip = 0.75 * depth * Math.exp(-(((offset + 0.75) / 0.6) ** 2));
        const cut = 1.25 * depth * Math.exp(-(((offset - 0.25) / 0.55) ** 2));
        z += lip - cut;
        x -= 0.35 * depth * Math.exp(-(((offset + 0.3) / 0.5) ** 2));
      }
      points.push(worldToScreen(x, y, z));
    }
    // Visible runs: points that no nearer profile covers.
    let run = [];
    const runs = [];
    for (const [sx, sy] of points) {
      const mx = Math.round(sx * scale);
      const my = Math.round(sy * scale);
      const hidden =
        mx < 0 || my < 0 || mx >= maskWidth || my >= maskHeight || mask[my * maskWidth + mx] === 1;
      if (hidden) {
        if (run.length > 1) runs.push(run);
        run = [];
      } else run.push([sx, sy]);
    }
    if (run.length > 1) runs.push(run);
    for (const visible of runs) {
      paths.push('M' + visible.map(([sx, sy]) => `${sx.toFixed(1)} ${sy.toFixed(1)}`).join('L'));
    }
    // The profile now covers what lies behind it: fill its polygon into the mask (scanlines).
    const polygon = points.map(([sx, sy]) => [sx * scale, sy * scale]);
    let low = Infinity;
    let high = -Infinity;
    for (const [, py] of polygon) {
      low = Math.min(low, py);
      high = Math.max(high, py);
    }
    for (
      let my = Math.max(0, Math.floor(low));
      my <= Math.min(maskHeight - 1, Math.ceil(high));
      my++
    ) {
      const crossings = [];
      for (let index = 0; index < polygon.length; index++) {
        const [ax, ay] = polygon[index];
        const [bx, by] = polygon[(index + 1) % polygon.length];
        if (ay <= my !== by <= my) crossings.push(ax + ((my - ay) / (by - ay)) * (bx - ax));
      }
      crossings.sort((first, second) => first - second);
      for (let pair = 0; pair + 1 < crossings.length; pair += 2) {
        const from = Math.max(0, Math.ceil(crossings[pair] + 1.5));
        const to = Math.min(maskWidth - 1, Math.floor(crossings[pair + 1] - 1.5));
        for (let mx = from; mx <= to; mx++)
          mask[(my + 3 < maskHeight ? my + 3 : my) * maskWidth + mx] = 1;
      }
    }
  }
  // The front half of the loaf's foot on the board: the profiles stand on it.
  const footShare = Math.cos(baseAngle);
  const foot = [];
  for (let step = 0; step <= 90; step++) {
    const angle = Math.PI + (step / 90) * Math.PI;
    const [sx, sy] = worldToScreen(
      HALF_LENGTH * footShare * Math.cos(angle),
      HALF_WIDTH * footShare * Math.sin(angle),
      0,
    );
    foot.push(`${sx.toFixed(1)} ${sy.toFixed(1)}`);
  }
  paths.push('M' + foot.join('L'));
  // The standing line touches the foot at its nearest point and runs on to both sides.
  const [, standY] = worldToScreen(0, -HALF_WIDTH * footShare, 0);
  const svg = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${FRAME_W} ${FRAME_H}" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">`,
    `<path class="loaf-stack__profiles" vector-effect="non-scaling-stroke" d="${paths.join('')}"/>`,
    `<path class="loaf-stack__stand" vector-effect="non-scaling-stroke" d="M24 ${standY.toFixed(1)}H${FRAME_W - 24}"/>`,
    '</svg>',
  ].join('');
  writeFileSync(join(OUT, 'loaf-stack.svg'), svg + '\n');
  console.log(`loaf d: ${paths.length} visible runs, ${svg.length} bytes`);
}

await writeVersion('a', versionA());
await writeVersion('b', versionB());
// c: the grid is 6 CSS px where the loaf is shown at about 700 px (desktop,
// drawn at double size) and at about 350 px (phone).
await writeVersion('c', versionC(6 * (FRAME_W / 700)), 1400 / FRAME_W);
await writeVersion('c-small', versionC(6 * (FRAME_W / 350)), 700 / FRAME_W);
versionD();
writeFileSync(
  join(OUT, 'loaf-zones.json'),
  JSON.stringify(
    { frame: { width: FRAME_W, height: FRAME_H }, frames: FRAME_COUNT, zone: ZONE },
    null,
    2,
  ) + '\n',
);
console.log('zone', ZONE);
