// Makes the texture tiles of the night round page /aesthetik/nacht/texturen/
// from the colour maps of ambientCG and Poly Haven (all CC0 1.0; source,
// author and licence per file: ./QUELLEN.md).
//
//   node src/aesthetik/nacht/texturen/make-textures.mjs <download folder>
//
// The download folder holds `acg/<Asset>_2K-JPG_Color.jpg` (ambientCG) and
// `ph/<asset>.jpg` (Poly Haven, 2k diffuse map). The downloads are not in the
// repo; the tiles in ./assets/ and the measured sizes in ./tiles.json are.
//
// Every map is seamless at its full size, so a tile is always the whole map,
// scaled down, never a crop. Each tile is grey with a set mean and spread:
// the colour comes from the site's tokens, laid over with `multiply` (light
// tiles), or the tile is laid over ink with `screen` (dust).
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = fileURLToPath(new URL('./assets/', import.meta.url));
const SIZES_FILE = fileURLToPath(new URL('./tiles.json', import.meta.url));

/**
 * name: file name here. from: path inside the download folder. size: tile edge
 * in px. mean and spread: target grey level and standard deviation (0–255).
 * dust: keep only the fine grain as light specks on black (for `screen`).
 * quality, webpQuality: 48 and 72 unless given; the faint sheet tiles need more,
 * or the encoder smooths their grain away.
 */
const TILES = [
  // Walls: same mean as today's concrete tile (179), so --concrete-tint still sets the tone.
  {
    name: 'wall-aggregate',
    from: 'acg/Concrete037_2K-JPG_Color.jpg',
    size: 1024,
    mean: 179,
    spread: 7.5,
  },
  {
    name: 'wall-panels',
    from: 'ph/concrete_wall_008.jpg',
    size: 2048,
    mean: 179,
    spread: 7,
    quality: 40,
    webpQuality: 50,
  },
  {
    name: 'wall-boards',
    from: 'acg/Concrete048_2K-JPG_Color.jpg',
    size: 1280,
    mean: 179,
    spread: 8,
  },
  {
    name: 'wall-plaster',
    from: 'acg/Plaster005_2K-JPG_Color.jpg',
    size: 1280,
    mean: 179,
    spread: 7,
  },
  // Sheets: near white, so --sheet stays the colour of the paper.
  {
    name: 'sheet-creased',
    from: 'acg/Paper003_2K-JPG_Color.jpg',
    size: 1024,
    mean: 249,
    spread: 3.5,
    quality: 80,
    webpQuality: 90,
  },
  {
    name: 'sheet-kraft',
    from: 'acg/Paper006_2K-JPG_Color.jpg',
    size: 768,
    mean: 249,
    spread: 4,
    quality: 80,
    webpQuality: 90,
  },
  {
    name: 'sheet-flour',
    from: 'ph/flour.jpg',
    size: 1024,
    mean: 249,
    spread: 4,
    quality: 80,
    webpQuality: 90,
  },
  {
    name: 'sheet-linen',
    from: 'ph/rough_linen.jpg',
    size: 768,
    mean: 247,
    spread: 5,
    quality: 80,
    webpQuality: 90,
  },
  // Black surfaces.
  { name: 'ink-steel', from: 'acg/Metal009_2K-JPG_Color.jpg', size: 1024, mean: 22, spread: 7 },
  { name: 'ink-flour-dust', from: 'ph/macro_flour.jpg', size: 1024, dust: true },
];

const [sourceDir] = process.argv.slice(2);
if (!sourceDir) throw new Error('Give the folder with the downloaded colour maps.');

/** The map as grey pixels at the size of the tile. */
async function greyPixels(source, size) {
  return sharp(source).resize(size, size, { fit: 'fill' }).greyscale().raw().toBuffer();
}

/** Grey tile with the given mean and spread. */
async function greyTile(source, tile) {
  // Measured on the scaled grey pixels: sharp's stats() would read the colour original.
  const pixels = await greyPixels(source, tile.size);
  let sum = 0;
  let sumOfSquares = 0;
  for (const value of pixels) {
    sum += value;
    sumOfSquares += value * value;
  }
  const mean = sum / pixels.length;
  const deviation = Math.sqrt(sumOfSquares / pixels.length - mean * mean);
  const gain = tile.spread / deviation;
  const levelled = Buffer.alloc(pixels.length);
  for (let i = 0; i < pixels.length; i++) {
    levelled[i] = Math.max(0, Math.min(255, Math.round(tile.mean + (pixels[i] - mean) * gain)));
  }
  return sharp(levelled, { raw: { width: tile.size, height: tile.size, channels: 1 } });
}

/**
 * Flour as dust: the map minus its own blur leaves the grain; only the
 * brightest grains stay, as specks on black.
 */
async function dustTile(source, tile) {
  const grey = sharp(source).resize(tile.size, tile.size, { fit: 'fill' }).greyscale();
  const sharpMap = await grey.clone().raw().toBuffer();
  const softMap = await grey.clone().blur(4).raw().toBuffer();
  const specks = Buffer.alloc(sharpMap.length);
  let sum = 0;
  let sumOfSquares = 0;
  const difference = new Float32Array(sharpMap.length);
  for (let i = 0; i < sharpMap.length; i++) {
    difference[i] = sharpMap[i] - softMap[i];
    sum += difference[i];
    sumOfSquares += difference[i] * difference[i];
  }
  const deviation = Math.sqrt(sumOfSquares / difference.length - (sum / difference.length) ** 2);
  for (let i = 0; i < difference.length; i++) {
    // From 1.5 deviations up a grain shows; at 3.7 it is at its brightest.
    const level = (difference[i] / deviation - 1.5) / 2.2;
    specks[i] = Math.max(0, Math.min(1, level)) * 230;
  }
  return sharp(specks, { raw: { width: tile.size, height: tile.size, channels: 1 } });
}

const sizes = {};
for (const tile of TILES) {
  const source = join(sourceDir, tile.from);
  const image = tile.dust ? await dustTile(source, tile) : await greyTile(source, tile);
  const avif = await image
    .clone()
    .avif({ quality: tile.quality ?? 48, effort: 7 })
    .toFile(join(OUT, `${tile.name}.avif`));
  const webp = await image
    .clone()
    .webp({ quality: tile.webpQuality ?? 72, effort: 6 })
    .toFile(join(OUT, `${tile.name}.webp`));
  sizes[tile.name] = { edge: tile.size, avif: avif.size, webp: webp.size };
  console.log(
    `${tile.name} ${tile.size}px avif ${(avif.size / 1024).toFixed(0)} kB, webp ${(webp.size / 1024).toFixed(0)} kB`,
  );
}
writeFileSync(SIZES_FILE, `${JSON.stringify(sizes, null, 2)}\n`);
