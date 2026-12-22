/**
 * The outline of the home loaf at any moment of its bake, for the hole it
 * cuts into the wordmark (N4-01 "Der Laib steht vor der Wand", Valentin
 * 2026-12-22: "übernehmen"). Build time only: it reads the dots of
 * public/assets/loaf-oven-spring.bin, paints a moment with the painter the
 * page uses (src/lib/ovenSpringLoaf.ts) into a plain pixel buffer and closes
 * the dots into one shape.
 *
 * The loaf is a stipple: between its dots the wall would show, and so would
 * the wordmark behind it. The wordmark therefore gets a hole in the shape of
 * the loaf (HomeFront CSS, src/lib/homeFront.ts), and the hole grows with the
 * loaf while it bakes.
 *
 * An outline is a list of points around the loaf, as fractions of the loaf's
 * frame (0 to 1 in x and y). Every outline has the same number of points in
 * the same order (rays from one centre), so the outlines of two moments can
 * be blended into each other.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createLoafPainter, parseLoafDots, type LoafDots } from './ovenSpringLoaf';

/** Width of the pixel buffer the outline is found in (the frame is 900 × 581). */
const BUFFER_WIDTH = 900;
/** A pixel counts as a dot from this alpha on (as scripts make-loaf-mask did). */
const DOT_ALPHA = 40;
/** Rows and columns that take the widest reach of this many neighbours to either side. */
const NEIGHBOURS = 4;
/** Points of an outline. */
export const OUTLINE_POINTS = 72;

export type Outline = [x: number, y: number][];

let cachedDots: LoafDots | undefined;
function loafDots(): LoafDots {
  if (!cachedDots) {
    const file = readFileSync(join(process.cwd(), 'public/assets/loaf-oven-spring.bin'));
    cachedDots = parseLoafDots(
      file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength) as ArrayBuffer,
    );
  }
  return cachedDots;
}

/** Bake time of the loaf in ms (the page's film runs this long). */
export function loafBakeMs(): number {
  return loafDots().durationMs;
}

/** The alpha of every pixel of the loaf at `progress` (0 scored dough, 1 baked). */
function paintAlpha(progress: number): { alpha: Uint8Array; width: number; height: number } {
  const dots = loafDots();
  const width = BUFFER_WIDTH;
  const height = Math.round((width * dots.frameHeight) / dots.frameWidth);
  let painted: Uint8ClampedArray | undefined;
  const canvas = {
    width,
    height,
    getContext: () => ({
      createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }),
      putImageData: (image: { data: Uint8ClampedArray }) => {
        painted = image.data;
      },
    }),
  } as unknown as HTMLCanvasElement;
  const painter = createLoafPainter(dots, canvas, [0, 0, 0]);
  if (!painter) throw new Error('loafHole: no painter');
  painter.paint(progress);
  if (!painted) throw new Error('loafHole: nothing painted');
  const alpha = new Uint8Array(width * height);
  for (let index = 0; index < alpha.length; index++) alpha[index] = painted[index * 4 + 3];
  return { alpha, width, height };
}

/**
 * The closed shape of the dots: the loaf has no dents, so its shape is what
 * lies between the first and the last dot of every row and of every column at
 * once. Where the light side has only a few dots a single row or column falls
 * short, so each takes the widest reach of its neighbours.
 */
function closedShape(alpha: Uint8Array, width: number, height: number): Uint8Array {
  const isDot = (x: number, y: number) => alpha[y * width + x] > DOT_ALPHA;
  function reach(lines: number, along: number, dotAt: (line: number, step: number) => boolean) {
    const first = new Array<number>(lines).fill(Infinity);
    const last = new Array<number>(lines).fill(-1);
    for (let line = 0; line < lines; line++) {
      for (let step = 0; step < along; step++) {
        if (!dotAt(line, step)) continue;
        if (first[line] === Infinity) first[line] = step;
        last[line] = step;
      }
    }
    return first.map((value, line): [number, number] => {
      if (value === Infinity) return [Infinity, -1];
      let from = Infinity;
      let to = -1;
      const lo = Math.max(0, line - NEIGHBOURS);
      const hi = Math.min(lines - 1, line + NEIGHBOURS);
      for (let near = lo; near <= hi; near++) {
        from = Math.min(from, first[near]);
        to = Math.max(to, last[near]);
      }
      return [from, to];
    });
  }
  const rows = reach(height, width, (y, x) => isDot(x, y));
  const columns = reach(width, height, (x, y) => isDot(x, y));
  const shape = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (x >= rows[y][0] && x <= rows[y][1] && y >= columns[x][0] && y <= columns[x][1]) {
        shape[y * width + x] = 1;
      }
    }
  }
  return shape;
}

/** Centre of the rays: the middle of the baked loaf's shape. */
let cachedCentre: [number, number] | undefined;
function rayCentre(): [number, number] {
  if (!cachedCentre) {
    const { alpha, width, height } = paintAlpha(1);
    const shape = closedShape(alpha, width, height);
    let [left, right, top, bottom] = [width, 0, height, 0];
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (!shape[y * width + x]) continue;
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
    }
    cachedCentre = [(left + right) / 2, (top + bottom) / 2];
  }
  return cachedCentre;
}

const outlines = new Map<number, Outline>();

/** The outline of the loaf at `progress` of its bake. */
export function loafOutline(progress: number): Outline {
  const known = outlines.get(progress);
  if (known) return known;
  const { alpha, width, height } = paintAlpha(progress);
  const shape = closedShape(alpha, width, height);
  const [centreX, centreY] = rayCentre();
  const longest = Math.hypot(width, height);
  const outline: Outline = [];
  for (let index = 0; index < OUTLINE_POINTS; index++) {
    // Clockwise on screen, starting to the left of the centre.
    const angle = Math.PI + (index / OUTLINE_POINTS) * Math.PI * 2;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    let edge = 0;
    for (let distance = 0; distance < longest; distance += 0.5) {
      const x = Math.round(centreX + dx * distance);
      const y = Math.round(centreY + dy * distance);
      if (x < 0 || y < 0 || x >= width || y >= height) break;
      if (shape[y * width + x]) edge = distance;
    }
    outline.push([(centreX + dx * edge) / width, (centreY + dy * edge) / height]);
  }
  outlines.set(progress, outline);
  return outline;
}
