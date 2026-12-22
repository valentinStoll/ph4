// G2, the crumb: a loaf cut across, seen straight on. The film is the bake
// from the inside: the dough with its small bubbles of the fermentation
// rises, far more in height than in width; the gas expands and the bubbles
// open into the alveoli, each at its own pace; the flap of the score lifts
// into the ear; the crust browns from the outside in, the foot first, the
// ear's tip last and darkest.
//
// After Valentin's photos weizenbrot-krume-mittig.jpg and mischbrot-krume.jpg:
// irregular, slanted alveoli, small and dense at the crust and the foot, the
// ear as a horn on the upper right. Lengths in cm, 30 px a cm.
import { clamp, mix, noise1, noise2, randomSource, smooth } from './stipple-kit.mjs';

const FRAME_W = 760;
const FRAME_H = 460;
const PX = 30;
const CX = 372;
const BOARD = 418; // screen y of the board

const RAW = { half: 10.4, height: 6.7 };
const BAKED = { half: 11, height: 10.6 };
const EAR_AT = 0.4; // where the score sits, as a share of the half width
const EAR_HEIGHT = 1.6;
const EAR_LEAN = 1.25;
/** Height of the widest girth: the foot is rounded up to it. */
const GIRTH = { raw: 1.1, baked: 1.7 };

// ───────── the movements (as on the loaf of the home page) ─────────
function riseAt(t) {
  const x = clamp((t - 0.05) / 0.63);
  const climb = (1 - Math.pow(1 - x, 2.4)) * smooth(x / 0.22);
  return 1.02 * climb - 0.02 * smooth((t - 0.7) / 0.3);
}
const earAt = (t) => smooth((t - 0.48) / 0.3);
const crustAt = (t) => smooth((t - 0.42) / 0.52);

// ───────── the outline ─────────
const dome = (u) => Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2.5)) * (1 + 0.05 * u);
/** The flap of the score: rises slowly from the left, drops off at the cut. */
function flap(u) {
  if (u <= EAR_AT) return Math.pow(smooth((u - (EAR_AT - 0.24)) / 0.24), 2.4);
  return 1 - smooth((u - EAR_AT) / 0.035);
}
/** The burst right of the ear: the surface that tears open swells a little. */
const burst = (u) => Math.exp(-(((u - 0.61) / 0.15) ** 2));
const girthAt = (rise) => mix(GIRTH.raw, GIRTH.baked, rise);
const footAt = (u, rise) => girthAt(rise) * (1 - Math.pow(1 - Math.abs(u) ** 3.4, 1 / 3.4));
function topAt(u, rise, ear) {
  const girth = girthAt(rise);
  const height = mix(RAW.height, BAKED.height, rise);
  return girth + dome(u) * (height - girth) + 0.5 * rise * burst(u) + EAR_HEIGHT * ear * flap(u);
}
const thicknessAt = (u, rise, ear) => topAt(u, rise, ear) - footAt(u, rise);

/** Where a point of the dough (u across, v up) is, in cm from the foot's centre. */
function where(point, rise, ear) {
  const half = mix(RAW.half, BAKED.half, rise);
  const y = footAt(point.u, rise) + point.v * thicknessAt(point.u, rise, ear);
  // The ear leans over the burst.
  const x = point.u * half + EAR_LEAN * ear * flap(point.u) * point.v ** 9;
  return { x, y };
}

