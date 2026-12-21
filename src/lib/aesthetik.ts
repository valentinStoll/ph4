/**
 * Switch and directory of the aesthetics round (docs/aesthetik/0-auftrag.md,
 * docs/aesthetik/koordination.md). Server-side only: never import this file
 * from a client script (it reads process.env).
 *
 * `AESTHETIK_ENABLED` is true in `astro dev` and in the aesthetics build
 * (`npm run build:aesthetik`, PH4_AESTHETIK=1, output dist-aesthetik/). In
 * the normal build it is false: no variant renders markup, and every `.astro`
 * file under src/aesthetik/ is replaced by the empty src/lib/AesthetikOff.astro
 * (scripts/aesthetik-integration.mjs), so neither CSS nor JS of a variant is
 * bundled.
 *
 * Use in a component, one line at the place of the variant:
 *   {AESTHETIK_ENABLED && <ConcreteGrain />}
 */
import { STYLES_A } from '../aesthetik/registry-a';
import { STYLES_B } from '../aesthetik/registry-b';
import { STYLES_PROBE } from '../aesthetik/registry-probe';
import { THEMES } from '../aesthetik/themes';
import { isSwitchable, type ColourTheme, type StyleProposal } from '../aesthetik/types';

export const AESTHETIK_ENABLED: boolean = import.meta.env.DEV || process.env.PH4_AESTHETIK === '1';

/** The proposals of both builders, by number (the gallery shows these). */
export const STYLE_PROPOSALS: StyleProposal[] = [...STYLES_A, ...STYLES_B].sort(
  (first, second) => first.number - second.number,
);

// Both builders register in their own file; a number used twice fails the build.
const seenNumbers = new Set<number>();
for (const proposal of [...STYLE_PROPOSALS, ...STYLES_PROBE]) {
  if (seenNumbers.has(proposal.number)) {
    throw new Error(`aesthetics round: proposal number ${proposal.number} is registered twice`);
  }
  seenNumbers.add(proposal.number);
}

/** Everything the switch knows: the proposals and the switch probe (the panel lists these). */
export const SWITCHABLE_STYLES: StyleProposal[] = [...STYLE_PROPOSALS, ...STYLES_PROBE];

/** The three colour themes. */
export const COLOUR_THEMES: ColourTheme[] = THEMES;

/**
 * `{ "22": ["a", "b"] }`: the versions that can be switched on, per proposal
 * number: built, and neither taken over nor retired (`status`).
 */
export function builtStyleVersions(): Record<string, string[]> {
  return Object.fromEntries(
    SWITCHABLE_STYLES.map((proposal) => [
      String(proposal.number),
      proposal.versions.filter(isSwitchable).map((version) => version.id),
    ]),
  );
}

/** The theme ids `?thema=` accepts: built and without a status (none since the takeover). */
export const THEME_IDS: number[] = THEMES.filter(isSwitchable).map((theme) => theme.id);
