/**
 * Geometry for the work-step drawings 03 (Einrollen) and 04 (Vernähen).
 *
 * Folded dough lies in layers, and the drawings sit on the concrete texture,
 * so a layer cannot hide the lines below it with an opaque fill. Instead every
 * outline is a dense polyline, and the parts covered by an upper layer are cut
 * out here (or returned separately, to be drawn as the dashed "hidden" line).
 */
export type Point = readonly [number, number];

const round = (value: number) => Math.round(value * 100) / 100;

/** A smooth dense polyline through the key points (Catmull-Rom, about 1px steps). */
export function smooth(keys: readonly Point[], closed = false): Point[] {
  const count = keys.length;
  const key = (index: number) =>
    closed ? keys[(index + count) % count] : keys[Math.min(Math.max(index, 0), count - 1)];
  const points: Point[] = [];
  const spans = closed ? count : count - 1;
  for (let index = 0; index < spans; index += 1) {
    const [before, from, to, after] = [key(index - 1), key(index), key(index + 1), key(index + 2)];
    const steps = Math.max(2, Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1])));
    for (let step = 0; step < steps; step += 1) {
      const t = step / steps;
      const axis = (a: 0 | 1) =>
        0.5 *
        (2 * from[a] +
          (to[a] - before[a]) * t +
          (2 * before[a] - 5 * from[a] + 4 * to[a] - after[a]) * t * t +
          (3 * from[a] - before[a] - 3 * to[a] + after[a]) * t * t * t);
      points.push([axis(0), axis(1)]);
    }
  }
  if (!closed) points.push(keys[count - 1]);
  return points;
}

/** A rounded rectangle as a closed dense polyline, clockwise from the top edge. */
export function roundedRect(
  left: number,
  top: number,
  right: number,
  bottom: number,
  radius: number | { leftSide: number; rightSide: number },
): Point[] {
  const { leftSide, rightSide } =
    typeof radius === 'number' ? { leftSide: radius, rightSide: radius } : radius;
  const points: Point[] = [];
  const line = (from: Point, to: Point) => {
    const steps = Math.max(1, Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1])));
    for (let step = 0; step < steps; step += 1) {
      const t = step / steps;
      points.push([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]);
    }
  };
  const corner = (centreX: number, centreY: number, r: number, startAngle: number) => {
    const steps = Math.max(2, Math.ceil((r * Math.PI) / 2));
    for (let step = 0; step < steps; step += 1) {
      const angle = startAngle + ((step / steps) * Math.PI) / 2;
      points.push([centreX + r * Math.cos(angle), centreY + r * Math.sin(angle)]);
    }
  };
  line([left + leftSide, top], [right - rightSide, top]);
  corner(right - rightSide, top + rightSide, rightSide, -Math.PI / 2);
  line([right, top + rightSide], [right, bottom - rightSide]);
  corner(right - rightSide, bottom - rightSide, rightSide, 0);
  line([right - rightSide, bottom], [left + leftSide, bottom]);
  corner(left + leftSide, bottom - leftSide, leftSide, Math.PI / 2);
  line([left, bottom - leftSide], [left, top + leftSide]);
  corner(left + leftSide, top + leftSide, leftSide, Math.PI);
  return points;
}

/** Whether the point lies inside the closed polygon (even-odd). */
export function isInside([x, y]: Point, polygon: readonly Point[]): boolean {
  let inside = false;
  for (let index = 0, last = polygon.length - 1; index < polygon.length; last = index++) {
    const [fromX, fromY] = polygon[index];
    const [toX, toY] = polygon[last];
    if (fromY > y !== toY > y && x < ((toX - fromX) * (y - fromY)) / (toY - fromY) + fromX) {
      inside = !inside;
    }
  }
  return inside;
}

/** SVG path data of one polyline. */
export function pathOf(points: readonly Point[], closed = false): string {
  if (points.length < 2) return '';
  return `M${points.map(([x, y]) => `${round(x)} ${round(y)}`).join('L')}${closed ? 'Z' : ''}`;
}

/**
 * Cuts a polyline by a test: `kept` is path data of the runs whose points pass,
 * `cut` of the runs that do not. A closed polyline is handled as a ring.
 */
export function cutBy(
  points: readonly Point[],
  keep: (point: Point) => boolean,
  closed = false,
): { kept: string; cut: string } {
  const ring = closed ? [...points, points[0]] : points;
  const runs: { passes: boolean; points: Point[] }[] = [];
  for (const point of ring) {
    const passes = keep(point);
    const current = runs[runs.length - 1];
    if (current && current.passes === passes) {
      current.points.push(point);
    } else {
      // Start the new run at the last point of the old one, so no gap opens.
      runs.push({ passes, points: current ? [current.points.at(-1)!, point] : [point] });
    }
  }
  const dataOf = (passes: boolean) =>
    runs
      .filter((run) => run.passes === passes)
      .map((run) => pathOf(run.points))
      .join('');
  return { kept: dataOf(true), cut: dataOf(false) };
}

/** The part of a polyline that no cover hides, and the part under the covers. */
export function coveredBy(
  points: readonly Point[],
  covers: readonly (readonly Point[])[],
  closed = false,
): { visible: string; hidden: string } {
  const { kept, cut } = cutBy(
    points,
    (point) => !covers.some((cover) => isInside(point, cover)),
    closed,
  );
  return { visible: kept, hidden: cut };
}

/**
 * An arrow along a polyline, as one path: the line (run there and back, so it
 * encloses no area) and a small closed head at its end. Drawn with a 1px
 * stroke and an ink fill, the head is solid, as in the other step drawings.
 */
export function arrowAlong(points: readonly Point[], head = 6, halfWidth = 2): string {
  const [tipX, tipY] = points[points.length - 1];
  const [backX, backY] = points[Math.max(0, points.length - 4)];
  const angle = Math.atan2(tipY - backY, tipX - backX);
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
  const corner = (side: number) =>
    `${round(tipX - head * cos - side * halfWidth * sin)} ${round(tipY - head * sin + side * halfWidth * cos)}`;
  const back = [...points].reverse();
  return `${pathOf(points)}L${back.map(([x, y]) => `${round(x)} ${round(y)}`).join('L')}ZM${round(tipX)} ${round(tipY)}L${corner(1)}L${corner(-1)}Z`;
}
