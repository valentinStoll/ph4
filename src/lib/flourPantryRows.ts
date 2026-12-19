/**
 * Rows of "Was kann ich mit meinem Mehl backen?" for the two calmer variants
 * (FlourPantryQuiet.astro, FlourPantryMinimal.astro; Valentin, 2026-12-19:
 * "zu überladen, vor allem durch den vielen Text"). Same grouping, links and
 * values as the current version (FlourPantry.astro): one group per bread
 * with several variants, the breads with one recipe share the last group.
 *
 * The mix (Valentin, 2026-12-19: "Der Starter hat dort nichts zu suchen. Er
 * zählt nicht als Mehl, das fehlen kann, und gehört nicht in die Leiste."):
 * shares of the dough's own flour only. Every weighed ingredient whose name
 * contains "mehl" counts, sorted into the flours to have at home
 * (FLOUR_NAMES in src/lib/flourMixes.ts); the starter and its flour are left
 * out. Whole percent of that flour, rounded so that the parts add up to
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

export interface PantryRow {
  id: string;
  name: string;
  /** The recipe with this variant (`?variante=…`, left out for the default one). */
  href: string;
  mix: DoughFlourPart[];
  /** Flours to have at home for this variant. */
  needs: PantryFlourId[];
  /** The mix in words, for screen readers and the tooltip of the bar. */
  spoken: string;
}

export interface PantryGroup {
  id: string;
  title: string;
  /** The recipe page; missing for the shared group of single recipes. */
  href?: string;
  rows: PantryRow[];
}

const FLOUR_LABELS = new Map<PantryFlourId, string>(
  PANTRY_FLOURS.map((flour) => [flour.id, flour.label]),
);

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

function pantryRow(entry: RecipeEntry, variant: RecipeVariant, name: string): PantryRow {
  const isDefault = variant.id === getDefaultVariant(entry.data).id;
  const query = isDefault ? '' : `?variante=${encodeURIComponent(variant.id)}`;
  const mix = doughFlourMix(entry.data.code, variant.ingredients);
  return {
    id: `${entry.id}-${variant.id}`,
    name,
    href: withBase(`/rezepte/${entry.id}/${query}`),
    mix,
    needs: mix.map((part) => part.id),
    // TODO(valentin): "Mehlmischung: …" is a draft (as in FlourPantry.astro).
    spoken: `Mehlmischung: ${mix
      .map((part) => `${part.percent} % ${FLOUR_LABELS.get(part.id)}`)
      .join(', ')}`,
  };
}

export function pantryGroups(recipes: RecipeEntry[]): PantryGroup[] {
  const withVariants = recipes.filter((entry) => entry.data.variants.length > 1);
  const single = recipes.filter((entry) => entry.data.variants.length === 1);
  const groups: PantryGroup[] = withVariants.map((entry) => ({
    id: entry.id,
    title: entry.data.overviewTitle ?? entry.data.title,
    href: withBase(`/rezepte/${entry.id}/`),
    rows: inOverviewOrder(entry.data).map((variant) => pantryRow(entry, variant, variant.label)),
  }));
  if (single.length > 0) {
    groups.push({
      id: 'einzelne',
      title: single.map((entry) => entry.data.title).join(', '),
      rows: single.map((entry) => pantryRow(entry, entry.data.variants[0], entry.data.title)),
    });
  }
  return groups;
}
