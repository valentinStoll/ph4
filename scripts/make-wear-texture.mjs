// Generates the worn-print textures (white specks on transparent) used on the
// home wordmark and on the /test/texture/ variants. Deterministic (fixed seed).
// Run: node scripts/make-wear-texture.mjs
import sharp from 'sharp';

function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}

/** size px tile; specks per 100×100 px; radius range; alpha range (0–1). */
async function makeTexture(file, { size, density, radius, alpha, scratches, seed }) {
  const rand = random(seed);
  const pixels = Buffer.alloc(size * size * 4);
  const stamp = (cx, cy, r, a) => {
    for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++)
      for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
        // Irregular edge: drop some pixels at the rim.
        const d = Math.hypot(x - cx, y - cy) / r;
        if (d > 1 || (d > 0.6 && rand() < 0.5)) continue;
        const px = ((y + size) % size) * size + ((x + size) % size); // seamless tile
        const i = px * 4;
        pixels[i] = pixels[i + 1] = pixels[i + 2] = 255;
        pixels[i + 3] = Math.max(pixels[i + 3], Math.round(a * 255));
      }
  };
  const count = Math.round((density * size * size) / 10000);
  for (let n = 0; n < count; n++) {
    const r = radius[0] + rand() ** 3 * (radius[1] - radius[0]);
    stamp(rand() * size, rand() * size, r, alpha[0] + rand() * (alpha[1] - alpha[0]));
  }
  // A few short worn scratches.
  for (let n = 0; n < scratches; n++) {
    let x = rand() * size;
    let y = rand() * size;
    const angle = rand() * Math.PI;
    const length = 20 + rand() * 60;
    const a = alpha[0] + rand() * (alpha[1] - alpha[0]);
    for (let t = 0; t < length; t += 0.7) {
      if (rand() < 0.75) stamp(x, y, 0.7, a);
      x += Math.cos(angle) * 0.7;
      y += Math.sin(angle) * 0.7;
    }
  }
  await sharp(pixels, { raw: { width: size, height: size, channels: 4 } })
    .png({ compressionLevel: 9, palette: true })
    .toFile(file);
}

await makeTexture('public/assets/wear-fine.png', {
  size: 512,
  density: 12,
  radius: [0.6, 2.2],
  alpha: [0.14, 0.4],
  scratches: 4,
  seed: 4,
});
await makeTexture('public/assets/wear-coarse.png', {
  size: 512,
  density: 26,
  radius: [0.8, 4.5],
  alpha: [0.5, 0.95],
  scratches: 24,
  seed: 9,
});
console.log('wrote public/assets/wear-fine.png, wear-coarse.png');
