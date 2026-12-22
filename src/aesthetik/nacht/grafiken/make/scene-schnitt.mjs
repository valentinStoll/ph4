// G4, the score (bake step of the work plan: "leicht bemehlen und oben etwa
// 1 cm tief schräg einschneiden"). The dough, turned out of its basket and
// dusted, seen from above at 52°. The blade comes in low from the left, goes
// through the skin in one pull, a slight bow, not ruled, and lifts off. Behind
// it the skin gives way: the cut opens a little, at once and then slowly more,
// as cold dough does. The flour cannot stretch: it tears along both edges.
//
// The tool is black, the one dark thing in the picture. Lengths in cm, 26 px a cm.
import { clamp, mix, noise1, noise2, smooth } from './stipple-kit.mjs';

const FRAME_W = 760;
const FRAME_H = 600;
const PX = 26;
const CX = 340;
const BOARD = 362; // screen y of the point under the dough's centre
const ELEVATION = (52 * Math.PI) / 180;
const SIN_E = Math.sin(ELEVATION);
const COS_E = Math.cos(ELEVATION);
const LIGHT = normalize([-0.72, -0.25, 0.6]); // as on the loaf: upper left, a little from the front
const RING_COUNT = 8;

/** The scored dough of the home page's loaf: half axes and the height of the widest girth. */
const SHAPE = { length: 12.1, width: 9.6, height: 5.3, girth: 1.3 };

function normalize([x, y, z]) {
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
}
const project = (x, y, z) => ({
  x: CX + x * PX,
  y: BOARD - (y * SIN_E + z * COS_E) * PX,
});

// ───────── the cut, on the plan of the dough ─────────
const CUT_FROM = -9.7;
const CUT_TO = 9.9;
const CUT_WIDTH = 1.0; // how far it opens at its widest
const REACH = 2.8; // how far the skin gives way to each side
const along = (x) => (x - (CUT_FROM + CUT_TO) / 2) / ((CUT_TO - CUT_FROM) / 2);
const lens = (x) => Math.max(0, 1 - along(x) ** 2);
const onCut = (x) => x > CUT_FROM && x < CUT_TO;
/** Drawn by hand: a bow, a small hook where the blade goes in, never quite even. */
const cutY = (x) =>
  -1.9 +
  0.05 * x +
  0.042 * (x - 0.8) ** 2 +
  0.5 * (noise1(x * 0.45, 7) - 0.5) +
  0.5 * Math.exp(-(x - CUT_FROM) / 0.7);
const widthAt = (x, open) => CUT_WIDTH * Math.pow(lens(x), 0.55) * open;

// ───────── time ─────────
const PULL_FROM = 0.15;
const PULL_TO = 0.63;
const OPENS = 0.3; // share of the film a place takes to open
/** How far along the cut the blade is: it starts with a little care, then one pull. */
function pullAt(t) {
  const x = clamp((t - PULL_FROM) / (PULL_TO - PULL_FROM));
  return mix(x, smooth(x), 0.75);
}
const bladeX = (t) => mix(CUT_FROM, CUT_TO, pullAt(t));
/** When the blade passes x. */
function passAt(x) {
  const share = clamp((x - CUT_FROM) / (CUT_TO - CUT_FROM));
  let low = PULL_FROM;
  let high = PULL_TO;
  for (let step = 0; step < 24; step++) {
    const middle = (low + high) / 2;
    if (pullAt(middle) < share) low = middle;
    else high = middle;
  }
  return low;
}
/** A place opens at once as the blade passes, then slowly more. */
const openCurve = (u) => 0.5 * smooth(u / 0.1) + 0.5 * smooth((u - 0.06) / 0.94);
const openAt = (x, t) => openCurve(clamp((t - passAt(x)) / OPENS));

