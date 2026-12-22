// Stipple films of the night round (test page /aesthetik/nacht/grafiken/):
// the technique of the home page's loaf (scripts/loaf-oven-spring.mjs), made
// general so that one scene file describes one drawing and its motion.
//
// A film is a set of dots of one size and one ink. Every dot is a point of
// the thing drawn and moves with it. A scene gives:
//   channels   the movements of the film, each a curve over time (0 … 1);
//              a channel with a `duration` runs per dot, from the dot's own
//              start (flour that falls grain by grain);
//   layers     where dots may lie: random points, spaced by dart throwing
//              on the frame at the layer's reference time;
//   pose       where a point is for given channel values;
//   tone       how dark the drawing is at a point at a time (0 … 1), already
//              divided by how much closer the dots lie there than at the
//              reference time. A dot of level n is drawn while the tone
//              reaches its level: darker is more dots, nothing else.
// The kit throws the darts, finds each dot's span and offsets, writes the
// file for ../stippleFilm.ts and draws frames the way the page does.
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

export const INK = [10, 10, 10]; // --ink
export const CURVE_STEPS = 64;
export const TIME_STEPS = 254; // spans in steps of 1/254; 255 as an end means "to the end"
const POSITION_STEPS = 4096;
const MAGIC = 0x50495453; // 'STIP'
const VERSION = 2;

export const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
export const smooth = (value) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};
export const mix = (from, to, share) => from + (to - from) * share;

