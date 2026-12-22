/**
 * The bake on the tray, for work-step drawing 06 (Valentin, 2026-12-20:
 * "Ciabatta: Beim Backen fehlen zwei Grafiken, einmal mit Dampf, einmal ohne.
 * Blech-Zeichnung ja."): a side section at the scale "Arbeit" (6px per cm,
 * 1px per unit) in the frame of the family, 164px wide, and lower than wide,
 * so it fits a square picture. The focaccia had its tin here; since
 * Valentin's text pass (2026-12-22) it is baked in the pot (shared-pot.ts,
 * `FOCACCIA_IN_POT`).
 *
 * Sheet metal in section is the 2px line, dough the 1px line with the raster
 * "Teig" (src/styles/drawing.css). No size is written anywhere.
 *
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

export const CIABATTA_TRAY = ciabattaTray();
