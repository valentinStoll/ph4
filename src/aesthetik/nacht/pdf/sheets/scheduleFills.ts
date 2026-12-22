/**
 * The fills of the schedule bar as plain paths for print. An SVG pattern is
 * rasterised by Chromium's PDF output (a bar with four patterns made a 5.7 MB
 * file); lines and dots written out stay vector and cost a few kilobytes.
 * The drawings are those of the recipe page (ScheduleBar.css): starter a
 * diagonal hatch, dough the set dots of src/lib/doughDots.ts, the fridge the
 * same dots light on ink, the oven heat lines, cooling empty.
 */
import { DOUGH_FIELD, doughDotLayers } from '../../../../lib/doughDots';
import type { SegmentKind } from '../../../../lib/schedule';

export interface FillPath {
  d: string;
  /** Stroke width in px. */
  width: number;
  /** Dots end round, lines end flat. */
  round: boolean;
  /** Light on the black night. */
  light: boolean;
}

const fixed = (value: number) => Math.round(value * 10) / 10;

/** Every dot of the field: its start, its small stroke and its layer width. */
const FIELD_DOTS = doughDotLayers().map((layer) => ({
  width: layer.width,
  dots: [...layer.d.matchAll(/M(-?\.?[\d.]*) (-?\.?[\d.]*)l(-?\.?[\d.]*) (-?\.?[\d.]*)/g)].map(
    (match) => match.slice(1, 5).map(Number) as [number, number, number, number],
  ),
}));

function dots(x: number, y: number, w: number, h: number, light: boolean): FillPath[] {
  const inset = 1.6;
  return FIELD_DOTS.map(({ width, dots: fieldDots }) => {
    let d = '';
    for (let tile = 0; tile < w; tile += DOUGH_FIELD) {
      for (const [dotX, dotY, dx, dy] of fieldDots) {
        const px = tile + dotX;
        if (px < inset || px > w - inset || dotY < inset || dotY > h - inset) continue;
        d += `M${fixed(x + px)} ${fixed(y + dotY)}l${dx} ${dy}`;
      }
    }
    return { d, width, round: true, light };
  });
}

/** 45° lines, 6px apart, cut at the edges of the box. */
function hatch(x: number, y: number, w: number, h: number): FillPath[] {
  let d = '';
  for (let offset = 6 - (h % 6); offset < w + h; offset += 6) {
    // The line runs from the bottom edge up to the right.
    const startX = Math.max(0, offset - h);
    const endX = Math.min(w, offset);
    if (endX - startX < 0.5) continue;
    d += `M${fixed(x + startX)} ${fixed(y + h - (offset - h < 0 ? h - offset : 0))}L${fixed(x + endX)} ${fixed(y + (offset > w ? offset - w : 0))}`;
  }
  return [{ d, width: 0.8, round: false, light: false }];
}

/** Heat lines: waves of 12px length, one every 7px, along the bar. */
function waves(x: number, y: number, w: number, h: number): FillPath[] {
  let d = '';
  for (let row = 3.5; row < h - 1; row += 7) {
    for (let px = 0; px <= w; px += 1.5) {
      const py = row - Math.sin((px / 12) * 2 * Math.PI);
      d += `${px === 0 ? 'M' : 'L'}${fixed(x + px)} ${fixed(y + py)}`;
    }
  }
  return [{ d, width: 0.8, round: false, light: false }];
}

/** The fill of one segment or legend swatch in the box x, y, w, h. */
export function segmentFill(
  kind: SegmentKind,
  x: number,
  y: number,
  w: number,
  h: number,
): FillPath[] {
  if (kind === 'starter') return hatch(x, y, w, h);
  if (kind === 'dough') return dots(x, y, w, h, false);
  if (kind === 'fridge') return dots(x, y, w, h, true);
  if (kind === 'oven') return waves(x, y, w, h);
  return [];
}
