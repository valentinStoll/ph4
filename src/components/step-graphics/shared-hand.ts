import { sketch } from '../../lib/handDrawn';

/**
 * The hand of the work-step drawings, one hand for the whole site (Valentin,
 * 2026-12-23: "damit alle Hände auf der Seite zusammenpassen"; the rule
 * stands in docs/SPEC.md, "Hands"):
 * - a thin outline on paper, 1px, seen on its back; no shading, no knuckles
 * - fingers are tubes 6 units wide with round tips, parted by short lines;
 *   the thumb is one bump at the side
 * - the arm is two parallel lines, narrower than the hand, and leaves the
 *   frame open
 * - drawn by a hand (E6a): a slight tremble, a second pull where the pencil
 *   pressed, a dot of ink where the pen set down for each finger gap
 * - one size against the dough: 24px wide where the dough is drawn at about
 *   4px per cm (01, 02, 08, 10), 1.4 times that in the basket section of 11
 * - a nail only on a finger that tests or presses and is the subject of its
 *   frame (`POINTING_HAND`, `fingerFromTheBack`)
 * A hand is drawn only where the grip itself is what the frame says; a tool
 * is drawn without the hand that holds it (style round 2026-12-20, proposal
 * 9). Fill it with `.drawing__paper`. The arrow lives in shared-arrow.ts.
 */

/**
 * A hand seen on its back, fingers down, the fingertips at 0 0 (they hold the
 * dough); the arm leaves upwards. The thumb is on the right.
 */
export const HAND =
  'M-9 -170V-46C-9 -40 -12 -36 -12 -30V-3Q-12 1 -9 1Q-6 1 -6 -3Q-6 2 -3 2Q0 2 0 -3Q0 2 3 2Q6 2 6 -3Q6 1 9 1Q12 1 12 -3V-16C16 -12 21 -10 21 -15C21 -22 16 -30 12 -34C12 -38 9 -40 9 -46V-170';
/** Gaps between the fingers. */
export const HAND_DETAIL = 'M-6 -3V-21M0 -3V-23M6 -3V-21';

/**
 * The hand drawn by a hand (authenticity E6a, Valentin 2026-12-22: "passt gut,
 * dann wirkt die Grafik skizzenhafter"): the outline and the finger gaps
 * tremble a little, static; `inkDots` are where the pen set down for each
 * gap (the upper ends). Rendered by HandStrokes.astro.
 */
/** The hand without the arm, from wrist to wrist: where the pencil pressed. */
const HAND_FINGERS =
  'M-9 -46C-9 -40 -12 -36 -12 -30V-3Q-12 1 -9 1Q-6 1 -6 -3Q-6 2 -3 2Q0 2 0 -3Q0 2 3 2Q6 2 6 -3Q6 1 9 1Q12 1 12 -3V-16C16 -12 21 -10 21 -15C21 -22 16 -30 12 -34C12 -38 9 -40 9 -46';

export interface HandStrokeSet {
  outline: string;
  /** The second pull, only round the fingers (HandStrokes.astro dashes it). */
  press?: string;
  /** The lines between the fingers. */
  gaps?: string;
  /** Where the pen set down for each gap. */
  inkDots?: [number, number][];
  /** The nail of a finger that tests or presses. */
  nail?: string;
}

export const SKETCHED_HAND: HandStrokeSet = {
  outline: sketch(HAND, { amount: 0.45, wave: 38 }),
  press: sketch(HAND_FINGERS, { amount: 0.45, wave: 38 }),
  gaps: sketch(HAND_DETAIL, { amount: 0.3, wave: 14 }),
  inkDots: [
    [-6, -21],
    [0, -23],
    [6, -21],
  ] as [number, number][],
};

/** Maps every coordinate pair of a path of M, L, C and Q commands. */
const mapPath = (d: string, place: (x: number, y: number) => [number, number]) =>
  d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_pair, x: string, y: string) =>
    place(Number(x), Number(y))
      .map((value) => Math.round(value * 100) / 100)
      .join(' '),
  );

/**
 * The same hand with its forefinger out and the other three fingers folded
 * (drawing 11, the finger test): the tip of the forefinger at 0 0, the finger
 * along -y, the thumb on the right. `ARM` stands for the length of an arm
 * side; `pointingHand` sets it.
 */
