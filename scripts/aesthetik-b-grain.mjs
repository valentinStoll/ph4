// Aesthetics round, builder 27 (proposal 22-1, `?stil=2201a|b`): draws the two
// grain tiles that lie over the concrete, with a fixed random seed, so a run
// gives the same files again. Not part of any build; run by hand:
//
//   node scripts/aesthetik-b-grain.mjs
//
// A tile is transparent with small flecks of aggregate: most are lighter than
// the wall (they cost dark type no contrast), few are dark pores. The share of
// dark pores stays well under one per cent of the pixels, because the contrast
// of small type on the wall is counted against the darkest per cent
// (docs/aesthetik/24-farbe-typo.md). Tiles wrap at their edges.
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = join(
  fileURLToPath(new URL('..', import.meta.url)),
  'src',
  'aesthetik',
  '2201-concrete-grain',
);

/** Small seeded generator (mulberry32). */
function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * @param {object} tile
 * @param {string} tile.name file name without extension
 * @param {number} tile.size edge in px
 * @param {number} tile.seed
 * @param {number} tile.light number of light flecks
 * @param {number} tile.dark number of dark pores
 * @param {[number, number]} tile.radius smallest and largest radius in px
 * @param {[number, number]} tile.lightAlpha
 * @param {[number, number]} tile.darkAlpha
 */
async function drawTile({ name, size, seed, light, dark, radius, lightAlpha, darkAlpha }) {
  const random = seeded(seed);
  // Per pixel: the alpha of white and of black laid on it.
  const white = new Float32Array(size * size);
  const black = new Float32Array(size * size);
  const between = ([low, high]) => low + random() * (high - low);
  const fleck = (layer, alphaRange) => {
    const centreX = random() * size;
    const centreY = random() * size;
    const radiusX = between(radius);
    // Flat grains: wider than tall, slightly turned.
    const radiusY = radiusX * (0.55 + random() * 0.45);
    const turn = random() * Math.PI;
    const alpha = between(alphaRange);
    const reach = Math.ceil(Math.max(radiusX, radiusY)) + 1;
    for (let dy = -reach; dy <= reach; dy++) {
      for (let dx = -reach; dx <= reach; dx++) {
        const x = Math.floor(centreX) + dx;
        const y = Math.floor(centreY) + dy;
        const offsetX = x + 0.5 - centreX;
        const offsetY = y + 0.5 - centreY;
        const alongX = offsetX * Math.cos(turn) + offsetY * Math.sin(turn);
        const alongY = -offsetX * Math.sin(turn) + offsetY * Math.cos(turn);
        const distance = Math.hypot(alongX / radiusX, alongY / radiusY);
        // One pixel of soft edge.
        const edge = Math.min(1, Math.max(0, (1 - distance) * Math.min(radiusX, radiusY) + 0.5));
        if (edge <= 0) continue;
        const index = ((y + size) % size) * size + ((x + size) % size);
        layer[index] = Math.max(layer[index], alpha * edge);
      }
    }
  };
  for (let count = 0; count < light; count++) fleck(white, lightAlpha);
  for (let count = 0; count < dark; count++) fleck(black, darkAlpha);
  const pixels = Buffer.alloc(size * size * 4);
  let darkPixels = 0;
  for (let index = 0; index < size * size; index++) {
    const isDark = black[index] > 0;
    if (isDark) darkPixels++;
    const value = isDark ? 17 : 255;
    const alpha = isDark ? black[index] : white[index];
    pixels[index * 4] = value;
    pixels[index * 4 + 1] = value;
    pixels[index * 4 + 2] = value;
    pixels[index * 4 + 3] = Math.round(alpha * 255);
  }
  const image = sharp(pixels, { raw: { width: size, height: size, channels: 4 } });
  const avif = await image
    .clone()
    .avif({ quality: 60, effort: 6 })
    .toFile(join(OUT, `${name}.avif`));
  const png = await image
    .clone()
    .png({ compressionLevel: 9, palette: true, colours: 64 })
    .toFile(join(OUT, `${name}.png`));
  const share = ((darkPixels / (size * size)) * 100).toFixed(2);
  console.log(`${name}: ${size}px, avif ${avif.size} B, png ${png.size} B, dark pixels ${share} %`);
}

mkdirSync(OUT, { recursive: true });
// Fine grain (2201a and b): sand, 256px.
await drawTile({
  name: 'grain-fine',
  size: 256,
  seed: 2201,
  light: 1500,
  dark: 60,
  radius: [0.45, 1.25],
  lightAlpha: [0.1, 0.34],
  darkAlpha: [0.1, 0.26],
});
// Coarse grain (2201b only): single stones, 384px, so both never repeat together.
await drawTile({
  name: 'grain-coarse',
  size: 384,
  seed: 22011,
  light: 260,
  dark: 16,
  radius: [1.6, 3.6],
  lightAlpha: [0.08, 0.2],
  darkAlpha: [0.08, 0.16],
});
