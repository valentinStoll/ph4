/**
 * Valentin's cast-iron pot in section, for the work-step drawings 05 (Vom
 * Gärkorb in den Topf) and 06 (Backen): ø 22 cm, 11 cm high without the
 * lid (Valentin's measure of the pot, the one on the equipment sheet; decided
 * 2026-12-20), 4 units per cm, rendered at 1.5px per unit: 6px per cm, the scale
 * "Arbeit" of the step drawings (the equipment sheet shows the same pot as
 * a view at 5px per cm, `POT_VIEW`).
 *
 * Round 4 (Valentin, 2026-12-20): more detail, in proportion to the other
 * drawings, and taller, so the risen loaf of drawing 06 stays below the rim.
 * The cut runs through the middle of the pot. What is cut is solid ink (cast
 * iron: wall with its thickness, the thicker floor, the bead of the rim, the
 * shell of the lid with the lip that sits inside the rim); the handles and
 * the knob are 2px edges. The handles are simple loops (Valentin, 2026-12-20,
 * round 5).
 */

/** Rendered px per unit. */
export const POT_SCALE = 1.5;
/** The pot stands on y = 96; its rim is at y = 52 (44 units, 11 cm), the inside floor at y = 92.5. */
export const POT_RIM = 52;
export const POT_INSIDE_FLOOR = 92.5;
/** The loaf lies between the inner walls, x 29 to 111. */

export const POT = {
  /** Wall, floor and the bead of the rim, cut: fill with ink. */
  body: 'M24.5 52H29V88.5Q29 92.5 33 92.5H107Q111 92.5 111 88.5V52H115.5V55.2H114V90Q114 96 108 96H32Q26 96 26 90V55.2H24.5Z',
  /** Each handle: a simple loop on the wall, 2px edge (Valentin, 2026-12-20: not in section). */
  handles:
    'M26 57H19.5Q17 57 17 59.5V62.5Q17 65 19.5 65H26M114 57H120.5Q123 57 123 59.5V62.5Q123 65 120.5 65H114',
  /** The lid on the pot, cut: a domed shell with a lip inside the rim. Fill with ink. */
  lid: 'M23.5 52V49.6Q70 31.6 116.5 49.6V52H110.4V55.4H108.2V51.6Q70 37.2 31.8 51.6V55.4H29.6V52Z',
  /** The knob of the lid: 2px edge. */
  knob: 'M67 41V37.4H63Q61.6 37.4 61.6 36V34.2Q61.6 32.8 63 32.8H77Q78.4 32.8 78.4 34.2V36Q78.4 37.4 77 37.4H73V41',
};

/**
 * The same pot as a view from the side, for the equipment sheet
 * (EquipmentFigure "pot"; style round 2026-12-20, proposal 2): the outer
 * contours of the section above, all 2px edges, with the same handles and
 * the same knob. A view is an outline, a cut through cast iron is solid ink.
 */
export const POT_VIEW = {
  /** Body with the bead of the rim. */
  body: 'M24.5 52H115.5V55.2H114V90Q114 96 108 96H32Q26 96 26 90V55.2H24.5Z',
  /** The domed lid on the rim. */
  lid: 'M23.5 52V49.6Q70 31.6 116.5 49.6V52Z',
  handles: POT.handles,
  knob: POT.knob,
};

const round = (value: number) => Math.round(value * 100) / 100;

/** The loaf at rest in the pot, 20 cm wide, seam down, with its top at `top`. */
export function loafInPot(top: number) {
  const base = POT_INSIDE_FLOOR;
  const shoulder = round(top + (base - top) * 0.17);
  return `M38 ${base}C31 ${base} 29.5 ${base - 5.5} 30.5 ${base - 10.5}C33 ${shoulder} 50 ${top} 70 ${top}C90 ${top} 107 ${shoulder} 109.5 ${base - 10.5}C110.5 ${base - 5.5} 109 ${base} 102 ${base}Z`;
}

/**
 * The loaf as it goes into the pot, and its slanted cut, left of the top: it
 * starts on the surface and ends 1 cm (4 units) below that point, at 45°.
 */
export const LOAF_IN_POT = {
  outline: loafInPot(67),
  cut: { from: [53.1, 68.3], to: [57.1, 72.3] },
};

/**
 * The loaf after the oven spring (drawing 06): 9 cm high, and the cut has
 * opened. Its highest point stays 1 cm below the rim of the pot (Valentin,
 * 2026-12-20: the dough does not stick out of the pot). The flap above the
 * cut has lifted to an edge (the ear), the dough from under it has come out
 * to its left.
 */
