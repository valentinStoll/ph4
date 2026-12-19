/**
 * Flour matrix (home, "Welches Mehl ergibt welches Brot?"): which ingredient
 * name is which kind of flour. Counted by kind, not by mill. The recipes stay
 * as they are; every number is computed from their grams.
 *
 * An ingredient counts as flour when its name contains "mehl". Every such
 * name must stand in FLOUR_NAMES, otherwise the build stops with an error
 * (no guessing). A name with several kinds means "one of these" (Valentin's
 * light flour row "T65/T55/550 S-Fit").
 */
import type { Recipe } from './recipes';

export const FLOUR_KINDS = [
  { id: 't55', label: 'T55' },
  { id: 't65', label: 'T65' },
  { id: '550', label: '550 S-Fit' },
  { id: '1050', label: '1050' },
  { id: 'weizenvollkorn', label: 'Weizenvollkorn' },
  { id: 'dinkelvollkorn', label: 'Dinkelvollkorn' },
  { id: 'roggenvollkorn', label: 'Roggenvollkorn' },
] as const;

export type FlourKindId = (typeof FLOUR_KINDS)[number]['id'];

const ANY_LIGHT: FlourKindId[] = ['t65', 't55', '550'];

/** Ingredient name (as written in the recipes) → kind, or kinds for "one of". */
export const FLOUR_NAMES: Record<string, FlourKindId[]> = {
  'Weizenmehl T55': ['t55'],
  'Weizenmehl T55, mind. 12 % Eiweiß': ['t55'],
  'Weizenmehl T65': ['t65'],
  'Weizenmehl 550 S-Fit': ['550'],
  'Weizenmehl 1050': ['1050'],
  'Weizenmehl Type 1050': ['1050'],
  'Weizenmehl T65/T55/550 S-Fit': ANY_LIGHT,
  'Weizenmehl T65/T55/550 S-Fit (Kochstück)': ANY_LIGHT,
  Weizenvollkornmehl: ['weizenvollkorn'],
  Dinkelvollkornmehl: ['dinkelvollkorn'],
  Roggenvollkornmehl: ['roggenvollkorn'],
};

export interface FlourUse {
  /** Largest share of this kind in the flour of one variant, 0..1. */
  share: number;
  /** True when the kind only ever appears as "one of these". */
  oneOf: boolean;
}

const isFlour = (name: string) => /mehl/i.test(name);

/**
 * Kinds of flour a recipe uses. Share = grams of the kind divided by the grams
 * of all flours of the variant; the largest value over all variants counts
 * (TODO(valentin): rule to be confirmed).
 */
export function flourUses(code: string, recipe: Recipe): Map<FlourKindId, FlourUse> {
  const uses = new Map<FlourKindId, FlourUse>();
  for (const variant of recipe.variants) {
    const flours = variant.ingredients.filter((ingredient) => isFlour(ingredient.name));
    const total = flours.reduce((sum, ingredient) => sum + ingredient.amount, 0);
    const perKind = new Map<FlourKindId, { grams: number; oneOf: boolean }>();
    for (const ingredient of flours) {
      const kinds = FLOUR_NAMES[ingredient.name];
      if (!kinds) {
        throw new Error(
          `Flour matrix: unknown flour "${ingredient.name}" in ${code}. ` +
            'Add it to src/lib/flourKinds.ts.',
        );
      }
      for (const kind of kinds) {
        const seen = perKind.get(kind) ?? { grams: 0, oneOf: true };
        perKind.set(kind, {
          grams: seen.grams + ingredient.amount,
          oneOf: seen.oneOf && kinds.length > 1,
        });
      }
    }
    for (const [kind, { grams, oneOf }] of perKind) {
      const seen = uses.get(kind);
      uses.set(kind, {
        share: Math.max(seen?.share ?? 0, total > 0 ? grams / total : 0),
        oneOf: (seen?.oneOf ?? true) && oneOf,
      });
    }
  }
  return uses;
}

/** Dot sizes of the matrix: a few fixed steps instead of a continuous area. */
export type FlourShareStep = 'small' | 'medium' | 'large';

/** Under a third of the flour, up to two thirds, more. */
export function flourShareStep(share: number): FlourShareStep {
  if (share < 1 / 3) return 'small';
  return share < 2 / 3 ? 'medium' : 'large';
}
