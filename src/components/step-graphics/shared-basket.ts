/**
 * The round banneton in section, with the loaf it shapes: one geometry for
 * the work-step drawings 05 (Vom Gärkorb in den Topf), 10 (Saatenkruste) and
 * 11 (Fingerprobe). Valentin's round banneton (ø 22 cm, outline of
 * EquipmentFigure "basket-round"), 4 units per cm, rendered at 1.5px per
 * unit (`drawing--scale-150`). The basket is cut open, so the dough inside is
 * visible: the cane of its wall is a stack of small rings.
 */
export type BasketPoint = [number, number];

const round = (value: number) => Math.round(value * 100) / 100;

/** Radius of one cane ring of the basket wall. */
export const CANE = 2.1;
/** The axis of the basket and of the loaf in it. */
export const BASKET_CENTRE = 70;
/** How far the free surface of the loaf stands above the rim, at the handles of its curve. */
const CROWN = -5;

/**
 * The banneton in section: the centre line of its coiled wall runs from rim
 * to rim. `rim` is the y of the rim; `flipped` turns the basket over, bottom
 * up.
 */
export function basket(rim: number, flipped: boolean) {
  const depth = 36.2;
  const y = (down: number) => round(flipped ? rim - down : rim + down);
  // Left wall as a cubic, then the flat bottom; the right half mirrors it.
  const side = [
    [28.1, 0],
    [29.5, 21],
    [39, depth],
    [51, depth],
  ];
  const half: BasketPoint[] = [];
  for (let step = 0; step <= 120; step += 1) {
    const t = step / 120;
    const at = (axis: 0 | 1) =>
      (1 - t) ** 3 * side[0][axis] +
      3 * (1 - t) ** 2 * t * side[1][axis] +
      3 * (1 - t) * t ** 2 * side[2][axis] +
      t ** 3 * side[3][axis];
    half.push([at(0), at(1)]);
  }
  for (let x = 51.5; x <= BASKET_CENTRE; x += 0.5) half.push([x, depth]);
  const line = [
    ...half,
    ...half
      .slice(0, -1)
      .reverse()
      .map(([x, down]) => [2 * BASKET_CENTRE - x, down]),
  ] as BasketPoint[];

  // Cane rings at equal distances along the centre line.
  const lengths = [0];
  for (let index = 1; index < line.length; index += 1) {
    lengths.push(
      lengths[index - 1] +
        Math.hypot(line[index][0] - line[index - 1][0], line[index][1] - line[index - 1][1]),
    );
  }
  const total = lengths.at(-1) ?? 0;
  const count = Math.round(total / (2 * CANE));
  const rings: { cx: number; cy: number }[] = [];
  let cursor = 0;
  for (let ring = 0; ring <= count; ring += 1) {
    const target = (total * ring) / count;
    while (cursor < line.length - 2 && lengths[cursor + 1] < target) cursor += 1;
    const share = (target - lengths[cursor]) / (lengths[cursor + 1] - lengths[cursor] || 1);
    rings.push({
      cx: round(line[cursor][0] + share * (line[cursor + 1][0] - line[cursor][0])),
      cy: y(line[cursor][1] + share * (line[cursor + 1][1] - line[cursor][1])),
    });
  }
  return { rings, line, y };
}

/**
 * The loaf as the basket shaped it: the inside of the wall, and the free
 * surface with the seam in its middle. `slip` moves it out of the basket.
 */
export function loafFromBasket(rim: number, flipped: boolean, slip = 0) {
  const { line } = basket(rim, flipped);
  const gap = CANE + 1.3;
  const y = (down: number) => round(flipped ? rim + slip - down : rim + slip + down);
  /** The side of the loaf that lies on the wall, from the left rim to the right rim (x, down). */
  const inner = line.map(([x, down], index): BasketPoint => {
    const [beforeX, beforeDown] = line[Math.max(index - 1, 0)];
    const [afterX, afterDown] = line[Math.min(index + 1, line.length - 1)];
    const length = Math.hypot(afterX - beforeX, afterDown - beforeDown);
    // Inward normal of a line that runs left wall, bottom, right wall.
    return [
      x + (gap * (afterDown - beforeDown)) / length,
      down - (gap * (afterX - beforeX)) / length,
    ];
  });
  const [startX] = inner[0];
  const [endX] = inner.at(-1) ?? inner[0];
  const points = inner.map(([x, down]) => `${round(x)} ${y(down)}`).join('L');
  /**
   * The free surface, from the right rim back to the left one, as points
   * (x, down): for a drawing that presses something into it (drawing 11).
   */
  const surface: BasketPoint[] = [];
  for (let step = 0; step <= 80; step += 1) {
    const t = step / 80;
    const at = (from: number, handleA: number, handleB: number, to: number) =>
      (1 - t) ** 3 * from +
      3 * (1 - t) ** 2 * t * handleA +
      3 * (1 - t) * t ** 2 * handleB +
      t ** 3 * to;
    surface.push([at(endX, endX - 12, startX + 12, startX), at(0, CROWN, CROWN, 0)]);
  }
  return {
    outline: `M${points}C${round(endX - 12)} ${y(CROWN)} ${round(startX + 12)} ${y(CROWN)} ${round(startX)} ${y(0)}Z`,
    // The seam: a short fold going into the dough from the middle of the free surface.
    seam: `M${BASKET_CENTRE} ${y(CROWN * 0.75)}C68.6 ${y(-1.5)} 71.4 ${y(0.5)} ${BASKET_CENTRE} ${y(3)}`,
    seamAt: [BASKET_CENTRE, y(CROWN * 0.75)],
    /** The wall side as path data without its "M", from the left rim to the right rim. */
    wall: points,
    inner,
    surface,
    y,
  };
}