// ───────── the dough ─────────
/** A point of the skin, or of the cut's face, in the world; null when it is not on the dough. */
function place(point, open) {
  let { x } = point;
  let y;
  let sink = 0;
  let upper = true;
  if (point.kind === 'skin') {
    y = point.y;
    upper = point.upper;
    if (upper && onCut(x)) {
      const off = y - cutY(x);
      const distance = Math.abs(off);
      if (distance < REACH) {
        y += Math.sign(off || 1) * 0.5 * widthAt(x, open) * Math.pow(1 - distance / REACH, 1.3);
      }
    }
  } else {
    const width = widthAt(x, open);
    y = cutY(x) + (0.5 - point.across) * width;
    // A groove: the blade went in at a slant, deepest under the far edge.
    sink = 0.5 * width * Math.sin(Math.PI * Math.pow(point.across, 0.7));
  }
  const ux = x / SHAPE.length;
  const uy = y / SHAPE.width;
  const rest = 1 - ux * ux - uy * uy;
  if (rest < 0) return null;
  const uz = (upper ? 1 : -1) * Math.sqrt(rest);
  const normal = normalize([ux / SHAPE.length, uy / SHAPE.width, uz / SHAPE.height]);
  const wx = SHAPE.length * ux - sink * normal[0];
  const wy = SHAPE.width * uy - sink * normal[1];
  const wz = SHAPE.girth + SHAPE.height * uz - sink * normal[2];
  const facing = normal[1] * -COS_E + normal[2] * SIN_E;
  return { ...project(wx, wy, wz), normal, z: wz, facing, seen: facing > 0.015 && wz >= 0 };
}

/** 0 … 1: how much flour of the proofing basket lies here (light rings), as on the loaf. */
function flourBand(x, y) {
  const angle = Math.atan2(y / SHAPE.width, x / SHAPE.length);
  const radius = Math.hypot(x / SHAPE.length, y / SHAPE.width);
  if (radius > 0.97) return 0;
  const wobble = 0.012 * Math.sin(3 * angle + 1.3) + 0.007 * Math.sin(7 * angle + 0.4);
  const wave = 0.5 + 0.5 * Math.cos(2 * Math.PI * (radius + wobble) * RING_COUNT);
  return smooth((wave - 0.45) / 0.3) * smooth((0.97 - radius) / 0.06);
}
function bodyShade(normal, z, facing) {
  const lit = normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2];
  let shade = 0.02 + 0.9 * Math.pow(clamp((0.93 - lit) / 1.3), 1.25);
  const foot = clamp(1 - z / 1.6);
  shade = Math.max(shade, foot * 0.5 * clamp(lit + 0.6));
  shade -= 0.3 * foot * clamp(-lit * 1.5);
  shade += 0.1 * Math.pow(1 - clamp(facing), 4);
  return clamp(shade, 0, 0.93);
}

function doughTone(point, t) {
  const open = onCut(point.x) ? openAt(point.x, t) : 0;
  const spot = place(point, open);
  if (!spot || !spot.seen) return 0;
  if (point.kind === 'face') {
    if (open <= 0) return 0;
    const width = widthAt(point.x, open);
    const full = widthAt(point.x, 1);
    // The far edge overhangs: under it the cut is black. The face below it is
    // moist dough, darker than the floured skin, with small bubbles cut open.
    const depth = point.across * width;
    const shadow = 0.95 * (1 - smooth((depth - 0.1 - 0.16 * width) / 0.12));
    let face = 0.34 - 0.14 * point.across + 0.1 * (noise2(point.x * 7, point.across * 5, 23) - 0.5);
    face += 0.4 * smooth((noise2(point.x * 11, point.across * 6, 24) - 0.72) / 0.08);
    return Math.max(shadow, face) * (full > 0 ? width / full : 0);
  }
  let shade = bodyShade(spot.normal, spot.z, spot.facing);
  if (point.upper) {
    // Dusted all over ("leicht bemehlen"), more where the rings of the basket are.
    shade *= 0.9 - 0.55 * flourBand(point.x, point.y);
    if (onCut(point.x)) {
      const off = point.y - cutY(point.x);
      const distance = Math.abs(off);
      const taper = Math.pow(lens(point.x), 0.3);
      // The bare lip: the blade pushes the flour off the very edge.
      shade = Math.max(
        shade,
        0.7 * smooth(open * 4) * taper * (1 - smooth((distance - 0.05) / 0.07)),
      );
      // Flour does not stretch: where the skin gives way it tears across, in
      // short cracks from the edge outwards, no two alike.
      const side = off < 0 ? 1 : 2;
      const CRACK_CELL = 1.25; // cm of the cut that holds at most one crack
      const shift = side * 0.41;
      const cell = Math.floor(point.x / CRACK_CELL + shift);
      if (noise1(cell * 1.7, 30 + side) > 0.36) {
        const crackX = (cell - shift + 0.15 + 0.7 * noise1(cell * 3.3, 32 + side)) * CRACK_CELL;
        const reach = (0.18 + 0.6 * noise1(cell * 2.1, 34 + side)) * taper * smooth(open * 1.4);
        const slant = (noise1(cell * 5.3, 36 + side) - 0.5) * 0.7;
        const from = Math.abs(point.x - crackX - slant * distance);
        if (distance < reach) {
          const fine = 0.03 * (1 - 0.7 * (distance / reach));
          shade = Math.max(shade, 0.85 * (1 - smooth((from - fine) / 0.03)));
        }
      }
      // And a little shade where the far edge lifts.
      if (off > 0) shade += 0.1 * open * taper * (1 - smooth(distance / 0.7));
    }
  }
  return clamp(shade, 0, 0.95);
}

