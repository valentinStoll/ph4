/**
 * The two cane baskets drawn after the thing (authenticity E9a,
 * docs/aesthetik/31-echtheit.md proposal 9; Valentin 2026-12-22: "E9a: ja"),
 * for src/components/EquipmentFigure.astro: its frame and scale (base line
 * y = 96, 4 units per cm) and the same spans for the dimension lines, so the
 * measures are unchanged. Built once at build time with fixed seeds.
 *
 * A cane basket is one cane coiled from the middle of the base up to the rim.
 * So the oval basket from above is a spiral, not rings, and the round basket
 * from the side has grooves that climb, not three level lines.
 */
import { seededRandom, smoothPath, type Point } from './handDrawn';

const round = (value: number) => Math.round(value * 100) / 100;

/** The oval basket from above: 25 × 15 cm, the cane coiled round a straight first piece. */
const OVAL = { centreY: 66, left: 56, right: 84, rim: 30 };
/** The ends are flatter curves than a half circle: the basket is 25 cm long, not 21. */
const OVAL_END_STRETCH = (50 - (OVAL.right - OVAL.left) / 2) / OVAL.rim;
const OVAL_TURNS = 5.25;
/** Where on a turn the cane ends (0 = lower right, clockwise on screen): on the upper long side. */
const OVAL_END_AT = 0.69;

function onStadium(reach: number, turn: number): Point {
  const straight = OVAL.right - OVAL.left;
  const cap = Math.PI * reach;
  let along = (((turn % 1) + 1) % 1) * (2 * straight + 2 * cap);
  if (along < straight) return [OVAL.right - along, OVAL.centreY + reach];
  along -= straight;
  if (along < cap) {
    const angle = Math.PI / 2 + along / reach;
    return [
      OVAL.left + reach * OVAL_END_STRETCH * Math.cos(angle),
      OVAL.centreY + reach * Math.sin(angle),
    ];
  }
  along -= cap;
  if (along < straight) return [OVAL.left + along, OVAL.centreY - reach];
  along -= straight;
  const angle = -Math.PI / 2 + along / reach;
  return [
    OVAL.right + reach * OVAL_END_STRETCH * Math.cos(angle),
    OVAL.centreY + reach * Math.sin(angle),
  ];
}

export function ovalBasket() {
  const random = seededRandom(3109);
  const phases = [random() * 6.283, random() * 6.283];
  const points: Point[] = [];
  const steps = Math.round(OVAL_TURNS * 48);
  const first = 2.6;
  for (let step = 0; step <= steps; step++) {
    const progress = step / steps;
    // The wall is steeper than the base: seen from above the coils close up towards the rim.
    const eased = 0.72 * progress + 0.28 * (1 - (1 - progress) ** 2);
    // The cane is not one thickness.
    const uneven =
      0.42 * Math.sin(progress * 41 + phases[0]) * Math.min(1, progress * 5) * (1 - progress ** 6);
    const reach = first + (OVAL.rim - first) * eased + uneven;
    points.push(onStadium(reach, progress * OVAL_TURNS + OVAL_END_AT - OVAL_TURNS));
  }
  const [endX, endY] = onStadium(OVAL.rim, OVAL_END_AT);
  const rim: Point[] = [];
  for (let step = 0; step < 72; step++) rim.push(onStadium(OVAL.rim, step / 72));
  return {
    /** The rim: the visible edge of the basket. */
    rim: smoothPath(rim, true),
    coil: smoothPath(points),
    /** The end of the cane, cut off and pinned under the rim. */
    end: `M${round(endX - 0.4)} ${round(endY - 1.4)}L${round(endX + 0.9)} ${round(endY + 4.6)}`,
  };
}

/** The round basket from the side: ø 22 cm, 9.5 cm high. Right half of the old outline: (114 58) to (90 96). */
function roundWallX(y: number): number {
  let low = 0;
  let high = 1;
  const at = (t: number): Point => {
    const u = 1 - t;
    return [
      u * u * u * 114 + 3 * u * u * t * 112 + 3 * u * t * t * 102 + t * t * t * 90,
      u * u * u * 58 + 3 * u * u * t * 80 + 3 * u * t * t * 96 + t * t * t * 96,
    ];
  };
  for (let step = 0; step < 30; step++) {
    const middle = (low + high) / 2;
    if (at(middle)[1] < y) low = middle;
    else high = middle;
  }
  return at((low + high) / 2)[0];
}

export function roundBasket() {
  const random = seededRandom(3110);
  const coils = 8;
  const top = 58;
  const bottom = 96;
  const pitch = (bottom - top) / coils;
  // Where one coil ends and the next begins on the right wall; the cane is uneven.
  const rightSteps = [top];
  for (let coil = 1; coil < coils; coil++) {
    rightSteps.push(top + coil * pitch + (random() - 0.5) * 0.9);
  }
  rightSteps.push(bottom);
  // The cane climbs: on the left wall every coil stands half a cane higher.
  const leftSteps = rightSteps.map((y, index) =>
    index === 0 || index === coils ? y : y - pitch * (0.42 + random() * 0.16),
  );
  const bulge = 1.25;
  const wall = (steps: number[], side: 1 | -1) =>
    steps.slice(1).map((y, index) => {
      const from = steps[index];
      const x = 70 + side * (roundWallX(y) - 70);
      const fromX = 70 + side * (roundWallX(from) - 70);
      return { from: [fromX, from] as Point, to: [x, y] as Point };
    });
  const right = wall(rightSteps, 1);
  const left = wall(leftSteps, -1);
  const scallop = ({ from, to }: { from: Point; to: Point }, side: 1 | -1, reverse: boolean) => {
    const end = reverse ? from : to;
    const controlX = (from[0] + to[0]) / 2 + side * bulge * 2;
    const controlY = (from[1] + to[1]) / 2 + 0.6;
    return { d: `Q${round(controlX)} ${round(controlY)} ${round(end[0])} ${round(end[1])}` };
  };
  let outline = `M26 58H114`;
  for (const piece of right) outline += scallop(piece, 1, false).d;
  outline += `H50`;
  for (const piece of [...left].reverse()) outline += scallop(piece, -1, true).d;
  outline += 'Z';
  // The grooves between the coils: from a notch on the left wall down to the next on the right.
  const grooves = right
    .slice(0, -1)
    .map((piece, index) => {
      const [toX, toY] = piece.to;
      const [fromX, fromY] = left[index].to;
      const sag = 0.5 + random() * 0.5;
      return `M${round(fromX)} ${round(fromY)}Q${round((fromX + toX) / 2 + (random() - 0.5) * 14)} ${round((fromY + toY) / 2 + sag)} ${round(toX)} ${round(toY)}`;
    })
    .join('');
  return { outline, grooves };
}
