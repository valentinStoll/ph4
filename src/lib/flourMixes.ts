/**
 * "Was kann ich mit meinem Mehl backen?" (home, sheet "Alles zum Mehl";
 * Valentin's point E, 2026-12-19; replaces the flour matrix of ideas round
 * I-06): the flour mix of every variant, computed from the grams of the
 * recipes. Same rule as the hydration (src/lib/bakersFields.ts): shares of
 * all flour including the starter's, the starter is fed 1:1:1.
 *
 * The flours one can have at home are counted by kind, not by mill; the
 * light wheat flours are one kind, as Valentin lists them
 * ("T55/T65/550 S-Fit"). The starter's flour is its own part of the mix:
 * whoever bakes has the starter, so it never counts as missing.
 *
 * An ingredient counts as flour when its name contains "mehl". Every such
 * name must stand in FLOUR_NAMES, otherwise the build stops with an error
 * (no guessing).
 */
import type { Ingredient } from './recipes';

export const PANTRY_FLOURS = [
  { id: 'hell', label: 'T55/T65/550 S-Fit' },
  { id: '1050', label: '1050' },
  { id: 'weizenvollkorn', label: 'Weizenvollkorn' },
  { id: 'dinkelvollkorn', label: 'Dinkelvollkorn' },
  { id: 'roggenvollkorn', label: 'Roggenvollkorn' },
] as const;

export type PantryFlourId = (typeof PANTRY_FLOURS)[number]['id'];

/** A part of a mix: a flour to have at home, or the starter's flour. */
export type MixPartId = PantryFlourId | 'starter';

/** Ingredient name (as written in the recipes) → the flour to have at home. */
export const FLOUR_NAMES: Record<string, PantryFlourId> = {
  'Weizenmehl T55': 'hell',
  'Weizenmehl T55, mind. 12 % Eiweiß': 'hell',
  'Weizenmehl T65': 'hell',
  'Weizenmehl 550 S-Fit': 'hell',
  'Weizenmehl T65/T55/550 S-Fit': 'hell',
  'Weizenmehl T65/T55/550 S-Fit (Kochstück)': 'hell',
  'Weizenmehl 1050': '1050',
  'Weizenmehl Type 1050': '1050',
  Weizenvollkornmehl: 'weizenvollkorn',
  Dinkelvollkornmehl: 'dinkelvollkorn',
  Roggenvollkornmehl: 'roggenvollkorn',
};

/** Share of the starter that is flour (fed 1:1:1: equal parts flour and water). */
const STARTER_FLOUR_SHARE = 0.5;

const MIX_ORDER: MixPartId[] = [...PANTRY_FLOURS.map((flour) => flour.id), 'starter'];

export interface MixPart {
  id: MixPartId;
  /** Whole percent of all flour; the parts of a mix add up to 100. */
  percent: number;
}

const isFlour = (name: string) => /mehl/i.test(name);

/**
 * The flour mix of one variant in whole percent, lightest flour first, the
 * starter last. Rounded so that the parts add up to exactly 100 (largest
 * remainder).
 */
export function flourMix(code: string, ingredients: Ingredient[]): MixPart[] {
  const grams = new Map<MixPartId, number>();
  const add = (id: MixPartId, weight: number) => grams.set(id, (grams.get(id) ?? 0) + weight);
  for (const ingredient of ingredients) {
    // Only what is weighed counts, as for the hydration.
    if (ingredient.fixed || ingredient.unit !== 'g') continue;
    if (ingredient.name === 'Starter') add('starter', ingredient.amount * STARTER_FLOUR_SHARE);
    if (!isFlour(ingredient.name)) continue;
    const flour = FLOUR_NAMES[ingredient.name];
    if (!flour) {
      throw new Error(
        `flourMix: unknown flour "${ingredient.name}" in ${code}. Add it to src/lib/flourMixes.ts.`,
      );
    }
    add(flour, ingredient.amount);
  }
  const total = [...grams.values()].reduce((sum, weight) => sum + weight, 0);
  if (total <= 0) throw new Error(`flourMix: ${code} has a variant without flour in grams`);

  const exact = MIX_ORDER.filter((id) => (grams.get(id) ?? 0) > 0).map((id) => ({
    id,
    share: (grams.get(id)! / total) * 100,
  }));
  const parts = exact.map(({ id, share }) => ({ id, percent: Math.floor(share) }));
  let left = 100 - parts.reduce((sum, part) => sum + part.percent, 0);
  const byRemainder = exact
    .map(({ share }, index) => ({ index, remainder: share - Math.floor(share) }))
    .sort((a, b) => b.remainder - a.remainder);
  for (const { index } of byRemainder) {
    if (left <= 0) break;
    parts[index].percent += 1;
    left -= 1;
  }
  return parts;
}
