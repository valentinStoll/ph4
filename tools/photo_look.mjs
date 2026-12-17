// Node port of tools/photo_look.py ("Film & Teal" look at 60 % strength) for
// machines without Python/PIL. photo_look.py imports grade.py / grade2.py,
// which are not in the repo, so their helpers are reconstructed from their
// names and arguments:
//   natural   gentle auto levels (0.2/99.8 percentile, half strength) +
//             a quarter gray-world balance (more pushes beige scenes to mint)
//   warm      R × 1.06, B × 0.88
//   saturate  blend towards luminance, 0.86
//   tone      shadows + [-0.02, 0.006, 0.02] (teal), highlights + [0.015, 0, -0.015]
//   fade      × 0.86 + 0.1 (lifted blacks)
//   grain     luminance noise σ 0.02
//   result    natural × 0.4 + graded × 0.6
// Usage: node tools/photo_look.mjs <in> <out> <left> <top> <width> <height> <outWidth>
import sharp from 'sharp';

const STRENGTH = 0.6;

export async function applyLook(input, output, crop, outWidth) {
  const outHeight = Math.round((outWidth * crop.height) / crop.width);
  const { data, info } = await sharp(input)
    .rotate()
    .extract(crop)
    .resize(outWidth, outHeight, { kernel: 'lanczos3' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const pixels = info.width * info.height;
  const channel = (c) => {
    const values = new Float32Array(pixels);
    for (let i = 0; i < pixels; i++) values[i] = data[i * 3 + c] / 255;
    return values;
  };
  const rgb = [channel(0), channel(1), channel(2)];

  // natural: per-channel levels on the shared luminance range, half gray world.
  const lum = new Float32Array(pixels);
  for (let i = 0; i < pixels; i++)
    lum[i] = 0.2126 * rgb[0][i] + 0.7152 * rgb[1][i] + 0.0722 * rgb[2][i];
  const sorted = Float32Array.from(lum).sort();
  const lo = 0.5 * sorted[Math.floor(pixels * 0.002)];
  const hi = 0.5 + 0.5 * sorted[Math.floor(pixels * 0.998)];
  const means = rgb.map((ch) => ch.reduce((sum, v) => sum + v, 0) / pixels);
  const gray = (means[0] + means[1] + means[2]) / 3;
  const balance = means.map((m) => 1 + 0.25 * (gray / m - 1));

  const out = Buffer.alloc(pixels * 3);
  let seed = 1234567;
  const random = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff;
    return seed / 0x7fffffff;
  };
  const gauss = () => Math.sqrt(-2 * Math.log(random() + 1e-9)) * Math.cos(2 * Math.PI * random());
  for (let i = 0; i < pixels; i++) {
    const nat = [0, 1, 2].map((c) =>
      Math.min(1, Math.max(0, (rgb[c][i] * balance[c] - lo) / (hi - lo))),
    );
    let g = [nat[0] * 1.06, nat[1], nat[2] * 0.88];
    const l = 0.2126 * g[0] + 0.7152 * g[1] + 0.0722 * g[2];
    g = g.map((v) => l + (v - l) * 0.86);
    const shadow = [-0.02, 0.006, 0.02];
    const highlight = [0.015, 0, -0.015];
    g = g.map((v, c) => v + shadow[c] * (1 - l) + highlight[c] * l);
    g = g.map((v) => 0.1 + v * 0.86);
    const noise = gauss() * 0.02;
    for (let c = 0; c < 3; c++) {
      const value = nat[c] * (1 - STRENGTH) + (g[c] + noise) * STRENGTH;
      out[i * 3 + c] = Math.round(Math.min(1, Math.max(0, value)) * 255);
    }
  }
  await sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(output);
  return { width: info.width, height: info.height };
}

if (process.argv[1] && process.argv[1].endsWith('photo_look.mjs') && process.argv.length >= 9) {
  const [input, output, left, top, width, height, outWidth] = process.argv.slice(2);
  const crop = { left: +left, top: +top, width: +width, height: +height };
  console.log(await applyLook(input, output, crop, +outWidth));
}
