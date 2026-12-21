/**
 * Drawing 01 "Dehnen" for the authenticity test page: the frames of
 * src/components/step-graphics/01-dehnen-falten.astro with the proposals of
 * docs/aesthetik/31-echtheit.md laid over them, each one on its own:
 * - proposal 5: the dough as set dots instead of the 6px tile;
 * - proposal 6: the line of hand and dough drawn by a hand;
 * - proposal 9: the hand with knuckles and nails.
 * Bowl, base line, arrows and scale are the ones of the site.
 */
import { BOWL_DOUGH_AT_REST, BOWL_INSIDE } from '../../components/step-graphics/shared-bowl';
import { arrowHead } from '../../components/step-graphics/shared-arrow';
import {
  distanceToPolygon,
  flattenPath,
  insidePolygon,
  scatterDots,
  type Dot,
  type Point,
} from './geometry';

export interface StretchFrame {
  label: string;
  dough: string;
  lap?: string;
  hand: { x: number; y: number; turn: number };
  arrow?: { line: string; head: string };
  /** Gas bubbles of the grounded raster: centre and radius. */
  bubbles: [x: number, y: number, radius: number][];
}

/** Paths, hands, arrows and words as in 01-dehnen-falten.astro (kept in step by tests/aesthetik-echtheit.spec.ts). */
export const STRETCH_FRAMES: StretchFrame[] = [
  {
    label: 'rand greifen',
    dough: BOWL_DOUGH_AT_REST,
    hand: { x: 114, y: 104, turn: 12 },
    bubbles: [
      [50, 102, 3.1],
      [79, 97, 2.1],
      [66, 108, 2.5],
    ],
  },
  {
    label: 'hochziehen',
    dough: 'M10 99C36 89 60 89 74 92C89 95 92 70 93 44H107C108 70 127 94 112 114V130H10Z',
    hand: { x: 100, y: 55, turn: 20 },
    arrow: { line: 'M74 80V52', head: arrowHead(74, 46, -90) },
    bubbles: [
      [42, 102, 3],
      [64, 99, 2.1],
      [101, 88, 2.4],
    ],
  },
  {
    label: 'über den teig legen',
    dough:
      'M10 101C22 97 31 97 37 95C39 87 47 83 58 82C80 80 104 81 118 87C128 91 131 101 123 112V130H10Z',
    lap: 'M37 95C60 93 90 94 107 98C111 99 114 101 115 103',
    hand: { x: 50, y: 93, turn: 40 },
    arrow: { line: 'M128 80C128 66 120 58 108 58', head: arrowHead(102, 58.5, 176) },
    bubbles: [
      [88, 88, 2.8],
      [104, 105, 2.2],
      [70, 106, 2.4],
    ],
  },
];

/**
 * The hand of the site (shared-hand.ts) drawn again with what a hand has:
 * fingers of four lengths, a wrist, the ball of the thumb. Same place, same
 * size: fingertips at 0 0, the arm leaves upwards, the thumb on the right.
 * Drawn from the head, not from a photo of Valentin's hand (none exists yet).
 */
export const DRAWN_HAND =
  'M-9 -170V-54C-9 -49 -8.2 -46 -9 -42C-10.6 -37.5 -12.6 -33.5 -12.6 -28V-8Q-12.6 -3.4 -9.5 -3.4Q-6.4 -3.4 -6.4 -7.6Q-6.4 1.6 -3.3 1.6Q-0.3 1.6 -0.3 -3Q-0.2 2.7 3 2.7Q6.1 2.7 6.1 -3Q6.2 0.9 9.2 0.9Q12.3 0.9 12.3 -4V-17C15 -13 19.6 -9.4 21 -13.6C22.4 -18.2 17.4 -28 12.7 -33.6C12.1 -38 10.6 -41 9.5 -44.5C8.8 -48 9 -50 9 -54V-170';
/** Gaps between the fingers: not parallel, not one length. */
export const DRAWN_HAND_GAPS = 'M-6.4 -7.6L-6.9 -21.5M-0.3 -3L-0.6 -24.5M6.1 -3L6.5 -22';
/** The knuckles and the nails, each only hinted. */
export const DRAWN_HAND_JOINTS =
  'M-11.2 -28.4Q-9.6 -30.4 -7.9 -28.6M-5.1 -30.6Q-3.4 -32.6 -1.7 -30.6M1.2 -30.4Q2.9 -32.3 4.6 -30.2M7.5 -28.2Q9.1 -30 10.7 -28';
export const DRAWN_HAND_NAILS =
  'M-11.1 -10.2Q-9.5 -11.2 -7.9 -10.2M-5 -5.6Q-3.3 -6.7 -1.7 -5.6M1.3 -4.7Q3 -5.8 4.7 -4.7M7.6 -6.4Q9.2 -7.5 10.8 -6.4M17.4 -15.6Q19.3 -17.6 21.2 -16.8';

export type DoughRaster = 'scattered' | 'grounded';

const INSIDE = flattenPath(BOWL_INSIDE)[0].points;
/** Dots per px² of the 6px tile: two in 36. A Poisson disc of distance d sets about 0.69 / d². */
const TILE_DISTANCE = Math.sqrt(0.69 * 18);

/** The dots of one frame's dough, set one by one. */
export function doughDots(frame: StretchFrame, raster: DoughRaster, seed: number): Dot[] {
  const dough = flattenPath(frame.dough)[0].points;
  const bubbles = raster === 'grounded' ? frame.bubbles : [];
  return scatterDots({
    seed,
    box: { x: 20, y: 40, width: 120, height: 78 },
    distanceAt: (point: Point) => {
      if (!insidePolygon(point, dough) || !insidePolygon(point, INSIDE)) return 0;
      if (distanceToPolygon(point, dough) < 1.6 || distanceToPolygon(point, INSIDE) < 1.4) return 0;
      if (raster === 'scattered') return TILE_DISTANCE;
      if (bubbles.some(([x, y, radius]) => Math.hypot(point[0] - x, point[1] - y) < radius + 1.3))
        return 0;
      // The dough settles: loose under the skin and in what is pulled up, dense at the bottom.
      const depth = Math.max(0, Math.min(1, (point[1] - 92) / 22));
      return 4.7 - 2 * depth;
    },
  });
}

/** The bubbles that lie in the dough of the frame (a bubble is a gap with a piece of its wall). */
export function doughBubbles(frame: StretchFrame): string[] {
  const dough = flattenPath(frame.dough)[0].points;
  return frame.bubbles
    .filter(
      ([x, y, radius]) =>
        insidePolygon([x, y], dough) &&
        insidePolygon([x, y], INSIDE) &&
        distanceToPolygon([x, y], dough) > radius + 1 &&
        distanceToPolygon([x, y], INSIDE) > radius + 1,
    )
    .map(([x, y, radius], index) => {
      // An open arc: the wall shows where the light does not come from.
      const from = 0.6 + index * 1.9;
      const to = from + 4.4;
      const at = (angle: number) =>
        `${(x + radius * Math.cos(angle)).toFixed(2)} ${(y + radius * Math.sin(angle)).toFixed(2)}`;
      return `M${at(from)}A${radius} ${radius} 0 1 1 ${at(to)}`;
    });
}
