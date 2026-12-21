/**
 * Traces with a reason (docs/aesthetik/31-echtheit.md, proposals 7 and 8),
 * for the authenticity test page. Each one sits at one place and is never a
 * tile: flour where floury fingers hold the list, a ring where the jar
 * stood, a fold where the sheet is folded, a stamp that came down harder on
 * one side.
 */
import { seededRandom, smoothPath, type Point } from './geometry';

const round = (value: number) => Math.round(value * 100) / 100;

export interface FlourSpeck {
  x: number;
  y: number;
  r: number;
}

/** Flour from a thumb: specks heaped round one point, thinning outwards, in a box of `width` × `height`. */
export function flourSmudge(width: number, height: number, seed = 3107): FlourSpeck[] {
  const random = seededRandom(seed);
  const gauss = () => (random() + random() + random() + random() - 2) / 2;
  const specks: FlourSpeck[] = [];
  // Two touches: the thumb, and a lighter second one beside it.
  const touches = [
    { x: width * 0.6, y: height * 0.4, spreadX: width * 0.17, spreadY: height * 0.2, count: 210 },
    { x: width * 0.22, y: height * 0.5, spreadX: width * 0.1, spreadY: height * 0.16, count: 60 },
  ];
  for (const touch of touches) {
    for (let index = 0; index < touch.count; index++) {
      const x = touch.x + gauss() * touch.spreadX * 2;
      const y = touch.y + gauss() * touch.spreadY * 2;
      if (x < 1 || y < 1 || x > width - 1 || y > height - 1) continue;
      specks.push({ x: round(x), y: round(y), r: round(0.35 + random() ** 3 * 1.25) });
    }
  }
  return specks;
}

/** The ring a wet jar leaves: no closed circle, thicker where the water stood longer. */
export function jarRing(radius: number, seed = 3111) {
  const random = seededRandom(seed);
  const points: Point[] = [];
  const phase = random() * 6.283;
  for (let step = 0; step <= 100; step++) {
    const angle = 0.5 + (step / 100) * 5.5;
    const reach = radius + 0.5 * Math.sin(angle * 3 + phase) + (random() - 0.5) * 0.3;
    points.push([reach * Math.cos(angle), reach * Math.sin(angle)]);
  }
  const inner: Point[] = [];
  for (let step = 0; step <= 40; step++) {
    const angle = 1.3 + (step / 40) * 2.1;
    const reach = radius - 1.4 + 0.4 * Math.sin(angle * 5 + phase);
    inner.push([reach * Math.cos(angle), reach * Math.sin(angle)]);
  }
  return { ring: smoothPath(points), pool: smoothPath(inner) };
}

/** A fold across a sheet `width` wide: almost straight, never ruled. */
export function foldLine(width: number, seed = 3113): string {
  const random = seededRandom(seed);
  const points: Point[] = [];
  for (let x = 0; x <= width; x += width / 16) {
    points.push([x, 2 + (random() - 0.5) * 0.9 + 0.5 * Math.sin(x / 90)]);
  }
  return smoothPath(points);
}

/**
 * The wear of a stamp as an SVG image (data URL) to lay over the letters:
 * paper shows through in short strokes that run with the pull of the hand.
 * The stamp came down on its left; to the right and at the foot it lifted,
 * so there the strokes crowd. One image for the whole word, no tile.
 */
export function stampWear(seed = 3119): string {
  const random = seededRandom(seed);
  const width = 600;
  const height = 300;
  let marks = '';
  for (let attempt = 0; attempt < 5200; attempt++) {
    const x = random() * width;
    const y = random() * height;
    const right = (x / width) ** 2.4;
    const foot = (y / height) ** 3;
    const chance = 0.008 + 0.3 * right + 0.1 * foot * (0.3 + right);
    if (random() > chance) continue;
    const length = 2 + random() ** 2 * 9 * (0.4 + right);
    const turn = -7 + (random() - 0.5) * 7;
    const thick = 0.6 + random() * 1.1 * (0.5 + right);
    marks += `<rect x="${round(x)}" y="${round(y)}" width="${round(length)}" height="${round(thick)}" transform="rotate(${round(turn)} ${round(x)} ${round(y)})"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="none" fill="#f0eee9">${marks}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
