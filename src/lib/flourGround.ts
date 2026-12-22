/**
 * Flour dust in the ground of the page (second authenticity round, F-Staub b;
 * Valentin, 2026-12-22: "F-Staub b (ein Teil treibt langsam) nehmen. Auf
 * jeden Fall auf der Mehl-Seite, aber auf Starter- und Rezeptseiten passt es
 * auch gut."). The dust lies on the concrete, behind every sheet, and scrolls
 * with it; a part of it is loose and drifts slowly against the wall
 * (FlourGround.astro, flour-ground.css).
 *
 * Three seamless tiles, drawn with a fixed seed so every build is the same:
 * `still` lies on the wall, `air-a` and `air-b` drift.
 */
import { seededRandom } from './handDrawn';
import { withBase } from './url';

export interface Speck {
  x: number;
  y: number;
  r: number;
  /** 0 to 1. */
  alpha: number;
}

interface DustOptions {
  width: number;
  height: number;
  /** Single specks spread over the whole tile. */
  loose: number;
  /** Places where flour fell: each holds `perCluster` specks, dense in its middle. */
  clusters: number;
  perCluster: number;
  /** Smallest radius and how much the rare large speck adds, in px. */
  radius: [min: number, extra: number];
  /** Weakest loose speck and how much chance adds, 0 to 1. */
  strength: [min: number, extra: number];
  seed: number;
}

const round1 = (value: number) => Math.round(value * 10) / 10;
const wrap = (value: number, size: number) => ((value % size) + size) % size;

/**
 * Flour dust on a tile that repeats without a seam: most specks lie alone and
 * are tiny; a few places hold more, each wiped a little in one direction.
 * What falls over an edge comes back in on the other side.
 */
export function flourDust({
  width,
  height,
  loose,
  clusters,
  perCluster,
  radius: [minRadius, extraRadius],
  strength: [minStrength, extraStrength],
  seed,
}: DustOptions): Speck[] {
  const random = seededRandom(seed);
  /** Two uniform numbers summed: a soft bell without a library. */
  const bell = () => random() + random() - 1;
  const specks: Speck[] = [];
  for (let index = 0; index < loose; index++) {
    specks.push({
      x: round1(random() * width),
      y: round1(random() * height),
      r: round1(minRadius + random() ** 4 * extraRadius),
      alpha: round1(minStrength + random() * extraStrength),
    });
  }
  for (let cluster = 0; cluster < clusters; cluster++) {
    const centreX = random() * width;
    const centreY = random() * height;
    const spread = 14 + random() * 26;
    const wipe = random() * Math.PI;
    for (let index = 0; index < perCluster; index++) {
      const along = bell() * spread * 1.8;
      const across = bell() * spread * 0.6;
      // Dense and fine in the middle of the place, thin at its edge.
      const far = Math.min(1, Math.hypot(along / 1.8, across / 0.6) / spread);
      specks.push({
        x: round1(wrap(centreX + Math.cos(wipe) * along - Math.sin(wipe) * across, width)),
        y: round1(wrap(centreY + Math.sin(wipe) * along + Math.cos(wipe) * across, height)),
        r: round1(minRadius + random() ** 3 * extraRadius),
        alpha: round1(0.85 - far * 0.5),
      });
    }
  }
  return specks;
}

/**
 * The tiles of the ground. Sizes are repeated in flour-ground.css
 * (background-size); the three differ so the layers never repeat together.
 */
export const FLOUR_GROUND_TILES = {
  /** On the wall: thin, a few places with more. */
  still: {
    width: 1300,
    height: 1000,
    loose: 760,
    clusters: 5,
    perCluster: 110,
    radius: [0.3, 0.8],
    strength: [0.3, 0.5],
    seed: 4201,
  },
  /** Loose, drifting: only single specks, a little larger and lighter, so the eye can follow them. */
  'air-a': {
    width: 900,
    height: 700,
    loose: 150,
    clusters: 0,
    perCluster: 0,
    radius: [0.6, 1],
    strength: [0.6, 0.4],
    seed: 4202,
  },
  'air-b': {
    width: 1100,
    height: 800,
    loose: 170,
    clusters: 0,
    perCluster: 0,
    radius: [0.6, 1],
    strength: [0.6, 0.4],
    seed: 4204,
  },
} satisfies Record<string, DustOptions>;

export type FlourGroundTile = keyof typeof FLOUR_GROUND_TILES;

/** One tile as an SVG file: white specks on nothing, grouped by their strength. */
export function flourGroundSvg(tile: FlourGroundTile): string {
  const options = FLOUR_GROUND_TILES[tile];
  const byAlpha = new Map<number, string[]>();
  for (const speck of flourDust(options)) {
    const circles = byAlpha.get(speck.alpha) ?? [];
    circles.push(`<circle cx="${speck.x}" cy="${speck.y}" r="${speck.r}"/>`);
    byAlpha.set(speck.alpha, circles);
  }
  const groups = [...byAlpha.entries()]
    .sort(([a], [b]) => a - b)
    .map(([alpha, circles]) => `<g fill-opacity="${alpha}">${circles.join('')}</g>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${options.width}" height="${options.height}" viewBox="0 0 ${options.width} ${options.height}" fill="#fff">${groups.join('')}</svg>\n`;
}

/** The pages whose ground carries flour: the flour page, the starter page, every recipe. */
export function hasFlourGround(pathname: string): boolean {
  const base = withBase('/').replace(/\/+$/, '');
  const path = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return /^\/(mehl|starter|rezepte\/[^/]+)\/?$/.test(path);
}
