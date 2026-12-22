// Makes assets/loaf-mask.webp: the silhouette of the baked loaf
// (public/assets/loaf-baked.webp), closed over the gaps between its dots.
// Run from the repo root (or a build copy):
//   node src/aesthetik/nacht/erster-eindruck/make-loaf-mask.mjs
import sharp from 'sharp';

const source = 'public/assets/loaf-baked.webp';
const target = 'src/aesthetik/nacht/erster-eindruck/assets/loaf-mask.webp';

const { data: alpha, info } = await sharp(source)
  .ensureAlpha()
  .extractChannel('alpha')
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width, height } = info;
const grey = { raw: { width, height, channels: 1 } };
/** One grey channel out of sharp, whatever number of channels it answers with. */
const oneChannel = (pipeline) => pipeline.toColourspace('b-w').extractChannel(0).raw().toBuffer();

// The loaf has no dents, so its shape is what lies between the first and the
// last dot of every row and of every column at once. Where the light side
// has only a few dots a single row or column falls short, so each takes the
// widest reach of its neighbours (WINDOW rows or columns to either side).
const WINDOW = 4;
const isDot = (x, y) => alpha[y * width + x] > 40;

/** First and last dot per line; `along` is the length of a line, `lines` their number. */
function reach(lines, along, dotAt) {
  const first = new Array(lines).fill(Infinity);
  const last = new Array(lines).fill(-1);
  for (let line = 0; line < lines; line += 1) {
    for (let step = 0; step < along; step += 1) {
      if (!dotAt(line, step)) continue;
      if (first[line] === Infinity) first[line] = step;
      last[line] = step;
    }
  }
  const widest = (line) => {
    let from = Infinity;
    let to = -1;
    for (
      let near = Math.max(0, line - WINDOW);
      near <= Math.min(lines - 1, line + WINDOW);
      near += 1
    ) {
      from = Math.min(from, first[near]);
      to = Math.max(to, last[near]);
    }
    return [from, to];
  };
  // Only lines that have dots themselves: the shape must not grow past its ends.
  return first.map((value, line) => (value === Infinity ? [Infinity, -1] : widest(line)));
}

const rows = reach(height, width, (y, x) => isDot(x, y));
const columns = reach(width, height, (x, y) => isDot(x, y));
const shape = Buffer.alloc(width * height);
for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const inRow = x >= rows[y][0] && x <= rows[y][1];
    const inColumn = y >= columns[x][0] && y <= columns[x][1];
    if (inRow && inColumn) shape[y * width + x] = 255;
  }
}
// Soften the edge by a pixel.
const closed = await oneChannel(sharp(shape, grey).blur(1.2));

const rgba = Buffer.alloc(width * height * 4);
for (let index = 0; index < closed.length; index += 1) rgba[index * 4 + 3] = closed[index];
await sharp(rgba, { raw: { width, height, channels: 4 } })
  .webp({ quality: 60, alphaQuality: 80 })
  .toFile(target);
console.log(
  target,
  `${Math.round((100 * closed.filter((value) => value > 127).length) / closed.length)} % of the frame`,
);