// ───────── the alveoli, placed on the baked slice ─────────
const poreRandom = randomSource(9917);
const pores = [];
function insideBaked(x, y, margin) {
  const u = x / BAKED.half;
  if (Math.abs(u) >= 0.985) return false;
  return y > footAt(u, 1) + margin && y < topAt(u, 1, 0) - margin;
}
const poreSizes = [
  ...Array.from({ length: 7 }, () => 0.62 + 0.3 * poreRandom()),
  ...Array.from({ length: 34 }, () => 0.3 + 0.3 * poreRandom()),
  ...Array.from({ length: 150 }, () => 0.15 + 0.15 * poreRandom()),
  ...Array.from({ length: 520 }, () => 0.06 + 0.09 * poreRandom() ** 1.4),
];
for (const radius of poreSizes) {
  for (let attempt = 0; attempt < 300; attempt++) {
    const x = (poreRandom() * 2 - 1) * BAKED.half;
    const y = poreRandom() * (BAKED.height + 0.6);
    // Under the crust and at the foot the crumb is tight: only small ones there.
    const margin = 0.32 + radius * (radius > 0.3 ? 1.9 : 1.3);
    if (!insideBaked(x, y, margin)) continue;
    // The big ones sit in the upper half, where the dough is freest.
    if (radius > 0.45 && y < BAKED.height * 0.3) continue;
    const long = 1 + (radius > 0.2 ? 0.25 + 1.0 * poreRandom() : 0.5 * poreRandom());
    const reach = radius * Math.sqrt(long);
    const free = pores.every(
      (other) => Math.hypot(x - other.x, y - other.y) > (reach + other.reach) * 0.9 + 0.035,
    );
    if (!free) continue;
    // They lean up and to the right, towards the score; each a little differently.
    const angle = ((52 + 70 * (poreRandom() - 0.5)) * Math.PI) / 180;
    pores.push({
      x,
      y,
      radius,
      reach,
      long,
      cos: Math.cos(angle),
      sin: Math.sin(angle),
      seed: Math.floor(poreRandom() * 1e6),
      // Bubbles of the fermentation are there from the start; in the oven they open, each at its pace.
      small: 0.3 + 0.2 * poreRandom(),
      opens: 0.05 + 0.2 * poreRandom() + 0.1 * (1 - y / BAKED.height),
      takes: 0.35 + 0.25 * poreRandom(),
    });
    break;
  }
}
const CELL = 0.9;
const CELLS_X = Math.ceil((2 * BAKED.half) / CELL) + 2;
const CELLS_Y = Math.ceil((BAKED.height + 2) / CELL) + 2;
const poreCells = Array.from({ length: CELLS_X * CELLS_Y }, () => []);
const cellIndex = (x, y) =>
  clamp(Math.floor(y / CELL) + 1, 0, CELLS_Y - 1) * CELLS_X +
  clamp(Math.floor((x + BAKED.half) / CELL) + 1, 0, CELLS_X - 1);
for (const pore of pores) {
  const reach = pore.reach * 1.35;
  for (let y = pore.y - reach; y <= pore.y + reach + CELL; y += CELL)
    for (let x = pore.x - reach; x <= pore.x + reach + CELL; x += CELL) {
      const cell = poreCells[cellIndex(x, y)];
      if (!cell.includes(pore)) cell.push(pore);
    }
}

// ───────── tone ─────────
function doughTone(point, t) {
  const rise = riseAt(t);
  const ear = earAt(t);
  const crust = crustAt(t);
  const { u, v } = point;
  const thickness = thicknessAt(u, rise, ear);
  const bakedThickness = thicknessAt(u, 1, 1);
  if (thickness <= 0) return 0;
  const half = mix(RAW.half, BAKED.half, rise);
  // How much closer the dots lie than on the baked slice.
  const squeeze = (half / BAKED.half) * (thickness / bakedThickness);
  // Distances to the outline, in cm.
  const fromTop = (1 - v) * thickness;
  const fromFoot = v * thickness;
  const fromSide = (1 - Math.abs(u)) * half * 0.8;
  const fromSkin = Math.min(fromTop, fromSide);
  const onFlap = flap(u) * ear;

  // The crumb: light, a little denser towards the foot, with a fine grain.
  let shade = 0.07 + 0.05 * (1 - v) + 0.05 * (noise2(u * 60, v * 34, 5) - 0.5);

  // Alveoli, measured on the baked slice.
  const baked = where(point, 1, 0);
  for (const pore of poreCells[cellIndex(baked.x, baked.y)]) {
    const open = pore.small + (1 - pore.small) * smooth((t - pore.opens) / pore.takes);
    const dx = baked.x - pore.x;
    const dy = baked.y - pore.y;
    const along = dx * pore.cos + dy * pore.sin;
    const across = -dx * pore.sin + dy * pore.cos;
    const direction = Math.atan2(across, along);
    // No two alike: the outline wanders.
    const outline =
      1 +
      0.2 * (noise1(direction * 1.9 + 7, pore.seed) - 0.5) +
      0.12 * (noise1(direction * 4.3, pore.seed + 1) - 0.5);
    const size = pore.radius * open * outline;
    const distance = Math.hypot(along / Math.sqrt(pore.long), across * Math.sqrt(pore.long)) / size;
    if (distance >= 1.18) continue;
    const length = Math.hypot(dx, dy) || 1;
    const toLight = (-dx * 0.6 + dy * 0.8) / length;
    if (distance < 1) {
      // A hollow: its shadow lies under the edge towards the light; the far
      // wall catches the light and stays nearly white.
      const depth = 0.5 + 0.5 * toLight * Math.min(1, distance * 1.25);
      shade = 0.1 + 0.8 * Math.pow(depth, 1.5);
      if (pore.radius < 0.11) shade = 0.22 + 0.4 * depth;
      shade = Math.max(shade, 0.62 * smooth((distance - 0.86) / 0.1) * smooth(toLight + 0.75));
    } else {
      // The lit wall below it.
      shade *= 1 - 0.7 * smooth((-toLight - 0.1) / 0.6) * (1 - smooth((distance - 1) / 0.18));
    }
    break;
  }

  // The crust: a firm line from the start (the skin of the dough), then a
  // band that browns from the outside in. The foot is thickest.
  const ragged = 0.75 + 0.5 * noise1(u * 23, 41);
  const topBand = (0.3 + 0.1 * noise1(u * 9, 42)) * (1 - 0.45 * burst(u));
  const footBand = 0.3 + 0.08 * noise1(u * 7, 43);
  const browned = smooth(crust * 1.6);
  const deep = smooth(crust * 1.6 - 0.55);
  if (fromSkin < topBand * ragged) {
    const into = fromSkin / (topBand * ragged);
    shade = Math.max(shade, browned * (0.92 - 0.3 * into) * (into < 0.5 ? 1 : deep));
  }
  if (fromFoot < footBand * ragged) {
    const into = fromFoot / (footBand * ragged);
    shade = Math.max(shade, smooth(crust * 2.2) * (0.94 - 0.3 * into) * (into < 0.6 ? 1 : deep));
  }
  // Under the band the crumb is tight and a shade darker.
  shade += 0.1 * crust * (1 - smooth((Math.min(fromSkin, fromFoot) - 0.3) / 0.5));
  // The ear: all crust, and its tip chars.
  if (onFlap > 0.08) {
    const tip = smooth((v - 0.8) / 0.2) * flap(u);
    shade = Math.max(shade, (0.55 + 0.4 * deep) * tip * smooth(ear * 1.5) * crust);
  }
  // The skin and the fresh cut.
  shade = Math.max(shade, 0.9 * (1 - smooth((Math.min(fromSkin, fromFoot) - 0.03) / 0.05)));
  if (ear < 0.5 && v > 0.8) {
    const cutAt = EAR_AT + 0.02 - 0.42 * (1 - v);
    const deepEnough = v > 0.86;
    const off = Math.abs(u - cutAt) * half;
    if (deepEnough)
      shade = Math.max(shade, 0.92 * (1 - smooth(ear * 2)) * (1 - smooth((off - 0.03) / 0.04)));
  }
  return clamp(shade, 0, 0.95) * squeeze;
}