/** Deterministic random numbers (mulberry32). */
export function randomSource(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hash2(a, b) {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
/** Smooth 1D value noise in [0, 1]. */
export function noise1(x, seed) {
  const cell = Math.floor(x);
  const t = x - cell;
  const a = hash2(cell, seed);
  const b = hash2(cell + 1, seed);
  return a + (b - a) * t * t * (3 - 2 * t);
}
/** Smooth 2D value noise in [0, 1]. */
export function noise2(x, y, seed) {
  const cx = Math.floor(x);
  const cy = Math.floor(y);
  const tx = x - cx;
  const ty = y - cy;
  const sx = tx * tx * (3 - 2 * tx);
  const sy = ty * ty * (3 - 2 * ty);
  const at = (ix, iy) => hash2(ix * 7919 + seed * 131, iy * 104729 + seed);
  const top = at(cx, cy) + (at(cx + 1, cy) - at(cx, cy)) * sx;
  const bottom = at(cx, cy + 1) + (at(cx + 1, cy + 1) - at(cx, cy + 1)) * sx;
  return top + (bottom - top) * sy;
}

class DotGrid {
  constructor(frameWidth) {
    this.cell = 2;
    this.columns = Math.ceil(frameWidth / this.cell) + 4;
    this.cells = new Map();
  }
  add(x, y) {
    const key = (Math.floor(y / this.cell) + 1) * this.columns + Math.floor(x / this.cell) + 1;
    const list = this.cells.get(key);
    if (list) list.push(x, y);
    else this.cells.set(key, [x, y]);
  }
  isFree(x, y, spacing) {
    const reach = Math.ceil(spacing / this.cell);
    const cx = Math.floor(x / this.cell) + 1;
    const cy = Math.floor(y / this.cell) + 1;
    for (let gy = cy - reach; gy <= cy + reach; gy++) {
      for (let gx = cx - reach; gx <= cx + reach; gx++) {
        const list = this.cells.get(gy * this.columns + gx);
        if (!list) continue;
        for (let index = 0; index < list.length; index += 2) {
          if (Math.hypot(list[index] - x, list[index + 1] - y) < spacing) return false;
        }
      }
    }
    return true;
  }
}

/**
 * Builds a film from a scene:
 * {
 *   name, frameW, frameH, durationMs, dotRadius?, seed, effort?,
 *   channels: [{ name, curve(u), unit, duration? }],
 *   layers:   [{ at?, grid?, sources: [{ draw(random), share }] } | { particles: [point] }],
 *   starts?(point)       per channel: when a dot's own run of that channel starts (0 … 1)
 *   pose(point, values)  → { x, y } in frame px, or null
 *   tone(point, t, film) → 0 … 1
 * }
 */
export function makeFilm(scene) {
  const { frameW, frameH, durationMs, channels } = scene;
  const dotRadius = scene.dotRadius ?? 1.2;
  const random = randomSource(scene.seed ?? 1);
  const sampleCount = scene.sampleCount ?? 97;
  const sampleTimes = Array.from({ length: sampleCount }, (_, index) => index / (sampleCount - 1));
  const startsOf = (point) => (scene.starts ? scene.starts(point) : null);

  const curveTables = channels.map((channel) =>
    Float32Array.from({ length: CURVE_STEPS + 1 }, (_, index) =>
      channel.curve(index / CURVE_STEPS),
    ),
  );
  function tableValue(channel, u) {
    const at = clamp(u) * CURVE_STEPS;
    const index = Math.min(CURVE_STEPS - 1, Math.floor(at));
    const table = curveTables[channel];
    return table[index] + (table[index + 1] - table[index]) * (at - index);
  }
  /** Channel values of a point at time t, as the page computes them. */
  function valuesAt(point, t) {
    const starts = startsOf(point);
    return channels.map((channel, index) =>
      channel.duration
        ? tableValue(index, (t - (starts?.[index] ?? 0)) / channel.duration)
        : tableValue(index, t),
    );
  }
  const film = { valuesAt, channels, frameW, frameH };
  const poseAt = (point, t) => scene.pose(point, valuesAt(point, t));
  const toneAt = (point, t) => scene.tone(point, t, film);

  // Thresholds from light to dark, as for the loaf.
  const levels = [];
  for (let level = 0.012; level < 0.965; level *= 1.105) levels.push(level);
  const spacingForShade = (shade) => {
    const perArea = -Math.log(1 - Math.min(shade, 0.97)) / (Math.PI * dotRadius * dotRadius);
    return Math.sqrt(0.68 / perArea);
  };
  function darkestTone(point) {
    let darkest = 0;
    for (let index = 0; index < sampleTimes.length; index += 4) {
      darkest = Math.max(darkest, toneAt(point, sampleTimes[index]));
    }
    return Math.max(darkest, toneAt(point, 1));
  }

  // ───────── darts ─────────
  const effort = ((scene.effort ?? 1) * (frameW * frameH)) / (900 * 581);
  const grids = new Map();
  const thrown = [];
  for (const layer of scene.layers) {
    if (layer.particles) {
      // Single grains with a path of their own: every one is a dot, no spacing.
      for (const point of layer.particles) thrown.push({ point, level: levels[0] });
      console.log(`  layer ${layer.name}: ${layer.particles.length} grains`);
      continue;
    }
    const at = layer.at ?? 1;
    const gridKey = layer.grid ?? `at-${at}`;
    if (!grids.has(gridKey)) grids.set(gridKey, new DotGrid(frameW));
    const grid = grids.get(gridKey);
    const before = thrown.length;
    for (const level of layer.levels ?? levels) {
      const spacing = spacingForShade(level);
      for (const { draw, share } of layer.sources) {
        const tries = Math.round(share * effort * Math.max(50000, 2400000 / (spacing * spacing)));
        for (let attempt = 0; attempt < tries; attempt++) {
          const point = draw(random);
          if (!point) continue;
          const where = poseAt(point, at);
          if (!where || !grid.isFree(where.x, where.y, spacing)) continue;
          if (darkestTone(point) < level) continue;
          grid.add(where.x, where.y);
          thrown.push({ point, level });
        }
      }
    }
    console.log(`  layer ${layer.name ?? gridKey}: ${thrown.length - before} dots`);
  }

  // ───────── each dot's span and offsets ─────────
  function visibleSpan(point, level) {
    let first = -1;
    let last = -1;
    for (let index = 0; index < sampleTimes.length; index++) {
      if (toneAt(point, sampleTimes[index]) < level) continue;
      if (first < 0) first = index;
      last = index;
    }
    if (first < 0) return null;
    const toStep = (index) => Math.round((index / (sampleTimes.length - 1)) * TIME_STEPS);
    return {
      from: first === 0 ? 0 : toStep(first - 0.5),
      to: last === sampleTimes.length - 1 ? 255 : toStep(last + 0.5),
    };
  }

  const records = [];
  let dropped = 0;
  for (const { point, level } of thrown) {
    const span = visibleSpan(point, level);
    if (!span) continue;
    // Corners: all channels at 0, then one after the other at 1.
    const values = channels.map(() => 0);
    let previous = scene.pose(point, values);
    const offsets = [];
    let lost = !previous;
    for (let index = 0; index < channels.length && !lost; index++) {
      values[index] = 1;
      const next = scene.pose(point, values);
      if (!next) {
        lost = true;
        break;
      }
      const unit = channels[index].unit;
      const qx = Math.round((next.x - previous.x) / unit);
      const qy = Math.round((next.y - previous.y) / unit);
      if (Math.abs(qx) > 127 || Math.abs(qy) > 127) {
        throw new Error(
          `${scene.name}: offset of channel ${channels[index].name} out of range ` +
            `(${(next.x - previous.x).toFixed(1)}, ${(next.y - previous.y).toFixed(1)})`,
        );
      }
      offsets.push([qx, qy]);
      previous = next;
    }
    if (lost) {
      dropped += 1;
      continue;
    }
    const starts = startsOf(point);
    const px = Math.min(POSITION_STEPS - 1, Math.round((previous.x / frameW) * POSITION_STEPS));
    const py = Math.min(POSITION_STEPS - 1, Math.round((previous.y / frameH) * POSITION_STEPS));
    if (px < 0 || py < 0) {
      dropped += 1;
      continue;
    }
    records.push({
      px,
      py,
      x: (px * frameW) / POSITION_STEPS,
      y: (py * frameH) / POSITION_STEPS,
      offsets,
      starts: channels.map((_, index) => Math.round(clamp(starts?.[index] ?? 0) * 255)),
      from: span.from,
      to: span.to,
      moves: offsets.some(([qx, qy]) => qx !== 0 || qy !== 0),
      // Which channels move it: dots of one kind lie together in the file.
      group: offsets.reduce((bits, [qx, qy], index) => bits | (qx || qy ? 1 << index : 0), 0),
      always: span.from === 0 && span.to === 255,
    });
  }
  // Still dots first; within each group the dots drawn all through come first.
  records.sort(
    (first, second) =>
      Number(first.moves) - Number(second.moves) ||
      Number(second.always) - Number(first.always) ||
      first.group - second.group ||
      first.y - second.y,
  );
  const total = records.length;
  const stillCount = records.filter((record) => !record.moves).length;
  const movingCount = total - stillCount;
  const alwaysStill = records.filter((record) => !record.moves && record.always).length;
  const alwaysMoving = records.filter((record) => record.moves && record.always).length;
  const spanned = records.filter((record) => !record.always);

  // ───────── the file ─────────
  // uint32: 'STIP', version, dots, still dots (the first ones), still dots
  // drawn all through, moving dots drawn all through, duration ms, frame w,
  // frame h, channels, curve steps, 0.
  // float32: dot radius, then per channel: unit, duration (0: runs with the
  // film), curve with steps + 1 values.
  // Then, each padded to 4 bytes: positions (3 bytes a dot, x in the low 12
  // bits), from[] and to[] of the dots with a span, and per channel: uint32
  // number of ranges, then (first, count) per range of moving dots the
  // channel moves, then int8 x[], y[] of those dots, plus uint8 start[] when
  // the channel runs per dot. A dot outside the ranges is not moved by it.
  const padded = (bytes) => Math.ceil(bytes / 4) * 4;
  const headerInts = [
    MAGIC,
    VERSION,
    total,
    stillCount,
    alwaysStill,
    alwaysMoving,
    durationMs,
    frameW,
    frameH,
    channels.length,
    CURVE_STEPS,
    0,
  ];
  const headerFloats = [dotRadius];
  channels.forEach((channel, index) => {
    headerFloats.push(channel.unit, channel.duration ?? 0, ...curveTables[index]);
  });
  const moving = records.slice(stillCount);
  /** Ranges of moving dots a channel moves; gaps shorter than 48 dots are stored as zeros. */
  const channelRanges = channels.map((_, index) => {
    const ranges = [];
    moving.forEach((record, at) => {
      const [qx, qy] = record.offsets[index];
      if (!qx && !qy) return;
      const last = ranges[ranges.length - 1];
      if (last && at - (last.first + last.count) < 48) last.count = at - last.first + 1;
      else ranges.push({ first: at, count: 1 });
    });
    return ranges;
  });
  const channelBytes = channels.map((channel, index) => {
    const ranges = channelRanges[index];
    const stored = ranges.reduce((sum, range) => sum + range.count, 0);
    return 4 + ranges.length * 8 + (channel.duration ? 3 : 2) * padded(stored);
  });
  const size =
    headerInts.length * 4 +
    headerFloats.length * 4 +
    padded(total * 3) +
    2 * padded(spanned.length) +
    channelBytes.reduce((sum, bytes) => sum + bytes, 0);
  const file = new ArrayBuffer(size);
  let offset = 0;
  new Uint32Array(file, offset, headerInts.length).set(headerInts);
  offset += headerInts.length * 4;
  new Float32Array(file, offset, headerFloats.length).set(headerFloats);
  offset += headerFloats.length * 4;
  const packed = new Uint8Array(file, offset, total * 3);
  records.forEach((record, index) => {
    const value = record.px | (record.py << 12);
    packed[index * 3] = value & 255;
    packed[index * 3 + 1] = (value >> 8) & 255;
    packed[index * 3 + 2] = value >> 16;
  });
  offset += padded(total * 3);
  for (const key of ['from', 'to']) {
    new Uint8Array(file, offset, spanned.length).set(spanned.map((record) => record[key]));
    offset += padded(spanned.length);
  }
  channels.forEach((channel, index) => {
    const ranges = channelRanges[index];
    const users = ranges.flatMap((range) => moving.slice(range.first, range.first + range.count));
    new Uint32Array(file, offset, 1 + ranges.length * 2).set([
      ranges.length,
      ...ranges.flatMap((range) => [range.first, range.count]),
    ]);
    offset += 4 + ranges.length * 8;
    for (const axis of [0, 1]) {
      new Int8Array(file, offset, users.length).set(
        users.map((record) => record.offsets[index][axis]),
      );
      offset += padded(users.length);
    }
    if (channel.duration) {
      new Uint8Array(file, offset, users.length).set(users.map((record) => record.starts[index]));
      offset += padded(users.length);
    }
  });
  console.log(
    `${scene.name}: ${total} dots (${stillCount} still, ${movingCount} moving), ` +
      `dropped ${dropped}, ${size} bytes`,
  );

  // ───────── drawing, the way the page does it (../stippleFilm.ts) ─────────
  /** Alpha layer of the frame at time t (0 … 1), `scale` layer px per frame px. */
  function drawFrame(t, scale = 1) {
    const width = Math.round(frameW * scale);
    const height = Math.round(frameH * scale);
    const alpha = new Float32Array(width * height);
    const step = t >= 1 ? 255 : Math.floor(t * TIME_STEPS);
    const radius = dotRadius * scale;
    const shared = channels.map((channel, index) => (channel.duration ? 0 : tableValue(index, t)));
    for (const record of records) {
      if (step < record.from || (record.to !== 255 && step >= record.to)) continue;
      let { x, y } = record;
      if (record.moves) {
        for (let index = 0; index < channels.length; index++) {
          const [qx, qy] = record.offsets[index];
          if (!qx && !qy) continue;
          const channel = channels[index];
          const value = channel.duration
            ? tableValue(index, (t - record.starts[index] / 255) / channel.duration)
            : shared[index];
          x -= (1 - value) * qx * channel.unit;
          y -= (1 - value) * qy * channel.unit;
        }
      }
      const cx = x * scale;
      const cy = y * scale;
      const x0 = Math.max(0, Math.floor(cx - radius - 1));
      const x1 = Math.min(width - 1, Math.ceil(cx + radius + 1));
      const y0 = Math.max(0, Math.floor(cy - radius - 1));
      const y1 = Math.min(height - 1, Math.ceil(cy + radius + 1));
      for (let py = y0; py <= y1; py++) {
        for (let px = x0; px <= x1; px++) {
          const coverage = clamp(radius + 0.5 - Math.hypot(px + 0.5 - cx, py + 0.5 - cy));
          const index = py * width + px;
          if (coverage > alpha[index]) alpha[index] = coverage;
        }
      }
    }
    return { alpha, width, height };
  }
  function toRgba({ alpha, width, height }, background) {
    const rgba = Buffer.alloc(width * height * 4);
    for (let index = 0; index < alpha.length; index++) {
      const a = alpha[index];
      if (background) {
        for (let channel = 0; channel < 3; channel++)
          rgba[index * 4 + channel] = Math.round(background[channel] * (1 - a) + INK[channel] * a);
        rgba[index * 4 + 3] = 255;
      } else {
        rgba[index * 4] = INK[0];
        rgba[index * 4 + 1] = INK[1];
        rgba[index * 4 + 2] = INK[2];
        rgba[index * 4 + 3] = Math.round(a * 255);
      }
    }
    return rgba;
  }

  return {
    total,
    size,
    writeDots(path) {
      writeFileSync(path, Buffer.from(file));
    },
    /** The last frame as an image (reduced motion, no script); 32 steps of coverage. */
    async writeStill(path, t = 1) {
      const frame = drawFrame(t);
      frame.alpha.forEach((value, index) => {
        frame.alpha[index] = Math.round(value * 31) / 31;
      });
      await sharp(toRgba(frame), { raw: { width: frameW, height: frameH, channels: 4 } })
        .webp({ lossless: true, effort: 6 })
        .toFile(path);
    },
    /** A strip of frames on the concrete tone, for looking at the motion. */
    async writeStrip(path, times, { scale = 0.6, columns = 5 } = {}) {
      const frames = times.map((t) => drawFrame(t, scale));
      const { width, height } = frames[0];
      const rows = Math.ceil(frames.length / columns);
      await sharp({
        create: {
          width: width * columns,
          height: height * rows,
          channels: 4,
          background: '#bdbab4',
        },
      })
        .composite(
          frames.map((frame, index) => ({
            input: toRgba(frame, [189, 186, 180]),
            raw: { width, height, channels: 4 },
            left: (index % columns) * width,
            top: Math.floor(index / columns) * height,
          })),
        )
        .png()
        .toFile(path);
    },
  };
}

/** Writes dots, still and (with `--strip <folder>`) a frame strip of a scene. */
export async function writeFilm(scene, outDir, stripTimes) {
  console.log(`${scene.name} …`);
  const film = makeFilm(scene);
  film.writeDots(`${outDir}/${scene.name}.bin`);
  await film.writeStill(`${outDir}/${scene.name}.webp`);
  const stripAt = process.argv.indexOf('--strip');
  if (stripAt > 0) {
    const times = stripTimes ?? [0, 0.12, 0.25, 0.37, 0.5, 0.62, 0.75, 0.87, 0.95, 1];
    await film.writeStrip(`${process.argv[stripAt + 1]}/${scene.name}.png`, times, {
      scale: Number(process.env.STRIP_SCALE ?? 0.6),
      columns: Number(process.env.STRIP_COLUMNS ?? 5),
    });
  }
  return film;
}
