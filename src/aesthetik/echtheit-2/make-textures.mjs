// Makes the texture tiles of the second authenticity round from the colour
// maps of ambientCG (https://ambientcg.com, all CC0 1.0; sources and licence
// per file: docs/aesthetik/echtheit-2.md). Each map becomes a grey, seamless
// tile with a set mean and spread, so the page can lay it over its own
// colours with `multiply` (light tiles) or use it as it is (iron).
//
//   node src/aesthetik/echtheit-2/make-textures.mjs <folder with the *_Color.jpg files>
//
// The downloads are not in the repo; the tiles in ./assets/ are.
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const OUT = fileURLToPath(new URL('./assets/', import.meta.url));

/** asset id on ambientCG, its download size, file name here, edge in px, target mean and spread (0–255). */
const TILES = [
  { asset: 'Paper001', from: '1K', name: 'paper-rough', size: 512, mean: 244, spread: 8 },
  { asset: 'Concrete034', from: '2K', name: 'concrete-fair', size: 1600, mean: 200, spread: 13 },
  { asset: 'Concrete027', from: '2K', name: 'concrete-boards', size: 1600, mean: 196, spread: 15 },
  { asset: 'Fabric036', from: '1K', name: 'linen', size: 640, mean: 214, spread: 12 },
  { asset: 'Metal046B', from: '2K', name: 'iron', size: 1280, mean: 30, spread: 9 },
];

const [sourceDir] = process.argv.slice(2);
if (!sourceDir) throw new Error('Give the folder with the downloaded *_Color.jpg files.');

for (const tile of TILES) {
  const source = join(sourceDir, `${tile.asset}_${tile.from}-JPG_Color.jpg`);
  const grey = sharp(source).resize(tile.size, tile.size).greyscale();
  const { channels } = await grey.clone().stats();
  const gain = tile.spread / channels[0].stdev;
  const offset = tile.mean - channels[0].mean * gain;
  const file = join(OUT, `${tile.name}.avif`);
  const info = await grey.linear(gain, offset).avif({ quality: 50, effort: 6 }).toFile(file);
  console.log(`${tile.name}.avif ${tile.size}px ${(info.size / 1024).toFixed(0)} kB`);
}
