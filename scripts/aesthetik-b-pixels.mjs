// Aesthetics round, builder 27 (area B): tones of a region of a screenshot,
// to check the wall against the contrast limits (mean, darkest 1 %, lightest
// 1 % of the pixels by luminance). Not part of any build.
//
//   node scripts/aesthetik-b-pixels.mjs <png> <left> <top> <width> <height>
import sharp from 'sharp';
const [file, l, t, w, h] = process.argv.slice(2);
const data = await sharp(file)
  .extract({ left: +l, top: +t, width: +w, height: +h })
  .removeAlpha()
  .raw()
  .toBuffer();
const px = [];
for (let i = 0; i < data.length; i += 3) px.push([data[i], data[i + 1], data[i + 2]]);
const lum = (p) => 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2];
px.sort((a, b) => lum(a) - lum(b));
const hex = (p) => '#' + p.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const mean = [0, 1, 2].map((c) => px.reduce((s, p) => s + p[c], 0) / px.length);
const avgAt = (q) => {
  const i = Math.floor(px.length * q);
  return px[i];
};
console.log(
  file.split('/').pop(),
  'mean',
  hex(mean),
  'p1',
  hex(avgAt(0.01)),
  'p99',
  hex(avgAt(0.99)),
);
