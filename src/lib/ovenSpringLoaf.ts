/**
 * The oven spring of the home page's loaf (V-B, Valentin 2026-12-22): reads
 * the dots written by scripts/loaf-oven-spring.mjs and draws the loaf at any
 * moment of its bake. File version 3 has the uneven rise: every dot rises on
 * its own clock (`riseLag`, `riseWarp`). Also draws V-A on /aesthetik/laib/.
 *
 * Every dot is a point of the loaf's skin. It has its place on the baked
 * loaf, up to three offsets (how far the rise, the opening score and the
 * lifting ear have carried it there) and the span of the bake it is drawn in:
 * the ear browns because more of its dots are drawn, one by one. A frame is
 * one pass over the dots: no model, no layout, only additions.
 * No DOM here apart from the canvas the caller hands in.
 */

const MAGIC = 0x46414f4c; // 'LOAF'
const VERSION = 3;
const HEADER_INTS = 14;
const HEADER_FLOATS = 6;
/** The rise lag is stored in 255 steps. */
const LAG_STEPS = 255;
/** Baked positions are stored in 12 bits per axis: this many steps over the frame. */
const POSITION_STEPS = 4096;
/** Spans are stored in steps of 1/254 of the bake; 255 as an end means "to the end". */
const TIME_STEPS = 254;
const SPAN_OPEN_END = 255;
/** Each dot is stamped at one of this many sub-pixel positions per axis. */
const SUB_PIXELS = 4;

/**
 * The dots are sorted into four tiers, and each tier stores only what it
 * needs: the board (never moves), skin that only rises, skin that also slides
 * across the score, and the dots at the ear and on the burst. Within a tier
 * the dots drawn all through the bake come first; the file has no span for them.
 */
export interface LoafDots {
  count: number;
  /** The first `boardCount` dots lie on the board. */
  boardCount: number;
  /** The last `slideCount + earCount` dots move with the score, the last `earCount` also with the ear. */
  slideCount: number;
  earCount: number;
  durationMs: number;
  frameWidth: number;
  frameHeight: number;
  dotRadius: number;
  riseUnit: number;
  openUnit: number;
  earUnit: number;
  /** How much the last place of the score lags behind the first. */
  spread: number;
  /** A dot with rise lag 1 rises on the clock progress^(1 + riseWarp). */
  riseWarp: number;
  curveSteps: number;
  riseCurve: Float32Array;
  openCurve: Float32Array;
  earCurve: Float32Array;
  /** Baked position in frame px. */
  x: Float32Array;
  y: Float32Array;
  from: Uint8Array;
  to: Uint8Array;
  /** All but the board. */
  riseX: Int8Array;
  riseY: Int8Array;
  /** Sliding and ear dots. */
  openY: Int8Array;
  lag: Uint8Array;
  /** Ear dots. */
  openX: Int8Array;
  earX: Int8Array;
  earY: Int8Array;
  /** All but the board: 0 ahead … 255 behind. */
  riseLag: Uint8Array;
}

