/**
 * The variants of "Was kann ich mit meinem Mehl backen?" (FlourFinder.astro,
 * src/components/flour-finder/BreadList.astro): per bread its variants in the
 * order of the overview, each with the link to the recipe with that variant
 * and the flours to have at home for it.
 *
 * The flours (Valentin, 2026-12-19: "Der Starter hat dort nichts zu suchen.
 * Er zählt nicht als Mehl, das fehlen kann, und gehört nicht in die
 * Leiste."): the dough's own flours only. Every weighed ingredient whose name
 * contains "mehl" counts, sorted into the flours to have at home (FLOUR_NAMES
 * in src/lib/flourMixes.ts); the starter and its flour are left out. The mix
 * gives whole percent of that flour, rounded so that the parts add up to
 * exactly 100 (largest remainder), lightest flour first.
 */
import { FLOUR_NAMES, PANTRY_FLOURS, type PantryFlourId } from './flourMixes';
import { getDefaultVariant } from './recipes';
import { withBase } from './url';
import type { Ingredient, Recipe, RecipeEntry, RecipeVariant } from './recipes';

/** A flour of the dough with its share of the dough's own flour. */
export interface DoughFlourPart {
  id: PantryFlourId;
  /** Whole percent of the dough's own flour; the parts add up to 100. */
  percent: number;
}

export interface FlourFinderRow {
  variant: RecipeVariant;
  /** The recipe with this variant (`?variante=…`, left out for the default one). */
  href: string;
  /** Flours to have at home for this variant, lightest first. */
  needs: PantryFlourId[];
}

/**
 * The flour mix of one variant without the starter: whole percent of the
 * dough's own flour, lightest flour first. An unknown flour name stops the
 * build (no guessing), as in flourMix.
 */
export function doughFlourMix(code: string, ingredients: Ingredient[]): DoughFlourPart[] {
  const grams = new Map<PantryFlourId, number>();
  for (const ingredient of ingredients) {
    // Only what is weighed counts, as for the hydration.
    if (ingredient.fixed || ingredient.unit !== 'g') continue;
    if (!/mehl/i.test(ingredient.name)) continue;
    const flour = FLOUR_NAMES[ingredient.name];
    if (!flour) {
      throw new Error(
        `doughFlourMix: unknown flour "${ingredient.name}" in ${code}. Add it to src/lib/flourMixes.ts.`,
      );
    }
    grams.set(flour, (grams.get(flour) ?? 0) + ingredient.amount);
  }
  const total = [...grams.values()].reduce((sum, weight) => sum + weight, 0);
  if (total <= 0) throw new Error(`doughFlourMix: ${code} has a variant without flour in grams`);

  const exact = PANTRY_FLOURS.filter((flour) => (grams.get(flour.id) ?? 0) > 0).map((flour) => ({
    id: flour.id,
    share: (grams.get(flour.id)! / total) * 100,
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

/** Variants in the overview order (`overviewOrder`), else in file order. */
function inOverviewOrder(recipe: Recipe): RecipeVariant[] {
  const order = recipe.overviewOrder;
  if (!order) return recipe.variants;
  return [...recipe.variants].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
}

/** The variants of one bread in the overview order, with link and flours. */
export function flourFinderRows(entry: RecipeEntry): FlourFinderRow[] {
  const defaultId = getDefaultVariant(entry.data).id;
  return inOverviewOrder(entry.data).map((variant) => {
    const query = variant.id === defaultId ? '' : `?variante=${encodeURIComponent(variant.id)}`;
    return {
      variant,
      href: withBase(`/rezepte/${entry.id}/${query}`),
      needs: doughFlourMix(entry.data.code, variant.ingredients).map((part) => part.id),
    };
  });
}