const POINTING_FINGERS =
  'L-18 -47.5C-18 -41.5 -21 -37.5 -21 -31.5L-21 -25Q-21 -21 -18 -21Q-15 -21 -15 -25Q-15 -20 -12 -20Q-9 -20 -9 -24Q-9 -19.5 -6 -19.5Q-3 -19.5 -3 -23.5L-3 -4Q-3 0 0 0Q3 0 3 -4L3 -17.5C7 -13.5 12 -11.5 12 -16.5C12 -23.5 7 -31.5 3 -35.5C3 -39.5 0 -41.5 0 -47.5';
const POINTING_GAPS: [number, number, number][] = [
  [-15, -25, -32.5],
  [-9, -24, -33],
  [-3, -23.5, -30.5],
];
/** The nail of a finger 6 wide whose tip is at 0 0: sides, the free edge along the tip, the cuticle. */
const NAIL = 'M-1.7 -5.4L-1.7 -2.7C-1.7 -1.2 1.7 -1.2 1.7 -2.7L1.7 -5.4Q0 -6.1 -1.7 -5.4';

export interface HandPlace {
  /** Where a point of the hand lies in the drawing. */
  place: (x: number, y: number) => [number, number];
  /** Units of the placed path per px on screen: the tremble is the same on screen at every scale. */
  fine: number;
  /** How far the left and the right side of the arm run up from the tip, in units of the hand. */
  arm: [number, number];
}

/** The pointing hand, placed and drawn by a hand. Rendered by HandStrokes.astro. */
export function pointingHand({ place, fine, arm }: HandPlace): HandStrokeSet {
  const placed = (d: string) => mapPath(d, place);
  const outline = `M-18 ${-arm[0]}${POINTING_FINGERS}L0 ${-arm[1]}`;
  const gaps = POINTING_GAPS.map(([x, from, to]) => `M${x} ${to}L${x} ${from}`).join('');
  return {
    outline: sketch(placed(outline), { amount: 0.45 * fine, wave: 38 * fine }),
    press: sketch(placed(`M${POINTING_FINGERS.slice(1)}`), {
      amount: 0.45 * fine,
      wave: 38 * fine,
    }),
    gaps: sketch(placed(gaps), { amount: 0.3 * fine, wave: 14 * fine }),
    inkDots: POINTING_GAPS.map(([x, , to]) => place(x, to)),
    nail: placed(NAIL),
  };
}

/**
 * That forefinger alone, seen on its back, in a detail at a larger scale
 * (frames 2 to 4 of drawing 11, the dimple of the focaccia): two sides and a
 * round tip, open at the top where it leaves the frame, and its nail.
 * 1px per unit.
 */
export function fingerFromTheBack(finger: {
  centre: number;
  halfWidth: number;
  /** The lowest point of the tip. */
  tip: number;
  /** Where the finger leaves the frame. */
  top: number;
  /** No second pull: the tip stands in the dough, whose line already lies round it. */
  inDough?: boolean;
}): HandStrokeSet {
  const { centre, halfWidth, tip, top, inDough = false } = finger;
  const scale = halfWidth / 3;
  const place = (x: number, y: number): [number, number] => [centre + x * scale, tip + y * scale];
  const [left, right, turn] = [centre - halfWidth, centre + halfWidth, tip - halfWidth];
  // A half circle in two cubics.
  const reach = halfWidth * 0.5523;
  const roundTip = `C${left} ${turn + reach} ${centre - reach} ${tip} ${centre} ${tip}C${centre + reach} ${tip} ${right} ${turn + reach} ${right} ${turn}`;
  const pressFrom = Math.max(top, turn - 2 * halfWidth);
  const rounded = (d: string) => mapPath(d, (x, y) => [x, y]);
  return {
    outline: sketch(rounded(`M${left} ${top}L${left} ${turn}${roundTip}L${right} ${top}`), {
      amount: 0.45,
      wave: 38,
    }),
    press: inDough
      ? undefined
      : sketch(rounded(`M${left} ${pressFrom}L${left} ${turn}${roundTip}L${right} ${pressFrom}`), {
          amount: 0.45,
          wave: 38,
        }),
    nail: sketch(mapPath(NAIL, place), { amount: 0.2, wave: 24 }),
  };
}
