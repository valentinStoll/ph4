// Makes the stills of test page /aesthetik/nacht/gesamtbild/ (assets/*.webp)
// from the pictures the other night agents took of their own drafts. Nothing
// is drawn here: a still is their draft, scaled down.
//
// Run from the repo root; the folder with the night shots is `.shots/nacht`
// (git-ignored):
//   node src/aesthetik/nacht/gesamtbild/make-stills.mjs .shots/nacht
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import sharp from 'sharp';

const [shotsDir] = process.argv.slice(2);
if (!shotsDir) throw new Error('usage: make-stills.mjs <folder with the night shots>');
const outDir = fileURLToPath(new URL('./assets/', import.meta.url));

/** Source picture, name of the still, width of the still in px. */
const STILLS = [
  ['erster-eindruck/r4/N4-01-1280.png', 'n4-01-laptop', 960],
  ['erster-eindruck/r4/N4-01-390.png', 'n4-01-phone', 390],
  ['erster-eindruck/r4/N4-02-1280.png', 'n4-02-laptop', 960],
  ['erster-eindruck/r4/N4-02-390.png', 'n4-02-phone', 390],
  ['erster-eindruck/r4/N4-04-1280.png', 'n4-04-laptop', 960],
  ['erster-eindruck/r4/N4-04-390.png', 'n4-04-phone', 390],
  ['pdf/zeichnungsblatt-br-01.png', 'n6-a-sheet', 640],
];

for (const [source, name, width] of STILLS) {
  const target = join(outDir, `${name}.webp`);
  const info = await sharp(join(shotsDir, source))
    .resize({ width })
    .webp({ quality: 74 })
    .toFile(target);
  console.log(`${name}.webp ${info.width} × ${info.height}, ${Math.round(info.size / 1024)} kB`);
}
