/**
 * Stipple films (crumb, scoring, starter, sieve): reads the dots written by
 * the kit in src/aesthetik/nacht/grafiken/make/ (stipple-kit.mjs; files are
 * checked in under public/assets/films/) and draws the film at any moment.
 * The same idea as the loaf of the home page (src/lib/ovenSpringLoaf.ts),
 * with a file format that fits any scene. Component: StippleFilm.astro.
 *
 * A dot has its place at the end of every movement, one offset per movement
 * ("channel") and the span of the film it is drawn in. A channel is a curve
 * over time; some channels run per dot, from the dot's own start (flour
 * falling grain by grain). A frame is one pass over the dots.
 * No DOM here apart from the canvas the caller hands in.
 */

const MAGIC = 0x50495453; // 'STIP'
const VERSION = 2;
const HEADER_INTS = 12;
/** Positions are stored in 12 bits per axis: this many steps over the frame. */
const POSITION_STEPS = 4096;
/** Spans are stored in steps of 1/254 of the film; 255 as an end means "to the end". */
const TIME_STEPS = 254;
const SPAN_OPEN_END = 255;
/** Each dot is stamped at one of this many sub-pixel positions per axis. */
const SUB_PIXELS = 4;

interface FilmChannel {
  /** Frame px per stored step. */
  unit: number;
  /** Share of the film one dot's run takes; 0 when the channel runs with the film. */
  duration: number;
  curve: Float32Array;
  /** Offsets of the moving dots. */
  x: Int8Array;
  y: Int8Array;
  /** Start of each moving dot's run, in 1/255 of the film; only with a duration. */
  start: Uint8Array | null;
}

export interface StippleFilm {
  count: number;
  /** The first `stillCount` dots never move. */
  stillCount: number;
  durationMs: number;
  frameWidth: number;
  frameHeight: number;
  dotRadius: number;
  curveSteps: number;
  channels: FilmChannel[];
  /** Place in frame px once every channel is at 1. */
  x: Float32Array;
  y: Float32Array;
  from: Uint8Array;
  to: Uint8Array;
}

/** Reads the file; throws when it is not a film of this version. */
export function parseStippleFilm(file: ArrayBuffer): StippleFilm {
  const ints = new Uint32Array(file, 0, HEADER_INTS);
  if (ints[0] !== MAGIC || ints[1] !== VERSION) throw new Error('not a stipple film');
  const [, , count, stillCount, alwaysStill, alwaysMoving, durationMs, frameWidth, frameHeight] =
    ints;
  const channelCount = ints[9];
  const curveSteps = ints[10];
  let offset = HEADER_INTS * 4;
  const float = () => {
    const value = new Float32Array(file, offset, 1)[0];
    offset += 4;
    return value;
  };
  const dotRadius = float();
  const heads = Array.from({ length: channelCount }, () => {
    const unit = float();
    const duration = float();
    const curve = new Float32Array(file, offset, curveSteps + 1);
    offset += (curveSteps + 1) * 4;
    return { unit, duration, curve };
  });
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
  // Spans: only the dots that come or go have one in the file.
  const movingCount = count - stillCount;
  const spannedStill = stillCount - alwaysStill;
  const spannedMoving = movingCount - alwaysMoving;
  const storedFrom = column(Uint8Array, spannedStill + spannedMoving);
  const storedTo = column(Uint8Array, spannedStill + spannedMoving);
  const from = new Uint8Array(count);
  const to = new Uint8Array(count).fill(SPAN_OPEN_END);
  from.set(storedFrom.subarray(0, spannedStill), alwaysStill);
  to.set(storedTo.subarray(0, spannedStill), alwaysStill);
  from.set(storedFrom.subarray(spannedStill), stillCount + alwaysMoving);
  to.set(storedTo.subarray(spannedStill), stillCount + alwaysMoving);
  // A channel stores only the ranges of moving dots it moves; spread them out again.
  const channels = heads.map((head) => {
    const rangeCount = new Uint32Array(file, offset, 1)[0];
    const ranges = new Uint32Array(file, offset + 4, rangeCount * 2);
    offset += 4 + rangeCount * 8;
    let stored = 0;
    for (let range = 0; range < rangeCount; range++) stored += ranges[range * 2 + 1];
    const spread = <T extends Int8Array | Uint8Array>(packedColumn: T, target: T) => {
      let at = 0;
      for (let range = 0; range < rangeCount; range++) {
        const length = ranges[range * 2 + 1];
        target.set(packedColumn.subarray(at, at + length), ranges[range * 2]);
        at += length;
      }
      return target;
    };
    return {
      ...head,
      x: spread(column(Int8Array, stored), new Int8Array(movingCount)),
      y: spread(column(Int8Array, stored), new Int8Array(movingCount)),
      start:
        head.duration > 0 ? spread(column(Uint8Array, stored), new Uint8Array(movingCount)) : null,
    };
  });
  return {
    count,
    stillCount,
    durationMs,
    frameWidth,
    frameHeight,
    dotRadius,
    curveSteps,
    channels,
    x,
    y,
    from,
    to,
  };
}

function curveValue(curve: Float32Array, steps: number, progress: number): number {
  const at = Math.min(1, Math.max(0, progress)) * steps;
  const index = Math.min(steps - 1, Math.floor(at));
  return curve[index] + (curve[index + 1] - curve[index]) * (at - index);
}

export interface FilmPainter {
  /** Draws the film at `progress`: 0 its first moment, 1 its last. */
  paint(progress: number): void;
}

/**
 * A painter for a canvas of the given pixel size and ink colour. The dots are
 * stamped into one pixel buffer (round, anti-aliased, the darker value wins),
 * which is far cheaper than a path per dot.
 */
export function createFilmPainter(
  film: StippleFilm,
  canvas: HTMLCanvasElement,
  ink: [number, number, number],
): FilmPainter | null {
  const context = canvas.getContext('2d');
  if (!context) return null;
  const { width, height } = canvas;
  const scale = width / film.frameWidth;
  const radius = film.dotRadius * scale;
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

  const { stillCount, channels, curveSteps } = film;
  const maxX = width - stampSize;
  const maxY = height - stampSize;
  const shared = new Float32Array(channels.length);

  function paint(progress: number) {
    const time = Math.min(1, Math.max(0, progress));
    const step = time >= 1 ? SPAN_OPEN_END : Math.floor(time * TIME_STEPS);
    channels.forEach((channel, index) => {
      // How far the channel still is from its end, in px per stored step.
      shared[index] = (1 - curveValue(channel.curve, curveSteps, time)) * channel.unit * scale;
    });
    pixels.fill(0);
    for (let index = 0; index < film.count; index++) {
      const until = film.to[index];
      if (step < film.from[index] || (until !== SPAN_OPEN_END && step >= until)) continue;
      let x = film.x[index] * scale;
      let y = film.y[index] * scale;
      if (index >= stillCount) {
        const at = index - stillCount;
        for (let which = 0; which < channels.length; which++) {
          const channel = channels[which];
          const offsetX = channel.x[at];
          const offsetY = channel.y[at];
          if (offsetX === 0 && offsetY === 0) continue;
          const rest = channel.start
            ? (1 -
                curveValue(
                  channel.curve,
                  curveSteps,
                  (time - channel.start[at] / 255) / channel.duration,
                )) *
              channel.unit *
              scale
            : shared[which];
          x -= rest * offsetX;
          y -= rest * offsetY;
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