/** A narrow shadow on the board, thrown to the right. */
function boardTone(point, t) {
  const rise = riseAt(t);
  const half = mix(RAW.half, BAKED.half, rise) * PX;
  const dx = point.sx - CX - 14;
  const dy = point.sy - BOARD;
  if (dy < -1) {
    // Under the lifted corners of the foot.
    const u = (point.sx - CX) / half;
    if (Math.abs(u) >= 1 || -dy > footAt(u, rise) * PX - 1) return 0;
  }
  const distance = Math.hypot(dx / (half * 0.955), (dy - 1) / 6.5);
  if (distance >= 1) return 0;
  const shade = 0.95 * smooth((1 - distance) / 0.12);
  return shade < 0.3 ? 0 : shade;
}

export function krumeScene() {
  // Even on the slice: more tries where it is thick.
  const thickest = Math.max(
    ...Array.from({ length: 200 }, (_, index) => thicknessAt(index / 100 - 1, 1, 1)),
  );
  return {
    name: 'krume',
    frameW: FRAME_W,
    frameH: FRAME_H,
    durationMs: 7000,
    seed: 53011,
    effort: 1.5,
    channels: [
      { name: 'rise', curve: riseAt, unit: 1.1 },
      { name: 'ear', curve: earAt, unit: 0.5 },
    ],
    layers: [
      {
        name: 'slice',
        sources: [
          {
            share: 1,
            draw: (random) => {
              const u = 2 * random() - 1;
              const v = random();
              if (random() * thickest > thicknessAt(u, 1, 1)) return null;
              return { kind: 'dough', u, v };
            },
          },
        ],
      },
      {
        name: 'board',
        grid: 'board',
        sources: [
          {
            share: 0.08,
            draw: (random) => ({
              kind: 'board',
              sx: FRAME_W * random(),
              sy: BOARD - 56 + 68 * random(),
            }),
          },
        ],
      },
    ],
    pose(point, [rise, ear]) {
      if (point.kind === 'board') return { x: point.sx, y: point.sy };
      const { x, y } = where(point, rise, ear);
      return { x: CX + x * PX, y: BOARD - y * PX };
    },
    tone: (point, t) => (point.kind === 'board' ? boardTone(point, t) : doughTone(point, t)),
  };
}
