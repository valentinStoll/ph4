// Cuts the cast iron of the site (public/assets/textures/ink-iron.webp, G-1
// to G-6) for the PDF sheet (src/components/pdf/DrawingSheet.astro): two
// small grey JPEGs, because Chromium's PDF writer embeds a JPEG as it is and
// every other format as raw pixels.
//
//   sheet-iron-title.jpg  the iron inside the letters of the title, under the
//                         dark wash of the page titles (G-6), baked in
//   sheet-iron-head.jpg   the head of the parts list: iron with the flour
//                         dust on it (G-4, T-10), baked in
//
// The title shows the tile as the page titles do (640px wide, 192 dpi on
// paper); the head is 31px high and shows a finer cut (a third of the pixel
// size, 288 dpi), the dust at half the size it has on the site.
// Run by hand after changing a source tile: node scripts/make-sheet-iron.mjs
import sharp from 'sharp';

const dir = new URL('../public/assets/textures/', import.meta.url).pathname;
const INK = 10;
/** The wash of the site's iron letters (--iron-letter-wash, surfaces.css). */
const LETTER_WASH = 0.4;

const TITLE = { left: 0, top: 590, width: 1280, height: 168 };
const HEAD = { left: 96, top: 380, width: 720, height: 108 };
/** The same field of the dust tile, enlarged to the pixels of the head. */
const HEAD_DUST = { left: 0, top: 0, width: 480, height: 72 };

const grey = (file, region, size = region) =>
  sharp(`${dir}${file}`)
    .extract(region)
    .resize(size.width, size.height, { kernel: 'cubic' })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

const write = (pixels, { width, height }, file) =>
  sharp(pixels, { raw: { width, height, channels: 1 } })
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(`${dir}${file}`);

const title = await grey('ink-iron.webp', TITLE);
await write(
  title.data.map((value) => Math.round(value * (1 - LETTER_WASH) + INK * LETTER_WASH)),
  TITLE,
  'sheet-iron-title.jpg',
);

const head = await grey('ink-iron.webp', HEAD);
const dust = await grey('ink-flour-dust.webp', HEAD_DUST, HEAD);
// Screen: the dust lightens the iron under it, as on the site.
await write(
  head.data.map((value, index) =>
    Math.round(255 - ((255 - value) * (255 - dust.data[index])) / 255),
  ),
  HEAD,
  'sheet-iron-head.jpg',
);
