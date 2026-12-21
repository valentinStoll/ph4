/**
 * The string of the hang tag (ObjectTag.astro) as a thing with a thickness
 * (authenticity E3b, docs/aesthetik/31-echtheit.md proposal 3; Valentin
 * 2026-12-22): a loop round the nail, two strands twisted round each other,
 * loose at the nail and tight at the knot, a knot above the tag with its two
 * ends, and one strand from the knot into the hole. Built once at build time with a fixed seed.
 *
 * Coordinates are px in the box of the tag's pendulum (its top left corner),
 * so the string meets the nail and the hole of ObjectTag exactly. `scale` is
 * 1 for the tag at full size and smaller for the small tag of the phone head.
 */
import { seededRandom, smoothPath, type Point } from './handDrawn';

export interface TagStringParts {
  loop: string;
  strands: string[];
  /** From the knot into the hole, in front of the paper. */
  through: string;
  knot: string;
  ends: string;
}

const round = (value: number) => Math.round(value * 100) / 100;

export function tagString(nail: Point, hole: Point, scale = 1, seed = 3103): TagStringParts {
  const random = seededRandom(seed);
  const [nx, ny] = nail;
  // The knot sits a little off the plumb line: nothing made hangs exactly under its nail.
  const knot: Point = [nx + 0.9 * scale, ny + (hole[1] - ny) * 0.59];
  const [kx, ky] = knot;
  const at = (x: number, y: number) => `${round(x)} ${round(y)}`;
  const s = (value: number) => value * scale;

  const strand = (phase: number): string => {
    const points: Point[] = [];
    const from: Point = [nx + s(0.3), ny + s(4.2)];
    const steps = 14;
    for (let step = 0; step <= steps; step++) {
      const t = step / steps;
      // Loose at the nail, tight at the knot.
      const swing = s((1.5 - 0.7 * t) * Math.sin(t * 9.2 + phase) + (random() - 0.5) * 0.25);
      points.push([from[0] + (kx - from[0]) * t + swing, from[1] + (ky - from[1]) * t]);
    }
    return smoothPath(points);
  };

  return {
    loop:
      `M${at(nx - s(2.9), ny + s(1))}C${at(nx - s(4.4), ny - s(4.6))} ${at(nx + s(4.9), ny - s(4.4))} ${at(nx + s(3.1), ny + s(1.3))}` +
      `C${at(nx + s(2.4), ny + s(3.2))} ${at(nx + s(0.9), ny + s(3.6))} ${at(nx + s(0.3), ny + s(4.2))}` +
      `C${at(nx - s(1), ny + s(3.4))} ${at(nx - s(2.4), ny + s(2.9))} ${at(nx - s(2.9), ny + s(1))}`,
    strands: [strand(0.4), strand(0.4 + Math.PI)],
    through: `M${at(kx - s(0.4), ky + s(1))}C${at(kx - s(1.2), ky + s(5))} ${at(hole[0] + s(0.9), hole[1] - s(5))} ${at(hole[0], hole[1] + s(0.6))}`,
    knot: `M${at(kx - s(2.1), ky - s(0.9))}L${at(kx - s(0.4), ky - s(1.9))}L${at(kx + s(1.9), ky - s(1.1))}L${at(kx + s(2.3), ky + s(0.7))}L${at(kx + s(0.5), ky + s(1.9))}L${at(kx - s(1.7), ky + s(1.2))}Z`,
    ends:
      `M${at(kx + s(1.8), ky - s(0.6))}C${at(kx + s(4.2), ky - s(2.2))} ${at(kx + s(5.3), ky - s(1))} ${at(kx + s(6.7), ky - s(2.6))}` +
      `M${at(kx + s(2), ky + s(0.6))}C${at(kx + s(3.6), ky + s(1.4))} ${at(kx + s(4.4), ky + s(3.1))} ${at(kx + s(4.1), ky + s(4.9))}`,
  };
}