/** Reads the file; throws when it is not a loaf file of this version. */
export function parseLoafDots(file: ArrayBuffer): LoafDots {
  const ints = new Uint32Array(file, 0, HEADER_INTS);
  if (ints[0] !== MAGIC || ints[1] !== VERSION) throw new Error('not a loaf file');
  const [, , count, boardCount, slideCount, earCount, durationMs, frameWidth, frameHeight] = ints;
  const curveSteps = ints[9];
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
  ) => {
    const values = new ArrayType(file, offset, length);
    offset += Math.ceil(length / 4) * 4;
    return values;
  };
  // Three bytes per dot: x in the low 12 bits, y in the high 12.
  const packed = column(Uint8Array, count * 3);
  const x = new Float32Array(count);
  const y = new Float32Array(count);
  for (let index = 0; index < count; index++) {
    const value = packed[index * 3] | (packed[index * 3 + 1] << 8) | (packed[index * 3 + 2] << 16);
    x[index] = ((value & 4095) * frameWidth) / POSITION_STEPS;
    y[index] = ((value >> 12) * frameHeight) / POSITION_STEPS;
  }
  const rising = count - boardCount;
  const moving = slideCount + earCount;
  // Spans: only the dots that come or go have one in the file.
  const tierSizes = [boardCount, rising - moving, slideCount, earCount];
  const alwaysCounts = [ints[10], ints[11], ints[12], ints[13]];
  const spanned = count - alwaysCounts.reduce((sum, value) => sum + value, 0);
  const storedFrom = column(Uint8Array, spanned);
  const storedTo = column(Uint8Array, spanned);
  const from = new Uint8Array(count);
  const to = new Uint8Array(count).fill(SPAN_OPEN_END);
  let dot = 0;
  let stored = 0;
  tierSizes.forEach((size, tier) => {
    const withSpan = size - alwaysCounts[tier];
    dot += alwaysCounts[tier];
    from.set(storedFrom.subarray(stored, stored + withSpan), dot);
    to.set(storedTo.subarray(stored, stored + withSpan), dot);
    dot += withSpan;
    stored += withSpan;
  });
  return {
    count,
    boardCount,
    slideCount,
    earCount,
    durationMs,
    frameWidth,
    frameHeight,
    curveSteps,
    dotRadius: floats[0],
    riseUnit: floats[1],
    openUnit: floats[2],
    earUnit: floats[3],
    spread: floats[4],
    riseWarp: floats[5],
    riseCurve,
    openCurve,
    earCurve,
    x,
    y,
    from,
    to,
    riseX: column(Int8Array, rising),
    riseY: column(Int8Array, rising),
    openY: column(Int8Array, moving),
    lag: column(Uint8Array, moving),
    openX: column(Int8Array, earCount),
    earX: column(Int8Array, earCount),
    earY: column(Int8Array, earCount),
    riseLag: column(Uint8Array, rising),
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

  const { boardCount } = dots;
  const firstMoving = dots.count - dots.slideCount - dots.earCount;
  const firstEar = dots.count - dots.earCount;
  const maxX = width - stampSize;
  const maxY = height - stampSize;
  /** What is left of the rise, per rise lag, for the frame being drawn. */
  const riseRest = new Float32Array(LAG_STEPS + 1);

  function paint(progress: number) {
    const clock = Math.min(1, Math.max(0, progress));
    for (let lag = 0; lag <= LAG_STEPS; lag++) {
      const own = Math.pow(clock, 1 + (dots.riseWarp * lag) / LAG_STEPS);
      riseRest[lag] =
        (1 - curveValue(dots.riseCurve, dots.curveSteps, own)) * dots.riseUnit * scale;
    }
    const open = curveValue(dots.openCurve, dots.curveSteps, progress);
    const ear = curveValue(dots.earCurve, dots.curveSteps, progress);
    const step = progress >= 1 ? SPAN_OPEN_END : Math.floor(Math.max(0, progress) * TIME_STEPS);
    const openScale = dots.openUnit * scale;
    const earScale = dots.earUnit * scale;
    const lead = 1 + dots.spread;
    pixels.fill(0);
    for (let index = 0; index < dots.count; index++) {
      const until = dots.to[index];
      if (step < dots.from[index] || (until !== SPAN_OPEN_END && step >= until)) continue;
      let x = dots.x[index] * scale;
      let y = dots.y[index] * scale;
      if (index >= boardCount) {
        const riseScale = riseRest[dots.riseLag[index - boardCount]];
        x -= dots.riseX[index - boardCount] * riseScale;
        y -= dots.riseY[index - boardCount] * riseScale;
        if (index >= firstMoving) {
          // The score opens from one place: the rest follows later.
          const at = index - firstMoving;
          const held = (dots.spread * dots.lag[at]) / 255;
          const openRest = 1 - Math.min(1, Math.max(0, open * lead - held));
          y -= openRest * dots.openY[at] * openScale;
          if (index >= firstEar) {
            const earAt = index - firstEar;
            const earRest = 1 - Math.min(1, Math.max(0, ear * lead - held));
            x -= openRest * dots.openX[earAt] * openScale + earRest * dots.earX[earAt] * earScale;
            y -= earRest * dots.earY[earAt] * earScale;
          }
        }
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