/** View ray of a frame pixel against the dough: true when the dough covers the board there. */
function coversBoard(sx, sy) {
  const u = (sx - CX) / PX;
  const v = (BOARD - sy) / PX;
  const ox = u / SHAPE.length;
  const oy = (v * SIN_E) / SHAPE.width;
  const oz = (v * COS_E - SHAPE.girth) / SHAPE.height;
  const dy = COS_E / SHAPE.width;
  const dz = -SIN_E / SHAPE.height;
  const a = dy * dy + dz * dz;
  const b = 2 * (oy * dy + oz * dz);
  const c = ox * ox + oy * oy + oz * oz - 1;
  const discriminant = b * b - 4 * a * c;
  if (discriminant < 0) return false;
  const hit = (-b - Math.sqrt(discriminant)) / (2 * a);
  return v * COS_E - hit * SIN_E >= 0;
}
/** Narrow contact shadow on the board, thrown to the right and to the front. */
function boardTone(point) {
  if (coversBoard(point.sx, point.sy)) return 0;
  const x = (point.sx - CX) / PX;
  const y = (BOARD - point.sy) / PX / SIN_E;
  const distance = Math.hypot(
    (x - 0.75) / (SHAPE.length * 0.975),
    (y + 0.7) / (SHAPE.width * 0.985),
  );
  if (distance >= 1) return 0;
  const shade = 0.95 * smooth((1 - distance) / 0.04);
  return shade < 0.3 ? 0 : shade;
}

// ───────── the blade ─────────
const BLADE_LENGTH = 4.3 * PX;
const BLADE_WIDTH = 1.25 * PX;
const HANDLE_LENGTH = 8 * PX;
const HANDLE_WIDTH = 0.5 * PX;
const TILT = (40 * Math.PI) / 180; // the handle leads, up and to the right
const AXIS = [Math.cos(TILT), -Math.sin(TILT)];
const SIDE = [-Math.sin(TILT), -Math.cos(TILT)];
/** Where the blade's corner is on the frame. */
function tipAt(t) {
  const x = bladeX(t);
  const spot = place({ kind: 'skin', x, y: cutY(x), upper: true }, 0);
  // It comes in low from the left and leaves upwards.
  const before = 1 - smooth((t - 0.03) / (PULL_FROM - 0.03));
  const after = smooth((t - PULL_TO) / 0.16);
  return {
    x: spot.x - 64 * before - 34 * after,
    y: spot.y - 30 * before - 74 * after,
  };
}
const TIP_START = tipAt(0);
const TIP_END = tipAt(1);
const travelX = (t) => (tipAt(t).x - TIP_START.x) / (TIP_END.x - TIP_START.x);
const travelY = (t) => (tipAt(t).y - TIP_START.y) / (TIP_END.y - TIP_START.y);

