/**
 * The dot raster "Teig" as set dots (authenticity E5a, docs/aesthetik/31-echtheit.md
 * proposal 5; Valentin 2026-12-22: "E5a: dann für alle Grafiken anpassen").
 *
 * Before, dough was a 6px tile: two dots in every 6 × 6 px, in rows. Now the
 * dots are set one by one (Poisson disc, dart throwing with a fixed seed): the
 * same density (2 dots per 36 px²), no rows, every dot a little bigger or
 * smaller and never quite round. They fill one field of FIELD × FIELD px that
 * wraps at its edges (the distance is measured round the edge), so it tiles
 * without a seam; at 120 px it is larger than nearly every piece of dough, so
 * no repetition shows inside a drawing.
 *
 * One field, two uses, both built from this file:
 * - the SVG pattern of the drawings (DrawingPatterns.astro), inline;
 * - the dough and the fridge of the schedule bar (ScheduleBar.css), as the
 *   mask public/assets/dough-dots.svg, written by scripts/make-dough-dots.mjs.
 *
 * A dot is a short stroke with round caps: its width is the short axis, its
 * length the difference to the long one. Dots of one width share one path, so
 * the field stays a few kilobytes.
 */
// With its extension: scripts/make-dough-dots.mjs runs this file in plain Node.
import { seededRandom } from './handDrawn.ts';

/** Side of the field, in px at 1px per unit. */
export const DOUGH_FIELD = 120;
/** Mean dot diameter (the tile had 1.5 px) and the widths the dots are sorted into. */
const DOT_WIDTHS = [1.2, 1.4, 1.6];
/** A Poisson disc of distance d sets about 0.69 / d² dots; the tile had 2 per 36 px². */
const DISTANCE = 3.3;
const SEED = 3105;
const THROWS = 60000;

/** A number in tenths, as short as SVG allows (".2", "-.1"). */
const short = (value: number) =>
  (Math.round(value * 10) / 10).toString().replace(/^(-?)0\./, '$1.');

export interface DoughDotLayer {
  /** Stroke width: the short axis of the dots of this layer. */
  width: number;
  d: string;
}

/** The dots of the field, one path per width. Deterministic. */
export function doughDotLayers(): DoughDotLayer[] {
  const random = seededRandom(SEED);
  const placed: [number, number][] = [];
  const wrap = (delta: number) => {
    const folded = Math.abs(delta) % DOUGH_FIELD;
    return Math.min(folded, DOUGH_FIELD - folded);
  };
  for (let attempt = 0; attempt < THROWS; attempt++) {
    const x = random() * DOUGH_FIELD;
    const y = random() * DOUGH_FIELD;
    if (placed.every(([ox, oy]) => Math.hypot(wrap(ox - x), wrap(oy - y)) >= DISTANCE)) {
      placed.push([x, y]);
    }
  }
  const layers = DOT_WIDTHS.map((width) => ({ width, d: '' }));
  for (const [x, y] of placed) {
    const layer = layers[Math.floor(random() * layers.length)];
    // Long axis 0 to 0.4 px longer than the short one, turned any way.
    const stretch = random() * 0.4;
    const turn = random() * Math.PI;
    const dx = Math.round(Math.cos(turn) * stretch * 10) / 10;
    const dy = Math.round(Math.sin(turn) * stretch * 10) / 10;
    const start = (sx: number, sy: number) =>
      `M${short(sx - dx / 2)} ${short(sy - dy / 2)}l${short(dx)} ${short(dy)}`;
    layer.d += start(x, y);
    // A dot that touches an edge is drawn again on the other side, so the field wraps.
    const reach = 1.2;
    const shiftsX = [0, x < reach ? DOUGH_FIELD : x > DOUGH_FIELD - reach ? -DOUGH_FIELD : 0];
    const shiftsY = [0, y < reach ? DOUGH_FIELD : y > DOUGH_FIELD - reach ? -DOUGH_FIELD : 0];
    for (const shiftX of new Set(shiftsX)) {
      for (const shiftY of new Set(shiftsY)) {
        if (shiftX !== 0 || shiftY !== 0) layer.d += start(x + shiftX, y + shiftY);
      }
    }
  }
  return layers;
}

/** The field as a standalone SVG (black dots on nothing): the mask of the schedule bar. */
export function doughDotsSvg(): string {
  const paths = doughDotLayers()
    .map((layer) => `<path stroke-width="${layer.width}" d="${layer.d}"/>`)
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${DOUGH_FIELD}" height="${DOUGH_FIELD}" viewBox="0 0 ${DOUGH_FIELD} ${DOUGH_FIELD}" fill="none" stroke="#000" stroke-linecap="round">${paths}</svg>\n`;
}
