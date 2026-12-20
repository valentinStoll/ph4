/**
 * Where the bread stands in a photo, for the check page /test/objektkarte and
 * tests/objektkarte.spec.ts only (Valentin, 2026-12-20: the hang tag "darf ins
 * bzw. über das Foto ragen, aber nur so, dass sie den Laib im Foto nicht
 * verdeckt"). Bread pixels as in tests/round10.spec.ts: clearly brown
 * (saturation > 0.28 and red > blue + 25). A row or column belongs to the
 * bread when at least 2% of its pixels do, so single stray pixels (JPEG noise)
 * do not stretch the box. The photo is only read, never changed.
 */
import { join } from 'node:path';
import sharp from 'sharp';

/** Edges of the bread as fractions of the photo's width and height. */
export interface LoafBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const NOISE_SHARE = 0.02;
const cache = new Map<string, Promise<LoafBox>>();

async function measureLoafBox(file: string): Promise<LoafBox> {
  const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
  const columns = new Uint32Array(info.width);
  const rows = new Uint32Array(info.height);
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const at = (y * info.width + x) * info.channels;
      const [red, green, blue] = [data[at], data[at + 1], data[at + 2]];
      const max = Math.max(red, green, blue);
      const saturation = max ? (max - Math.min(red, green, blue)) / max : 0;
      if (saturation > 0.28 && red > blue + 25) {
        columns[x]++;
        rows[y]++;
      }
    }
  }
  /** First and last line with enough bread pixels, as fractions of `counts.length`. */
  const span = (counts: Uint32Array, lineLength: number): [number, number] => {
    const enough = NOISE_SHARE * lineLength;
    let first = 0;
    let last = counts.length - 1;
    while (first < last && counts[first] < enough) first++;
    while (last > first && counts[last] < enough) last--;
    return [first / counts.length, (last + 1) / counts.length];
  };
  const [left, right] = span(columns, info.height);
  const [top, bottom] = span(rows, info.width);
  return { left, top, right, bottom };
}

/** Bread box of a frontmatter photo ("/photos/oval.jpg"), read from src/assets/photos. */
export function loafBox(photoPath: string): Promise<LoafBox> {
  const file = join(process.cwd(), 'src/assets/photos', photoPath.replace(/^\/photos\//, ''));
  let box = cache.get(file);
  if (!box) {
    box = measureLoafBox(file);
    cache.set(file, box);
  }
  return box;
}

/** "left top right bottom" with four decimals, for a data attribute. */
export function formatLoafBox(box: LoafBox): string {
  return [box.left, box.top, box.right, box.bottom].map((edge) => edge.toFixed(4)).join(' ');
}
