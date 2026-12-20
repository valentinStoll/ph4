/**
 * The one arrow of the family "Zeichnung" (style round 2026-12-20, proposal 6):
 * a 1px line and a filled head of 7 by 5px, in every work-step drawing and in
 * the small drawings of the work plan (StepDrawings.astro). Draw the line with
 * `.drawing__thin` and the head with `.drawing__arrowhead`
 * (src/styles/drawing.css); `arrowAlong` gives both as one path for
 * `.drawing__arrow`.
 *
 * `scale` is the rendered px per unit of the drawing (1 where a unit is a
 * pixel, 1.5 in drawings 05 and 06), so the head is 7 by 5px on screen at
 * every scale.
 */
export type ArrowPoint = readonly [number, number];

/** Size of the head on screen, in px. */
export const ARROW_HEAD = { length: 7, halfWidth: 2.5 } as const;

const round = (value: number) => Math.round(value * 100) / 100;

/** The three corners of a head with its tip at x y; direction in degrees (0 = right, 90 = down). */
function headCorners(x: number, y: number, direction: number, scale: number): ArrowPoint[] {
  const angle = (direction * Math.PI) / 180;
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const length = ARROW_HEAD.length / scale;
  const halfWidth = ARROW_HEAD.halfWidth / scale;
  const [backX, backY] = [x - length * cos, y - length * sin];
  const corner = (side: number): ArrowPoint => [
    round(backX - side * halfWidth * sin),
    round(backY + side * halfWidth * cos),
  ];
  return [[round(x), round(y)], corner(1), corner(-1)];
}

/** The head as the `points` of a polygon. */
export function arrowHead(x: number, y: number, direction: number, scale = 1): string {
  return headCorners(x, y, direction, scale)
    .map(([cornerX, cornerY]) => `${cornerX},${cornerY}`)
    .join(' ');
}

/** The head as closed path data. */
export function arrowHeadPath(x: number, y: number, direction: number, scale = 1): string {
  const [tip, left, right] = headCorners(x, y, direction, scale);
  return `M${tip[0]} ${tip[1]}L${left[0]} ${left[1]}L${right[0]} ${right[1]}Z`;
}

/**
 * A straight arrow from one point to another: the line ends at the back of
 * the head, so the tip stays sharp.
 */
export function straightArrow(from: ArrowPoint, to: ArrowPoint, scale = 1) {
  const angle = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const length = ARROW_HEAD.length / scale;
  const end: ArrowPoint = [
    round(to[0] - length * Math.cos(angle)),
    round(to[1] - length * Math.sin(angle)),
  ];
  return {
    line: `M${round(from[0])} ${round(from[1])}L${end[0]} ${end[1]}`,
    head: arrowHeadPath(to[0], to[1], (angle * 180) / Math.PI, scale),
  };
}

/**
 * An arrow along a polyline, as one path: the line (run there and back, so it
 * encloses no area) and the closed head at its end. Drawn with a 1px stroke
 * and an ink fill (`.drawing__arrow`), the head is solid.
 */
export function arrowAlong(points: readonly ArrowPoint[], scale = 1): string {
  const [tipX, tipY] = points[points.length - 1];
  const [backX, backY] = points[Math.max(0, points.length - 4)];
  const direction = (Math.atan2(tipY - backY, tipX - backX) * 180) / Math.PI;
  const there = points.map(([x, y]) => `${round(x)} ${round(y)}`).join('L');
  const back = [...points]
    .reverse()
    .map(([x, y]) => `${round(x)} ${round(y)}`)
    .join('L');
  return `M${there}L${back}Z${arrowHeadPath(tipX, tipY, direction, scale)}`;
}
