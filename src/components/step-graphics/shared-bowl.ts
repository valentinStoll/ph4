/**
 * The mixing bowl of the work-step drawings 01 (Dehnen und Falten) and 02
 * (Coil Fold), cut open: one geometry for both (Valentin, 2026-12-20).
 * Drawn at 1px per unit in a frame of 164 by 134; the wall is a thin section
 * and is filled with ink.
 */

/** The drawing spans x 0 to 160; the frame adds 2 on each side (164 wide, as in drawing 07). */
export const BOWL_FRAME = { left: -2, width: 164, height: 134 };
/** The bowl is drawn with its foot on y = 119 and stands this much lower, on the base line. */
export const BOWL_DROP = 8;
/**
 * The base line under the bowl, in the coordinates of the frame: drawn along
 * a ruler in two pulls that overlap for a moment, the second a hair lower
 * (authenticity E6a, 2026-12-22).
 */
const BASE_Y = 119.5 + BOWL_DROP;
export const BOWL_BASE_LINE = `M${BOWL_FRAME.left} ${BASE_Y}H127M121 ${BASE_Y + 0.35}L${BOWL_FRAME.left + BOWL_FRAME.width} ${BASE_Y + 0.15}`;
/** Wall of the bowl in section: outer contour, back along the inner contour. */
export const BOWL_WALL =
  'M19 64C21 98 40 119 58 119H102C120 119 139 98 141 64H137.5C135.5 96 118 115.5 102 115.5H58C42 115.5 24.5 96 22.5 64Z';
/** Inside of the bowl, open to the top: the dough is clipped to it. */
export const BOWL_INSIDE =
  'M22.5 -20V64C24.5 96 42 115.5 58 115.5H102C118 115.5 135.5 96 137.5 64V-20Z';
/** The dough at rest in the bowl, before a fold (to be clipped to the inside). */
export const BOWL_DOUGH_AT_REST = 'M10 99C40 88 120 88 150 99V130H10Z';
