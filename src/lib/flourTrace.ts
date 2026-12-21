/**
 * Flour where floury fingers hold the parts list (authenticity E7a,
 * docs/aesthetik/31-echtheit.md proposal 7, Valentin 2026-12-22: "E7a: ja").
 * One trace at one place with a reason, never a tile: specks heaped round a
 * thumb and a lighter second touch beside it, thinning outwards. Fixed seed,
 * built once at build time.
 *
 * The specks come as a few paths of zero-length strokes with a round cap, one
 * path per speck size, so the trace stays a few kilobytes.
 */
import { seededRandom } from './handDrawn';

export const FLOUR_TRACE_BOX = { width: 84, height: 34 } as const;

/** Sizes of the specks (stroke width = diameter), from the finest. */
const SPECK_SIZES = [0.8, 1.2, 1.8, 2.8];

export interface FlourTraceLayer {
  size: number;
  d: string;
}

export function flourTrace(seed = 3107): FlourTraceLayer[] {
  const { width, height } = FLOUR_TRACE_BOX;
  const random = seededRandom(seed);
  const gauss = () => (random() + random() + random() + random() - 2) / 2;
  const layers = SPECK_SIZES.map((size) => ({ size, d: '' }));
  // Two touches: the thumb, and a lighter second one beside it.
  const touches = [
    { x: width * 0.6, y: height * 0.4, spreadX: width * 0.17, spreadY: height * 0.2, count: 210 },
    { x: width * 0.22, y: height * 0.5, spreadX: width * 0.1, spreadY: height * 0.16, count: 60 },
  ];
  for (const touch of touches) {
    for (let index = 0; index < touch.count; index++) {
      const x = touch.x + gauss() * touch.spreadX * 2;
      const y = touch.y + gauss() * touch.spreadY * 2;
      // Radius 0.35 to 1.6, most of them small.
      const radius = 0.35 + random() ** 3 * 1.25;
      if (x < 1 || y < 1 || x > width - 1 || y > height - 1) continue;
      const bucket = SPECK_SIZES.findIndex((size) => radius * 2 <= size + 0.2);
      const layer = layers[bucket === -1 ? SPECK_SIZES.length - 1 : bucket];
      layer.d += `M${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}h0`;
    }
  }
  return layers.filter((layer) => layer.d);
}
