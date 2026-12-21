/**
 * The oven spring of the home page's loaf: reads the dots written by
 * scripts/loaf-oven-spring.mjs and draws the loaf at any moment of its bake.
 *
 * Every dot is a point of the loaf's skin. It has its place on the baked
 * loaf, three offsets (how far the rise, the opening score and the lifting
 * ear have carried it there) and the span of the bake it is drawn in. A frame
 * is one pass over the dots: no model, no layout, only additions.
 * No DOM here apart from the canvas the caller hands in.
 */

const MAGIC = 0x46414f4c; // 'LOAF'
const HEADER_INTS = 8;
const HEADER_FLOATS = 6;
/** Spans are stored in steps of 1/254 of the bake; 255 as an end means "to the end". */
const TIME_STEPS = 254;
const SPAN_OPEN_END = 255;
/** Each dot is stamped at one of this many sub-pixel positions per axis. */
const SUB_PIXELS = 4;

export interface LoafDots {
  count: number;
  /** The last `scoreCount` dots also move with the score and the ear. */
  scoreCount: number;
  durationMs: number;
  frameWidth: number;
  frameHeight: number;
  dotRadius: number;
  positionUnit: number;
  riseUnit: number;
  openUnit: number;
  earUnit: number;
  /** How much the ends of the score lag behind its middle. */
  spread: number;
  curveSteps: number;
  riseCurve: Float32Array;
  openCurve: Float32Array;
  earCurve: Float32Array;
  x: Uint16Array;
  y: Uint16Array;
  riseX: Int8Array;
  riseY: Int8Array;
  from: Uint8Array;
  to: Uint8Array;
  openX: Int8Array;
  openY: Int8Array;
  earX: Int8Array;
  earY: Int8Array;
  lag: Uint8Array;
}

/** Reads the file; throws when it is not a loaf file of version 1. */
export function parseLoafDots(file: ArrayBuffer): LoafDots {
  const ints = new Uint32Array(file, 0, HEADER_INTS);
  if (ints[0] !== MAGIC || ints[1] !== 1) throw new Error('not a loaf file');
  const [, , count, scoreCount, durationMs, frameWidth, frameHeight, curveSteps] = ints;
  let offset = HEADER_INTS * 4;
  const floats = new Float32Array(file, offset, HEADER_FLOATS);
  offset += HEADER_FLOATS * 4;
  const curve = () => {
    const values = new Float32Array(file, offset, curveSteps + 1);
    offset += (curveSteps + 1) * 4;
    return values;
  };
  const riseCurve = curve();
  const openCurve = curve();
  const earCurve = curve();
  // Every column is padded to 4 bytes.
  const column = <T>(
    ArrayType: { new (buffer: ArrayBuffer, offset: number, length: number): T },
    length: number,
    bytesPerValue: number,
  ) => {
    const values = new ArrayType(file, offset, length);
    offset += Math.ceil((length * bytesPerValue) / 4) * 4;
    return values;
  };
  return {
    count,
    scoreCount,
    durationMs,
    frameWidth,
    frameHeight,
    curveSteps,
    dotRadius: floats[0],
    positionUnit: floats[1],
    riseUnit: floats[2],
    openUnit: floats[3],
    earUnit: floats[4],
    spread: floats[5],
    riseCurve,
    openCurve,
    earCurve,
    x: column(Uint16Array, count, 2),
    y: column(Uint16Array, count, 2),
    riseX: column(Int8Array, count, 1),
    riseY: column(Int8Array, count, 1),
    from: column(Uint8Array, count, 1),
    to: column(Uint8Array, count, 1),
    openX: column(Int8Array, scoreCount, 1),
    openY: column(Int8Array, scoreCount, 1),
    earX: column(Int8Array, scoreCount, 1),
    earY: column(Int8Array, scoreCount, 1),
    lag: column(Uint8Array, scoreCount, 1),
  };
}

function curveValue(curve: Float32Array, steps: number, progress: number): number {
  const at = Math.min(1, Math.max(0, progress)) * steps;
  const index = Math.min(steps - 1, Math.floor(at));
  return curve[index] + (curve[index + 1] - curve[index]) * (at - index);
}

export interface LoafPainter {
  /** Draws the loaf at `progress` of its bake: 0 the scored dough, 1 the baked loaf. */
  paint(progress: number): void;
}

