// One-off: writes the smaller texture variants next to their originals in
// public/assets/ (the originals stay as fallback and for the PDF/OG pages).
// concrete-*.avif: lossy AVIF of the 2048px concrete tiles (grain survives at
// display size); stipple-sprite.webp: lossless WebP of the loaf sprite.
// Run by hand after changing a source texture: node scripts/optimize-textures.mjs
import sharp from 'sharp';

const dir = new URL('../public/assets/', import.meta.url).pathname;
for (const name of ['concrete-a', 'concrete-b']) {
  await sharp(`${dir}${name}.jpg`).avif({ quality: 50, effort: 4 }).toFile(`${dir}${name}.avif`);
}
await sharp(`${dir}stipple-sprite.png`)
  .webp({ lossless: true, effort: 6 })
  .toFile(`${dir}stipple-sprite.webp`);
