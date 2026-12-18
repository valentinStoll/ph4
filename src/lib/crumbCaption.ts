import type { Recipe, RecipeVariant } from './recipes';

/** Breads that take "von der" (die Focaccia, die Ciabatta); all others "vom". */
const FEMININE_TITLES = new Set(['focaccia', 'ciabatta']);

/**
 * Detail caption under the crumb photo (round 12, block 75): "krume vom
 * <variant>" in lower case, matching the variant shown, e.g. "krume vom
 * landbrot". A recipe with one variant names the bread itself; a recipe whose
 * variants are flour mixes on two axes (BR-02: "Dunkel mit Weizen") names the
 * bread and then the mix.
 */
export function crumbCaption(recipe: Recipe, variant: RecipeVariant | null): string {
  const title = recipe.title.toLowerCase();
  const preposition = FEMININE_TITLES.has(title) ? 'von der' : 'vom';
  if (!variant || recipe.variants.length === 1) return `krume ${preposition} ${title}`;
  const label = variant.label.toLowerCase();
  if (recipe.variantAxes) return `krume ${preposition} ${title}, ${label}`;
  return `krume vom ${label}`;
}
