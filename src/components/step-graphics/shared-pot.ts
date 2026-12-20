/**
 * Valentin's cast-iron pot in section, for the work-step drawings 05 (Vom
 * Gärkorb in den Topf) and 06 (Backen): ø 22 cm, 11.5 cm high without the
 * lid, 4 units per cm, rendered at 1.5px per unit, the size of the vessels
 * in the other step drawings.
 *
 * Round 4 (Valentin, 2026-12-20): more detail, in proportion to the other
 * drawings, and taller, so the risen loaf of drawing 06 stays below the rim.
 * The cut runs through the middle of the pot and of both handles. What is cut
 * is solid ink (cast iron: wall with its thickness, the thicker floor, the
 * bead of the rim, the bar of each handle, the shell of the lid with the lip
 * that sits inside the rim); what lies behind the cut is a 2px edge (the arms
 * of the handles, the knob).
 */

/** Rendered px per unit. */
export const POT_SCALE = 1.5;
/** The pot stands on y = 96; its rim is at y = 50, the inside floor at y = 92.5. */
export const POT_RIM = 50;
export const POT_INSIDE_FLOOR = 92.5;
/** The loaf lies between the inner walls, x 29 to 111. */

export const POT = {
  /** Wall, floor and the bead of the rim, cut: fill with ink. */
  body: 'M24.5 50H29V88.5Q29 92.5 33 92.5H107Q111 92.5 111 88.5V50H115.5V53.2H114V90Q114 96 108 96H32Q26 96 26 90V53.2H24.5Z',
  /** The two arms of each loop handle, seen behind the cut: 2px edge. */
  handleArms: 'M26 56.2H19.5M26 61.8H19.5M114 56.2H120.5M114 61.8H120.5',
  /** The bar of each handle, cut: fill with ink. */
  handleBars:
    'M17 54.5H19Q20 54.5 20 55.5V62.5Q20 63.5 19 63.5H17Q16 63.5 16 62.5V55.5Q16 54.5 17 54.5ZM121 54.5H123Q124 54.5 124 55.5V62.5Q124 63.5 123 63.5H121Q120 63.5 120 62.5V55.5Q120 54.5 121 54.5Z',
  /** The lid on the pot, cut: a domed shell with a lip inside the rim. Fill with ink. */
  lid: 'M23.5 50V47.6Q70 29.6 116.5 47.6V50H110.4V53.4H108.2V49.6Q70 35.2 31.8 49.6V53.4H29.6V50Z',
  /** The knob of the lid: 2px edge. */
  knob: 'M67 39V35.4H63Q61.6 35.4 61.6 34V32.2Q61.6 30.8 63 30.8H77Q78.4 30.8 78.4 32.2V34Q78.4 35.4 77 35.4H73V39',
};

const round = (value: number) => Math.round(value * 100) / 100;

/** The loaf at rest in the pot, 20 cm wide, seam down, with its top at `top`. */
export function loafInPot(top: number) {
  const base = POT_INSIDE_FLOOR;
  const shoulder = round(top + (base - top) * 0.17);
  return `M38 ${base}C31 ${base} 29.5 ${base - 5.5} 30.5 ${base - 10.5}C33 ${shoulder} 50 ${top} 70 ${top}C90 ${top} 107 ${shoulder} 109.5 ${base - 10.5}C110.5 ${base - 5.5} 109 ${base} 102 ${base}Z`;
}

/** The loaf as it goes into the pot, and its slanted cut, 1 cm deep (4 units), left of the top. */
export const LOAF_IN_POT = {
  outline: loafInPot(67),
  cut: { from: [53.1, 68.3], to: [55.9, 71.1] },
};