function toolTone(point) {
  if (point.kind === 'handle') {
    // A dark stick with one dull light along it.
    const edge = Math.min(point.b, 1 - point.b);
    return edge < 0.16 ? 0.95 : 0.93 - 0.34 * smooth((0.34 - Math.abs(point.b - 0.36)) / 0.2);
  }
  // Blued steel: black, a ground bevel as a thin light line above the edge,
  // and the slot of a razor blade, through which the dough shows.
  const slotA = Math.abs(point.a - 0.5) / 0.3;
  const slotB = Math.abs(point.b - 0.52) / 0.13;
  if (slotA < 1 && slotB < 1 && Math.hypot(Math.max(0, slotA - 0.8) / 0.2, slotB) < 1) return 0;
  if (point.b > 0.1 && point.b < 0.19) return 0.25;
  return 0.94;
}

export function schnittScene() {
  const tones = {
    skin: doughTone,
    face: doughTone,
    board: boardTone,
    blade: toolTone,
    handle: toolTone,
  };
  const toolPose = (point, x, y) => {
    const tipX = TIP_START.x + x * (TIP_END.x - TIP_START.x);
    const tipY = TIP_START.y + y * (TIP_END.y - TIP_START.y);
    if (point.kind === 'blade') {
      return {
        x: tipX + AXIS[0] * point.a * BLADE_LENGTH + SIDE[0] * point.b * BLADE_WIDTH,
        y: tipY + AXIS[1] * point.a * BLADE_LENGTH + SIDE[1] * point.b * BLADE_WIDTH,
      };
    }
    // The stick runs through the blade's slot and on to the hand.
    const start = 0.18 * BLADE_LENGTH;
    const across = 0.52 * BLADE_WIDTH + (point.b - 0.5) * HANDLE_WIDTH;
    return {
      x: tipX + AXIS[0] * (start + point.a * HANDLE_LENGTH) + SIDE[0] * across,
      y: tipY + AXIS[1] * (start + point.a * HANDLE_LENGTH) + SIDE[1] * across,
    };
  };
  return {
    name: 'schnitt',
    frameW: FRAME_W,
    frameH: FRAME_H,
    durationMs: 5500,
    seed: 64201,
    effort: 1.5,
    sampleCount: 193,
    channels: [
      { name: 'open', curve: openCurve, unit: 0.12, duration: OPENS },
      { name: 'blade-x', curve: travelX, unit: 5.2 },
      { name: 'blade-y', curve: travelY, unit: 1.2 },
    ],
    layers: [
      {
        name: 'dough',
        sources: [
          {
            share: 1,
            draw: (random) => {
              const uz = -0.27 + 1.27 * random();
              const angle = 2 * Math.PI * random();
              const ring = Math.sqrt(1 - uz * uz);
              return {
                kind: 'skin',
                x: SHAPE.length * ring * Math.cos(angle),
                y: SHAPE.width * ring * Math.sin(angle),
                upper: uz >= 0,
              };
            },
          },
          {
            share: 0.1,
            draw: (random) => ({
              kind: 'face',
              x: CUT_FROM + (CUT_TO - CUT_FROM) * random(),
              across: random(),
            }),
          },
          {
            share: 0.3,
            draw: (random) => ({
              kind: 'board',
              sx: FRAME_W * random(),
              sy: BOARD - 40 + (FRAME_H - BOARD + 40) * random(),
            }),
          },
        ],
      },
      {
        // The tool lies over the dough: spaced on its own.
        name: 'tool',
        grid: 'tool',
        sources: [
          { share: 0.12, draw: (random) => ({ kind: 'blade', a: random(), b: random() }) },
          { share: 0.14, draw: (random) => ({ kind: 'handle', a: random(), b: random() }) },
        ],
      },
    ],
    starts: (point) =>
      point.kind === 'skin' || point.kind === 'face' ? [passAt(point.x), 0, 0] : null,
    pose(point, [open, x, y]) {
      if (point.kind === 'board') return { x: point.sx, y: point.sy };
      if (point.kind === 'blade' || point.kind === 'handle') return toolPose(point, x, y);
      const spot = place(point, open);
      return spot ? { x: spot.x, y: spot.y } : null;
    },
    tone: (point, t) => tones[point.kind](point, t),
  };
}
