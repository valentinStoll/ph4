// G1, the starter in its jar (starter page). After feeding the starter sits
// at the rubber band; it rises to twice its height, slowly at first, fastest
// in the middle; bubbles open against the glass and grow; the surface domes.
// Version a ends there ("verdoppelt, jetzt backen"). Version b goes on: the
// dome sinks in first, then the level falls and leaves its mark on the glass.
//
// Seen from a little above (12°), light from the upper left as on the loaf.
// Lengths in cm, 30 px a cm.
import { clamp, hash2, mix, noise1, noise2, randomSource, smooth } from './stipple-kit.mjs';

const FRAME_W = 400;
const FRAME_H = 540;
const PX = 30;
const CX = 196;
const BASE = 494; // screen y of the centre of the jar's foot
const ELEVATION = (12 * Math.PI) / 180;
const SIN_E = Math.sin(ELEVATION);
const COS_E = Math.cos(ELEVATION);

const OUTER = 4.6; // radius of the jar
const INNER = 4.25;
const JAR_HEIGHT = 13.2;
const FLOOR = 0.8; // thickness of the glass foot
const BEAD = 0.5; // height of the rim's bead
const START_HEIGHT = 3.6; // the starter after feeding
const BAND_HEIGHT = 0.5;
const DOME = 0.6;
const LIGHT = [-0.72, 0.45]; // on the wall: from the left, a little from the front

const project = (x, y, z) => ({ x: CX + x * PX, y: BASE - (z * COS_E - y * SIN_E) * PX });

/** The two versions: how far the level has risen (0 fed … 1 doubled) and the dome. */
const VERSIONS = {
  a: {
    durationMs: 6500,
    peakAt: 1,
    rise: (t) => Math.pow(smooth((t - 0.07) / 0.8), 1.15),
    dome: (t) => 0.08 + 0.92 * smooth((t - 0.3) / 0.58),
  },
  b: {
    durationMs: 8500,
    peakAt: 0.64,
    rise: (t) =>
      Math.pow(smooth((t - 0.05) / 0.56), 1.15) - 0.42 * Math.pow(smooth((t - 0.7) / 0.25), 0.9),
    dome: (t) => 0.08 + 0.92 * smooth((t - 0.2) / 0.4) - 2.05 * smooth((t - 0.64) / 0.2),
  },
};

