/**
 * Switch and directory of the ideas round (docs/ideen/0-ablauf.md,
 * docs/ideen/koordination.md). Server-side only: never import this file from
 * a client script (it reads process.env).
 *
 * `IDEAS_ENABLED` is true in `astro dev` and in the ideas build
 * (`npm run build:ideen`, PH4_IDEEN=1, output dist-ideen/). In the normal
 * build it is false: no idea renders markup, and every `.astro` file under
 * src/ideas/ is replaced by the empty src/lib/IdeaOff.astro
 * (scripts/ideas-integration.mjs), so neither CSS nor JS of an idea is bundled.
 *
 * Use in a component, one line at the place of the idea:
 *   {IDEAS_ENABLED && <PhotoRaster />}
 */
import { IDEAS_A } from '../ideas/registry-a';
import { IDEAS_B } from '../ideas/registry-b';
import type { IdeaEntry } from '../ideas/types';

export const IDEAS_ENABLED: boolean = import.meta.env.DEV || process.env.PH4_IDEEN === '1';

/** All ideas of both areas, I-01 to I-14. */
export const IDEAS: IdeaEntry[] = [...IDEAS_A, ...IDEAS_B].sort(
  (first, second) => first.number - second.number,
);

/** `{ "3": ["a", "b"] }`: the versions that can be switched on, per idea number. */
export function builtVersions(): Record<string, string[]> {
  return Object.fromEntries(
    IDEAS.map((idea) => [
      String(idea.number),
      idea.versions.filter((version) => version.built).map((version) => version.id),
    ]),
  );
}
