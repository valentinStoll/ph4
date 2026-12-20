/**
 * The hand of the work-step drawings 01, 02 and 08, and their small solid
 * arrowhead. The hand is a thin outline on paper, 1px per unit.
 */

/**
 * A hand seen on its back, fingers down, the fingertips at 0 0 (they hold the
 * dough); the arm leaves upwards. The thumb is on the right.
 */
export const HAND =
  'M-9 -170V-46C-9 -40 -12 -36 -12 -30V-3Q-12 1 -9 1Q-6 1 -6 -3Q-6 2 -3 2Q0 2 0 -3Q0 2 3 2Q6 2 6 -3Q6 1 9 1Q12 1 12 -3V-16C16 -12 21 -10 21 -15C21 -22 16 -30 12 -34C12 -38 9 -40 9 -46V-170';
/** Gaps between the fingers. */
export const HAND_DETAIL = 'M-6 -3V-21M0 -3V-23M6 -3V-21';

const round = (value: number) => Math.round(value * 100) / 100;

/** Small filled arrowhead with its tip at x y; direction in degrees (0 = right, 90 = down). */
export function arrowHead(x: number, y: number, direction: number) {
  const angle = (direction * Math.PI) / 180;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const [backX, backY] = [x - 7 * cos, y - 7 * sin];
  const corner = (side: number) =>
    `${round(backX - side * 2.5 * sin)},${round(backY + side * 2.5 * cos)}`;
  return `${x},${y} ${corner(1)} ${corner(-1)}`;
}
