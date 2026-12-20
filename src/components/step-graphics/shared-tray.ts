/**
 * The bakes outside the pot, for work-step drawing 06 (Valentin, 2026-12-20:
 * "Focaccia: Beim Backen fehlt die Grafik komplett. Blech-Zeichnung ja.
 * Ciabatta: Beim Backen fehlen zwei Grafiken, einmal mit Dampf, einmal ohne.
 * Blech-Zeichnung ja."). Both are side sections at the scale "Arbeit" (6px
 * per cm, 1px per unit) in the frame of the family, 164px wide, and lower
 * than wide, so they fit a square picture.
 *
 * Sheet metal in section is the 2px line, dough the 1px line with the raster
 * "Teig" (src/styles/drawing.css). No size is written anywhere.
 *
 * - Focaccia: the tin cut across its short side (20 cm, 4 cm high) on the
 *   base line, the dough 2,5 cm thick with its dimples, a third of the way down after the bake. The long side (30 cm)
 *   would be 180px and does not fit the frame.
 * - Ciabatta: one piece along its length (25 cm) on the tray. The other
 *   pieces lie behind it, so the drawing is the same at every amount. Below,
 *   on the floor of the oven, the dish of water; the steam is three thin
 *   arrows (the one arrow of the family), no cloud. In the second state the
 *   dish is gone, the piece is higher and the dashed line is the piece as it
 *   went in (Strichlinie = before, as in the pot).
 */
import { straightArrow } from './shared-arrow';

const round = (value: number) => Math.round(value * 100) / 100;

/** Width of both frames, as every frame of the work-step drawings. */
export const TRAY_FRAME_WIDTH = 164;

function focacciaTin() {
  const rim = 18;
  const floor = 42;
  const height = floor + 4;
  const top = 27;
  const [left, right] = [26, 138];
  const dimples = 4;
  const span = (right - left) / dimples;
  // Between two dimples the crumb has puffed up a little; a dimple is what the bake left of it.
  let surface = `M${left} ${top}`;
  for (let index = 0; index < dimples; index += 1) {
    const centre = round(left + span * (index + 0.5));
    const from = index === 0 ? left : round(centre - span + 5);
    surface += `Q${round((from + centre - 5) / 2)} ${top - 3} ${centre - 5} ${top}`;
    surface += `C${centre - 2.5} ${top} ${centre - 3} ${top + 7} ${centre} ${top + 7}`;
    surface += `C${centre + 3} ${top + 7} ${centre + 2.5} ${top} ${centre + 5} ${top}`;
  }
  const lastCentre = round(left + span * (dimples - 0.5));
  surface += `Q${round((lastCentre + 5 + right) / 2)} ${top - 3} ${right} ${top}`;
  return {
    width: TRAY_FRAME_WIDTH,
    height,
    baseLine: `M0 ${floor + 2.5}H${TRAY_FRAME_WIDTH}`,
    // Flared walls, round corners, a short lip at the rim: one 2px line.
    tin: `M19 ${rim}H22L24.5 ${floor - 4}Q25 ${floor} 29 ${floor}H135Q139 ${floor} 139.5 ${floor - 4}L142 ${rim}H145`,
    dough: `${surface}L137 ${floor}H27Z`,
    surface,
  };
}

/** One piece of ciabatta from its long side, `height` px high, lying on y = `base`. */
function slipper(base: number, height: number) {
  const y = (share: number) => round(base - height * share);
  return `M15 ${base}C8 ${base} 7 ${y(0.35)} 11 ${y(0.6)}C16 ${y(0.95)} 40 ${y(1)} 68 ${y(0.96)}C96 ${y(1.03)} 126 ${y(1)} 145 ${y(0.8)}C155 ${y(0.62)} 158 ${y(0.3)} 155 ${y(0.1)}C154 ${base} 152 ${base} 149 ${base}Z`;
}

function ciabattaTray() {
  const tray = 46;
  const floor = 104;
  const lies = tray - 1;
  const dish = { left: 34, right: 130, rim: 80, floor: floor - 1 };
  const level = dish.rim + 7;
  return {
    width: TRAY_FRAME_WIDTH,
    height: floor + 2,
    baseLine: `M0 ${floor + 0.5}H${TRAY_FRAME_WIDTH}`,
    // The tray is wider than the frame: its line runs out on both sides.
    tray: `M0 ${tray}H${TRAY_FRAME_WIDTH}`,
    /** As it goes in: 3,5 cm high. */
    pieceIn: slipper(lies, 21),
    /** Baked: 5 cm high. */
    pieceRisen: slipper(lies, 30),
    dish: `M${dish.left} ${dish.rim}L${dish.left + 4} ${dish.floor - 4}Q${dish.left + 4.5} ${dish.floor} ${dish.left + 9} ${dish.floor}H${dish.right - 9}Q${dish.right - 4.5} ${dish.floor} ${dish.right - 4} ${dish.floor - 4}L${dish.right} ${dish.rim}`,
    // Water as in drawing 07: the level and a few short strokes under it.
    water: `M${dish.left + 2} ${level}H${dish.right - 2}M49 ${level + 5}H63M75 ${level + 8}H91M99 ${level + 4}H111`,
    steam: [58, 82, 106].map((x) => straightArrow([x, dish.rim - 4], [x, tray + 6])),
  };
}

export const FOCACCIA_TIN = focacciaTin();
export const CIABATTA_TRAY = ciabattaTray();
