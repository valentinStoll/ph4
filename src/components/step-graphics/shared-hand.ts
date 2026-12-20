/**
 * The hand of the work-step drawings 01, 02 and 08: a thin outline on paper,
 * 1px per unit. A hand is drawn only where the grip itself is what the frame
 * says (stretching, coil fold, tightening on the bench); a tool is drawn
 * without the hand that holds it (style round 2026-12-20, proposal 9).
 * Fill it with `.drawing__paper`. The arrow lives in shared-arrow.ts.
 */

/**
 * A hand seen on its back, fingers down, the fingertips at 0 0 (they hold the
 * dough); the arm leaves upwards. The thumb is on the right.
 */
export const HAND =
  'M-9 -170V-46C-9 -40 -12 -36 -12 -30V-3Q-12 1 -9 1Q-6 1 -6 -3Q-6 2 -3 2Q0 2 0 -3Q0 2 3 2Q6 2 6 -3Q6 1 9 1Q12 1 12 -3V-16C16 -12 21 -10 21 -15C21 -22 16 -30 12 -34C12 -38 9 -40 9 -46V-170';
/** Gaps between the fingers. */
export const HAND_DETAIL = 'M-6 -3V-21M0 -3V-23M6 -3V-21';
