/**
 * The hand of the work-step drawings, one hand for the whole site (Valentin,
 * 2026-12-23: "Hände, die man sofort als echte Hände erkennt, mit einzelnen
 * Fingern und Daumen, und die in allen Grafiken zusammenpassen"; variant A of
 * the hands board; the rule stands in docs/SPEC.md, "Hands"):
 * - a thin outline on paper, 1px, seen on its back; no shading, no joints
 * - four fingers, each 6 units wide with its own half-round tip and its own
 *   length (the middle finger is the longest, the little finger the
 *   shortest); a line parts two fingers from the notch between their tips up
 *   to the knuckles
 * - the thumb is a finger of its own: it stands off at the side, with a round
 *   tip and a web to the forefinger
 * - the arm is two parallel lines, narrower than the hand, and leaves the
 *   frame open
 * - a calm line: the hand and the arm do not tremble, there is no second pull
 *   and no ink dot (Valentin, 2026-12-23: "Der Arm bleibt ruhig, ohne
 *   Zittern"); the tremble of E6a stays with the dough
 * - one size against the dough: 24px wide where the dough is drawn at about
 *   4px per cm (01, 02, 08, 10), 1.25 times that in the basket section of 11
 * - a nail only on a finger that tests or presses and is the subject of its
 *   frame (`pointingHand`, `fingerFromTheBack`)
 * A hand is drawn only where the grip itself is what the frame says; a tool
 * is drawn without the hand that holds it (style round 2026-12-20, proposal
 * 9). Fill it with `.drawing__paper`. The arrow lives in shared-arrow.ts.
 */

const round = (value: number) => Math.round(value * 100) / 100;

/**
 * A hand seen on its back, fingers down, the tip of the middle finger at
 * 3 0 (the fingertips hold the dough at about 0 0); the arm leaves upwards.
 * The thumb is on the right. From the left: little finger, ring finger,
 * middle finger, forefinger, thumb.
 */
export const HAND =
  'M-9 -170V-46C-9 -40 -12 -36 -12 -30V-8A3 3 0 0 0 -6 -8V-4.5A3 3 0 0 0 0 -4.5V-3A3 3 0 0 0 6 -3V-6A3 3 0 0 0 12 -6V-22' +
  'C14 -19 16.6 -14.5 18 -11.5A3.1 3.1 0 0 0 23.6 -14.1C22 -21 17.5 -30.5 12 -35.5C12 -39 9 -41 9 -46V-170';
/** The lines between the fingers, from the notch between two tips up to the knuckles. */
export const HAND_DETAIL = 'M-6 -8V-25M0 -4.5V-27M6 -6V-25';

export interface HandStrokeSet {
  outline: string;
  /** The lines between the fingers. */
  gaps?: string;
  /** The nail of a finger that tests or presses. */
  nail?: string;
}

export const SITE_HAND: HandStrokeSet = { outline: HAND, gaps: HAND_DETAIL };

/**
 * The nail of a finger `width` wide that points down with its tip at 0 0:
 * two sides, the free edge along the tip and the cuticle.
 */
function nailOf(width: number, at: (x: number, y: number) => string) {
  const half = width * 0.28;
  const edge = `${round(half)} ${round(half)} 0 0 0`;
  return `M${at(-half, -width * 0.95)}L${at(-half, -width * 0.42)}A${edge} ${at(half, -width * 0.42)}L${at(half, -width * 0.95)}Q${at(0, -width * 1.06)} ${at(-half, -width * 0.95)}`;
}

/**
 * The same hand with its forefinger out and the other three fingers folded
 * (drawing 11, the finger test), seen on its back: the tip of the forefinger
 * at 0 0, the finger along -y, the folded fingers on the right with their
 * first joints as round ends, the thumb folded at the left. In units of the
 * hand; the drawing places it with a transform. `arm` is how far the left
 * and the right side of the arm run up from the tip.
 */
export function pointingHand(arm: [number, number]): HandStrokeSet {
  /** Half the width of a finger. */
  const half = 3.4;
  const tip = `${half} ${half} 0 0 0`;
  /** The three folded fingers beside the forefinger: from, to, their lower end. */
  const folded = [
    [half, 3 * half, -19.5],
    [3 * half, 5 * half, -21.5],
    [5 * half, 7 * half - 0.4, -24.5],
  ];
  const right = folded[2][1];
  const at = (x: number, y: number) => `${round(x)} ${round(y)}`;
  const knuckles = folded
    .map(([from, to, low]) => `L${at(from, low - half)}A${tip} ${at(to, low - half)}`)
    .join('');
  const thumb =
    `C${at(-half - 2, -38)} ${at(-half - 7.5, -34)} ${at(-half - 8, -27)}` +
    `C${at(-half - 8.4, -21.5)} ${at(-half - 3, -20)} ${at(-half, -25)}`;
  return {
    outline:
      `M${at(-half - 1.5, -arm[0])}L${at(-half - 1.5, -44)}${thumb}` +
      `L${at(-half, -half)}A${tip} ${at(half, -half)}L${at(half, -23)}${knuckles}` +
      `L${at(right, -38)}C${at(right, -42)} ${at(right - 3, -44)} ${at(right - 3, -48)}L${at(right - 3, -arm[1])}`,
    gaps:
      `M${at(half, -23)}L${at(half, -33)}` +
      folded
        .slice(0, 2)
        .map(([, to, low]) => `M${at(to, low - half)}L${at(to, low - 12)}`)
        .join(''),
    nail: nailOf(2 * half, at),
  };
}
/** Where the arm of the pointing hand leaves it: the x of its left and of its right side. */
export const POINTING_ARM = { left: -4.9, right: 20.4 };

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
}): HandStrokeSet {
  const { centre, halfWidth, tip, top } = finger;
  const [left, right, turn] = [centre - halfWidth, centre + halfWidth, tip - halfWidth];
  const at = (x: number, y: number) => `${round(centre + x)} ${round(tip + y)}`;
  return {
    outline: `M${round(left)} ${top}L${round(left)} ${round(turn)}A${halfWidth} ${halfWidth} 0 0 0 ${round(right)} ${round(turn)}L${round(right)} ${top}`,
    nail: nailOf(2 * halfWidth, at),
  };
}