export function starterScene(version) {
  const { durationMs, peakAt, rise, dome } = VERSIONS[version];
  const heightAt = (riseValue) => START_HEIGHT * (1 + riseValue);
  const PEAK_HEIGHT = heightAt(1);
  const falls = version === 'b';

  // ───────── bubbles against the glass, in the starter's own coordinates ─────────
  // a: angle on the wall (−π/2 left … π/2 right), m: share of the height.
  const bubbleRandom = randomSource(4407);
  const bubbles = [];
  const sizes = [
    ...Array.from({ length: 4 }, () => 0.68 + 0.3 * bubbleRandom()),
    ...Array.from({ length: 18 }, () => 0.34 + 0.26 * bubbleRandom()),
    ...Array.from({ length: 170 }, () => 0.1 + 0.2 * bubbleRandom() ** 1.5),
  ];
  for (const radius of sizes) {
    for (let attempt = 0; attempt < 400; attempt++) {
      const a = (bubbleRandom() - 0.5) * Math.PI * 0.97;
      // Fewer near the floor, where the starter is dense; none cut by the surface.
      const m = 0.06 + 0.9 * Math.pow(bubbleRandom(), 0.72);
      const margin = radius / PEAK_HEIGHT;
      if (m - margin < 0.02 || m + margin > 0.975) continue;
      const free = bubbles.every(
        (other) =>
          Math.hypot(INNER * (a - other.a), PEAK_HEIGHT * (m - other.m)) >
          (radius + other.radius) * 1.06 + 0.06,
      );
      if (!free) continue;
      const big = clamp((radius - 0.1) / 0.6);
      bubbles.push({
        a,
        m,
        radius,
        // Small ones come all through the rise; the big ones start early and take long.
        born: mix(0.1 + 0.62 * bubbleRandom(), 0.1 + 0.2 * bubbleRandom(), big) * peakAt,
        grows: mix(0.14, 0.52, big) * peakAt,
        flat: 0.82 + 0.16 * bubbleRandom(),
      });
      break;
    }
  }
  // Lookup by cell.
  const CELLS_A = 16;
  const CELLS_M = 16;
  const bubbleCells = Array.from({ length: CELLS_A * CELLS_M }, () => []);
  const cellOf = (a, m) => [
    clamp(Math.floor((a / Math.PI + 0.5) * CELLS_A), 0, CELLS_A - 1),
    clamp(Math.floor(m * CELLS_M), 0, CELLS_M - 1),
  ];
  for (const bubble of bubbles) {
    const reachA = bubble.radius / INNER;
    const reachM = bubble.radius / START_HEIGHT;
    const [a0, m0] = cellOf(bubble.a - reachA * 1.4, bubble.m - reachM * 1.4);
    const [a1, m1] = cellOf(bubble.a + reachA * 1.4, bubble.m + reachM * 1.4);
    for (let ca = a0; ca <= a1; ca++)
      for (let cm = m0; cm <= m1; cm++) bubbleCells[cm * CELLS_A + ca].push(bubble);
  }

  // Open bubbles on the surface (r, angle), as on the photo from above.
  const pocks = Array.from({ length: 26 }, () => ({
    r: Math.sqrt(bubbleRandom()) * 0.9,
    angle: bubbleRandom() * 2 * Math.PI,
    radius: 0.1 + 0.2 * bubbleRandom() ** 2,
    born: (0.35 + 0.5 * bubbleRandom()) * peakAt,
  }));

  // ───────── tone ─────────
  function wallTone(point, t) {
    const riseValue = rise(t);
    const height = heightAt(riseValue);
    const { a, m } = point;
    const lit = Math.sin(a) * LIGHT[0] + Math.cos(a) * LIGHT[1];
    let shade = 0.2 + 0.46 * Math.pow(clamp((0.78 - lit) / 1.5), 1.2);
    // Light from the board comes back at the far edge.
    shade -= 0.12 * smooth((a - 1.2) / 0.35);
    // Freshly fed it is a dense paste; risen it is a foam.
    shade *= 1.22 - 0.22 * clamp(riseValue);
    shade += 0.05 * (noise2(a * 14, m * 9, 11) - 0.5);
    // Flecks of bran: whole wheat.
    if (hash2(Math.floor(a * 46), Math.floor(m * 150)) > 0.965) shade += 0.3;
    // The floor is denser.
    shade += 0.1 * (1 - smooth(m / 0.12));
    // Under the surface the paste clings to the glass: a darker seam.
    const below = (1 - m) * height;
    shade += 0.26 * (1 - smooth(below / 0.16));

    const [ca, cm] = cellOf(a, m);
    for (const bubble of bubbleCells[cm * CELLS_A + ca]) {
      const size = bubble.radius * smooth((t - bubble.born) / bubble.grows);
      if (size < 0.03) continue;
      const dx = INNER * (a - bubble.a);
      const dz = ((m - bubble.m) * height) / bubble.flat;
      const distance = Math.hypot(dx, dz) / size;
      if (distance > 1.3) continue;
      // Direction from the centre, against the light (upper left).
      const toLight = (-dx * 0.7 + dz * 0.7) / (Math.hypot(dx, dz) || 1);
      if (distance <= 1) {
        // A firm outline, heavier on the side the light comes from; inside, the
        // hollow's shadow lies under that edge.
        const rim = (0.6 + 0.3 * smooth((toLight + 0.2) / 0.8)) * smooth((distance - 0.84) / 0.1);
        const hollow = 0.8 * smooth((distance - 0.42) / 0.42) * smooth((toLight - 0.05) / 0.6);
        shade = Math.max(0.03, rim, hollow);
      } else {
        // The lit lip below and to the right of the bubble.
        shade *= 1 - 0.55 * smooth((-toLight - 0.2) / 0.5) * (1 - smooth((distance - 1) / 0.3));
      }
      break;
    }
    return clamp(shade, 0, 0.93) * (height / PEAK_HEIGHT);
  }

  function topTone(point, t) {
    const domeValue = dome(t) * DOME;
    const x = point.r * Math.cos(point.angle);
    const y = point.r * Math.sin(point.angle);
    // Seen only where the surface faces the eye.
    const facing = ((2 * domeValue * y) / INNER) * COS_E + SIN_E;
    if (facing < 0.02) return 0;
    let shade = 0.1 + 0.2 * clamp(0.5 + 0.6 * x - 0.25 * y);
    // A dome catches the light on its left flank, a hollow on its right.
    shade += 0.16 * (domeValue / DOME) * x * (1 - point.r * point.r) ** 0.2;
    shade += 0.04 * (noise2(x * 9, y * 9, 21) - 0.5);
    // The edge where it meets the glass.
    shade += 0.32 * smooth((point.r - 0.93) / 0.07);
    for (const pock of pocks) {
      const size = pock.radius * smooth((t - pock.born) / (0.18 * peakAt));
      if (size < 0.03) continue;
      const distance =
        (INNER * Math.hypot(x - pock.r * Math.cos(pock.angle), y - pock.r * Math.sin(pock.angle))) /
        size;
      if (distance < 1) {
        shade = Math.max(shade, 0.85 * (1 - smooth((distance - 0.55) / 0.45)));
        break;
      }
    }
    return clamp(shade, 0, 0.9);
  }

  /** What the fallen starter leaves on the glass (version b): a film with streaks, and the line of its peak. */
  function markTone(point, t) {
    if (!falls || t <= peakAt) return 0;
    const level = heightAt(rise(t));
    const { a, h } = point; // h: height above the floor of the starter
    if (h > PEAK_HEIGHT || h < level + 0.05) return 0;
    const lit = Math.sin(a) * LIGHT[0] + Math.cos(a) * LIGHT[1];
    const fromTop = PEAK_HEIGHT - h;
    const streak = smooth((noise1(a * 11, 31) * noise1(a * 27 + 3, 32) - 0.16) / 0.3);
    // Streaks run down from the line and thin out; between them the glass is nearly clean.
    let shade = 0.025 + 0.36 * streak * (1 - 0.75 * smooth(fromTop / 2.4));
    shade *= 0.75 + 0.5 * clamp((0.78 - lit) / 1.5);
    // The line itself: uneven, broken.
    const ragged = 0.07 + 0.09 * noise1(a * 6, 33);
    if (fromTop < ragged && noise1(a * 3.3, 34) > 0.22) shade = Math.max(shade, 0.74);
    return clamp(shade, 0, 0.8);
  }

  // ───────── the jar: fixed dots, described on the frame ─────────
  /** Distance in px from a frame point to an ellipse around (CX, cy). */
  function ellipseDistance(sx, sy, cy, radiusX, radiusY) {
    const dx = sx - CX;
    const dy = sy - cy;
    const k = Math.hypot(dx / radiusX, dy / radiusY);
    if (k < 1e-6) return radiusY;
    return Math.hypot(dx, dy) * Math.abs(1 - 1 / k);
  }
  const line = (distance, width, tone) => tone * (1 - smooth((distance - width / 2) / 0.9));
  const levelY = (z) => BASE - z * COS_E * PX;
  const OUTER_PX = OUTER * PX;
  const INNER_PX = INNER * PX;
  const BEAD_PX = (OUTER + 0.22) * PX;
  const SQUASH = SIN_E; // an ellipse's minor radius: its major radius times this
  const CORNER = 0.75 * PX; // the rounded foot

  function glassTone(point) {
    const { sx, sy } = point;
    const dx = sx - CX;
    const side = Math.abs(dx);
    let shade = 0;
    const rimY = levelY(JAR_HEIGHT);
    const beadY = levelY(JAR_HEIGHT - BEAD);
    const footY = levelY(0);
    // The foot: half an ellipse in front, with rounded corners into the walls.
    const footFront = footY + OUTER_PX * SQUASH * Math.sqrt(Math.max(0, 1 - (dx / OUTER_PX) ** 2));
    const wallBottom = footY - CORNER * 0.2;
    // Walls: two lines, thicker in the lower part where the glass is seen edge on.
    if (sy > beadY && sy < wallBottom) {
      shade = Math.max(shade, line(Math.abs(side - OUTER_PX), 1.7, 0.92));
      // The wall's thickness reads as a soft band inside the line.
      const inside = OUTER_PX - side;
      if (inside > 0 && inside < 16) {
        const left = dx < 0;
        shade = Math.max(shade, (left ? 0.1 : 0.26) * (1 - smooth(inside / 16)));
        shade = Math.max(
          shade,
          line(Math.abs(inside - (OUTER - INNER) * PX), 1, left ? 0.2 : 0.34),
        );
      }
    }
    // Foot: the outer line in front and the thick glass under the starter.
    if (sy >= wallBottom - 2 && side <= OUTER_PX + 2) {
      shade = Math.max(
        shade,
        line(ellipseDistance(sx, sy, footY, OUTER_PX, OUTER_PX * SQUASH), 1.9, 0.94) *
          (sy > footY - 3 ? 1 : 0),
      );
    }
    const floorY = levelY(FLOOR);
    const floorFront =
      floorY + INNER_PX * SQUASH * Math.sqrt(Math.max(0, 1 - (dx / INNER_PX) ** 2));
    if (side < OUTER_PX && sy > floorFront && sy < footFront) {
      // The glass foot: darker to the right, a light core.
      const across = clamp((sy - floorFront) / Math.max(1, footFront - floorFront));
      shade = Math.max(
        shade,
        (0.1 + 0.3 * smooth((dx / OUTER_PX + 0.2) / 1.1)) *
          (0.5 + 0.5 * Math.sin(Math.PI * across)),
      );
    }
    if (side < INNER_PX + 1 && sy > floorY) {
      shade = Math.max(shade, line(Math.abs(sy - floorFront), 1.2, 0.6));
    }
    // The rim: bead between two ellipses, open mouth.
    const mouthOuter = ellipseDistance(sx, sy, rimY, BEAD_PX, BEAD_PX * SQUASH);
    const mouthInner = ellipseDistance(sx, sy, rimY, INNER_PX, INNER_PX * SQUASH);
    shade = Math.max(shade, line(mouthOuter, 1.6, 0.9));
    // The inner edge: firm at the back, where one looks into the jar.
    shade = Math.max(shade, line(mouthInner, 1.2, sy < rimY ? 0.75 : 0.45));
    // The bead's side, below the mouth in front.
    const beadFrontTop = rimY + BEAD_PX * SQUASH * Math.sqrt(Math.max(0, 1 - (dx / BEAD_PX) ** 2));
    const beadFrontBottom =
      beadY + BEAD_PX * SQUASH * Math.sqrt(Math.max(0, 1 - (dx / BEAD_PX) ** 2));
    if (side <= BEAD_PX + 1) {
      if (sy > rimY && sy <= beadFrontBottom + 1) {
        shade = Math.max(shade, line(Math.abs(side - BEAD_PX), 1.6, 0.9));
        shade = Math.max(shade, line(Math.abs(sy - beadFrontBottom), 1.4, 0.8));
      }
      if (sy > beadFrontTop && sy < beadFrontBottom) {
        // Rounded glass: dark at both flanks and to the right.
        const turn = Math.abs(dx) / BEAD_PX;
        shade = Math.max(shade, 0.08 + 0.42 * smooth((dx / BEAD_PX - 0.1) / 0.9) + 0.2 * turn ** 6);
      }
    }
    // The far inner wall of the mouth, seen through the opening.
    const inMouth = Math.hypot(dx / INNER_PX, (sy - rimY) / (INNER_PX * SQUASH));
    if (sy < rimY && inMouth < 1) {
      shade = Math.max(shade, 0.2 * smooth((inMouth - 0.72) / 0.28) * smooth(dx / INNER_PX + 0.6));
    }
    return clamp(shade, 0, 0.95);
  }

  /** The rubber band at the level after feeding. */
  function bandTone(point) {
    const { a, across } = point; // across: 0 lower edge … 1 upper edge
    const lit = Math.sin(a) * LIGHT[0] + Math.cos(a) * LIGHT[1];
    // Rubber: nearly black, one dull light on the left.
    let shade = 0.93 - 0.5 * smooth((lit - 0.62) / 0.25) * Math.sin(Math.PI * across) ** 0.6;
    if (across < 0.1 || across > 0.9) shade = 0.95;
    return shade;
  }

  /** Narrow contact shadow on the board, thrown to the right and to the front. */
  function boardTone(point) {
    const { sx, sy } = point;
    const dx = sx - CX;
    const footY = levelY(0);
    if (Math.abs(dx) < OUTER_PX) {
      const front = footY + OUTER_PX * SQUASH * Math.sqrt(1 - (dx / OUTER_PX) ** 2);
      if (sy < front + 0.6) return 0;
    }
    const distance = Math.hypot(
      (dx - 0.42 * PX) / (OUTER_PX * 1.03),
      (sy - footY - 0.12 * PX) / (OUTER_PX * SQUASH * 1.22),
    );
    if (distance >= 1) return 0;
    const shade = 0.95 * smooth((1 - distance) / 0.05);
    return shade < 0.3 ? 0 : shade;
  }

  const tones = {
    wall: wallTone,
    top: topTone,
    mark: markTone,
    glass: glassTone,
    band: bandTone,
    board: boardTone,
  };

  return {
    name: `starter-${version}`,
    frameW: FRAME_W,
    frameH: FRAME_H,
    durationMs,
    seed: 70700 + version.charCodeAt(0),
    effort: 1.6,
    channels: [
      { name: 'rise', curve: rise, unit: 0.86 },
      { name: 'dome', curve: dome, unit: 0.16 },
    ],
    layers: [
      {
        name: 'starter',
        at: peakAt,
        grid: 'jar',
        sources: [
          {
            share: 0.55,
            draw: (random) => ({
              kind: 'wall',
              a: Math.asin(2 * random() - 1), // even on the frame, not on the wall
              m: random(),
            }),
          },
          {
            share: 0.12,
            draw: (random) => ({
              kind: 'top',
              r: Math.sqrt(random()),
              angle: 2 * Math.PI * random(),
            }),
          },
        ],
      },
      {
        name: 'jar',
        at: peakAt,
        grid: 'jar',
        sources: [
          {
            share: 0.55,
            draw: (random) => ({ kind: 'glass', sx: FRAME_W * random(), sy: FRAME_H * random() }),
          },
          {
            share: 0.2,
            draw: (random) => ({
              kind: 'board',
              sx: FRAME_W * random(),
              sy: BASE - 20 + (FRAME_H - BASE + 20) * random(),
            }),
          },
        ],
      },
      ...(falls
        ? [
            {
              // Seen only once the level has fallen: spaced on its own.
              name: 'mark',
              grid: 'mark',
              sources: [
                {
                  share: 0.25,
                  draw: (random) => ({
                    kind: 'mark',
                    a: Math.asin(2 * random() - 1),
                    h: START_HEIGHT + (PEAK_HEIGHT - START_HEIGHT) * random(),
                  }),
                },
              ],
            },
          ]
        : []),
      {
        // The band lies over everything: its own grid, so nothing thins it.
        name: 'band',
        grid: 'band',
        sources: [
          {
            share: 0.12,
            draw: (random) => ({
              kind: 'band',
              a: Math.asin(2 * random() - 1),
              across: random(),
            }),
          },
        ],
      },
    ],
    pose(point, [riseValue, domeValue]) {
      switch (point.kind) {
        case 'wall':
          return project(
            INNER * Math.sin(point.a),
            INNER * Math.cos(point.a),
            FLOOR + point.m * heightAt(riseValue),
          );
        case 'top': {
          const x = INNER * point.r * Math.cos(point.angle);
          const y = INNER * point.r * Math.sin(point.angle);
          return project(
            x,
            y,
            FLOOR + heightAt(riseValue) + domeValue * DOME * (1 - point.r * point.r),
          );
        }
        case 'mark':
          return project(INNER * Math.sin(point.a), INNER * Math.cos(point.a), FLOOR + point.h);
        case 'band':
          return project(
            OUTER * Math.sin(point.a),
            OUTER * Math.cos(point.a),
            FLOOR + START_HEIGHT - BAND_HEIGHT / 2 + point.across * BAND_HEIGHT,
          );
        default:
          return { x: point.sx, y: point.sy };
      }
    },
    tone: (point, t) => tones[point.kind](point, t),
    /** For the page: where the band and the doubled level are, as shares of the frame height. */
    marks: {
      start: levelY(FLOOR + START_HEIGHT) / FRAME_H,
      doubled: levelY(FLOOR + PEAK_HEIGHT) / FRAME_H,
    },
  };
}