/**
 * A painter for a canvas of the given pixel size and ink colour. The dots are
 * stamped into one pixel buffer (round, anti-aliased, the darker value wins),
 * which is far cheaper than a path per dot.
 */
export function createLoafPainter(
  dots: LoafDots,
  canvas: HTMLCanvasElement,
  ink: [number, number, number],
): LoafPainter | null {
  const context = canvas.getContext('2d');
  if (!context) return null;
  const { width, height } = canvas;
  const scale = width / dots.frameWidth;
  const radius = dots.dotRadius * scale;
  const image = context.createImageData(width, height);
  const pixels = new Uint32Array(image.data.buffer);
  // Little endian: alpha is the top byte. Every platform the site runs on is.
  const inkValue = (ink[2] << 16) | (ink[1] << 8) | ink[0];

  // The dot at SUB_PIXELS × SUB_PIXELS positions inside a pixel.
  const stampSize = Math.ceil(radius * 2) + 2;
  const stamps: Uint8Array[] = [];
  for (let subY = 0; subY < SUB_PIXELS; subY++) {
    for (let subX = 0; subX < SUB_PIXELS; subX++) {
      const stamp = new Uint8Array(stampSize * stampSize);
      const centreX = radius + 0.5 + (subX + 0.5) / SUB_PIXELS;
      const centreY = radius + 0.5 + (subY + 0.5) / SUB_PIXELS;
      for (let row = 0; row < stampSize; row++) {
        for (let cell = 0; cell < stampSize; cell++) {
          const distance = Math.hypot(cell + 0.5 - centreX, row + 0.5 - centreY);
          stamp[row * stampSize + cell] = Math.round(
            Math.min(1, Math.max(0, radius + 0.5 - distance)) * 255,
          );
        }
      }
      stamps.push(stamp);
    }
  }

  const still = dots.count - dots.scoreCount;
  const positionScale = dots.positionUnit * scale;
  const maxX = width - stampSize;
  const maxY = height - stampSize;

  function paint(progress: number) {
    const rest = 1 - curveValue(dots.riseCurve, dots.curveSteps, progress);
    const open = curveValue(dots.openCurve, dots.curveSteps, progress);
    const ear = curveValue(dots.earCurve, dots.curveSteps, progress);
    const step = progress >= 1 ? SPAN_OPEN_END : Math.floor(Math.max(0, progress) * TIME_STEPS);
    const riseScale = rest * dots.riseUnit * scale;
    const openScale = dots.openUnit * scale;
    const earScale = dots.earUnit * scale;
    const lead = 1 + dots.spread;
    pixels.fill(0);
    for (let index = 0; index < dots.count; index++) {
      const until = dots.to[index];
      if (step < dots.from[index] || (until !== SPAN_OPEN_END && step >= until)) continue;
      let x = dots.x[index] * positionScale - dots.riseX[index] * riseScale;
      let y = dots.y[index] * positionScale - dots.riseY[index] * riseScale;
      if (index >= still) {
        // The score opens from its middle: the ends follow later.
        const at = index - still;
        const held = (dots.spread * dots.lag[at]) / 255;
        const openRest = 1 - Math.min(1, Math.max(0, open * lead - held));
        const earRest = 1 - Math.min(1, Math.max(0, ear * lead - held));
        x -= openRest * dots.openX[at] * openScale + earRest * dots.earX[at] * earScale;
        y -= openRest * dots.openY[at] * openScale + earRest * dots.earY[at] * earScale;
      }
      // Top left of the stamp; the dot's centre sits radius + 0.5 + sub-pixel inside it.
      const left = x - radius - 0.5;
      const top = y - radius - 0.5;
      const pixelX = Math.floor(left);
      const pixelY = Math.floor(top);
      if (pixelX < 0 || pixelY < 0 || pixelX > maxX || pixelY > maxY) continue;
      const stamp =
        stamps[
          Math.floor((top - pixelY) * SUB_PIXELS) * SUB_PIXELS +
            Math.floor((left - pixelX) * SUB_PIXELS)
        ];
      let source = 0;
      for (let row = 0; row < stampSize; row++) {
        let target = (pixelY + row) * width + pixelX;
        for (let cell = 0; cell < stampSize; cell++, target++, source++) {
          const alpha = stamp[source];
          if (alpha > pixels[target] >>> 24) pixels[target] = (alpha << 24) | inkValue;
        }
      }
    }
    context!.putImageData(image, 0, 0);
  }

  return { paint };
}