const RISEN_DRAWN = {
  outline:
    'M38 92.5C31 92.5 28.6 87 29.6 80C31 69.5 36 63.8 42 62.4C45.6 61.6 50 62.4 54 65C53.4 61.4 51.6 57.6 48.6 54.4C55 54.8 62 54.2 70 54.2C91 54.2 108.4 64.5 110.4 80C111.4 87 109 92.5 102 92.5Z',
  // Where the old surface ends on the left of the opened cut.
  rim: 'M42 62.4C41.4 63.6 41.6 64.8 42.6 65.8',
};
/** Drawn 38.3 units high; pressed to 36 units (9 cm) about the floor of the pot. */
const RISEN_SHARE = 36 / (POT_INSIDE_FLOOR - 54.2);
const pressed = (path: string) =>
  path.replace(
    /(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,
    (_pair, x: string, y: string) =>
      `${x} ${round(POT_INSIDE_FLOOR - (POT_INSIDE_FLOOR - Number(y)) * RISEN_SHARE)}`,
  );
export const LOAF_RISEN_IN_POT = {
  outline: pressed(RISEN_DRAWN.outline),
  rim: pressed(RISEN_DRAWN.rim),
};

/**
 * How the cut is set: a detail of the loaf at twice the scale "Arbeit" (12px
 * per cm, drawn at 1px per unit), for the cut frame of drawing 05. At 6px per
 * cm the cut is 6px deep, too small to carry its measure. A detail at a
 * larger scale is the device of the family for that (drawing 07).
 * The left part of the loaf of `LOAF_IN_POT` lies on y = `base`; the loaf is
 * broken off right of its centre line with a thin break line.
 */
export function loafCutDetail(base: number) {
  const ENLARGE = 3;
  const x = (unit: number) => round((unit - 28.5) * ENLARGE);
  const y = (unit: number) => round(base - (POT_INSIDE_FLOOR - unit) * ENLARGE);
  const outline = LOAF_IN_POT.outline.replace(
    /(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,
    (_pair, unitX: string, unitY: string) => `${x(Number(unitX))} ${y(Number(unitY))}`,
  );
  const { from, to } = LOAF_IN_POT.cut;
  const top = y(67);
  const breakAt = 150;
  // A light S from above the loaf down to its base: where the loaf is broken off.
  const breakLine = `M${breakAt} ${top - 6}C${breakAt - 5} ${round(top + (base - top) * 0.3)} ${breakAt + 5} ${round(top + (base - top) * 0.7)} ${breakAt} ${base}`;
  return {
    outline,
    /** Everything left of the break line. */
    shown: `${breakLine}H-4V${top - 6}Z`,
    breakLine: `M${breakAt} ${top - 2}C${breakAt - 4} ${round(top + (base - top) * 0.32)} ${breakAt + 5} ${round(top + (base - top) * 0.7)} ${breakAt} ${base}`,
    cut: { from: [x(from[0]), y(from[1])], to: [x(to[0]), y(to[1])] },
    centre: x(70),
    top,
  };
}

/**
 * The focaccia baked in the pot, without the lid (Valentin's text pass,
 * 2026-12-22: "Den Topf mit Backpapier auslegen … Auf der untersten Schiene
 * ohne Deckel bei 220 °C backen"; before, drawing 06 showed a tin). The dough
 * fills the floor from wall to wall, about 2,5 cm thick, with four of its
 * dimples in section: between two dimples the crumb has puffed up a little,
 * a dimple is what the bake left of it (the shapes of the tin drawing it
 * replaces, at the scale of the pot).
 */
function focacciaInPot() {
  const [left, right] = [29, 111];
  const floor = POT_INSIDE_FLOOR;
  const top = floor - 10;
  const dimples = 4;
  const span = (right - left) / dimples;
  const [reach, depth, puff] = [3.4, 4.7, 2];
  let surface = `M${left} ${top}`;
  for (let index = 0; index < dimples; index += 1) {
    const centre = round(left + span * (index + 0.5));
    const from = index === 0 ? left : round(centre - span + reach);
    surface += `Q${round((from + centre - reach) / 2)} ${top - puff} ${round(centre - reach)} ${top}`;
    surface += `C${round(centre - 1.7)} ${top} ${centre - 2} ${top + depth} ${centre} ${top + depth}`;
    surface += `C${centre + 2} ${top + depth} ${round(centre + 1.7)} ${top} ${round(centre + reach)} ${top}`;
  }
  const lastCentre = round(left + span * (dimples - 0.5));
  surface += `Q${round((lastCentre + reach + right) / 2)} ${top - puff} ${right} ${top}`;
  return {
    surface,
    /** Closed along the inner wall and the floor of the pot, with its round corners. */
    dough: `${surface}V${floor - 4}Q${right} ${floor} ${right - 4} ${floor}H${left + 4}Q${left} ${floor} ${left} ${floor - 4}Z`,
  };
}
export const FOCACCIA_IN_POT = focacciaInPot();
