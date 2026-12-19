/**
 * The fields in the second row of the Schriftfeld (ideas round I-10, form C;
 * moved there from under the Stückliste by Valentin, 2026-12-19):
 * "hydration 72 %", and for breads with whole grain, rye, spelt or seeds in
 * the dough itself their shares ("vollkorn ca. 55 %", "davon dinkel ca. 20 %").
 * No number stands here: everything is computed from the grams of the recipe.
 *
 * Valentin's rule (2026-12-19, as in incoming/rezept-varianten.md):
 * - the starter is fed 1:1:1, so half of it is flour and half is water
 *   (120 g starter = 60 g flour + 60 g water); its flour counts as whole wheat;
 * - hydration = all water including the starter's ÷ all flour including the
 *   starter's, for every recipe;
 * - shares (whole grain, of that rye and spelt, seeds) are taken of all flour
 *   including the starter's and carry "ca.";
 * - shares only for breads that have whole grain, rye, spelt or seeds in the
 *   dough itself; the others show the hydration alone (no empty field, no 0 %).
 *
 * Valentin's refinement (2026-12-19, Einbau part 2):
 * - the Haferdrink of the toast counts as water;
 * - the water of the Quellstück (Saatenbrot) does not count, the seeds soak
 *   it up;
 * - the rest water that goes in with the salt (Ciabatta, Baguette) counts.
 * The toast also shows its butter share (butter ÷ all flour including the
 * starter's, with "ca."). Oil and rows that are not weighed in grams
 * ("1 Handvoll") count nowhere.
 *
 * Every ingredient name must stand in BAKERS_ROLES, otherwise the build stops
 * with an error (no guessing).
 */
import type { Ingredient } from './recipes';
import { SCALE_FACTORS, formatNumber, scaleAmount } from './scaling';

export type BakersRole =
  | 'flour'
  | 'whole-wheat'
  | 'whole-spelt'
  | 'whole-rye'
  | 'water'
  /** Water the seeds soak up (Quellstück): no part of the hydration. */
  | 'soaker-water'
  | 'starter'
  | 'seeds'
  | 'butter'
  | 'other';

/** Ingredient name (as written in the recipes) → what it counts as. */
export const BAKERS_ROLES: Record<string, BakersRole> = {
  'Weizenmehl T55': 'flour',
  'Weizenmehl T55, mind. 12 % Eiweiß': 'flour',
  'Weizenmehl T65': 'flour',
  'Weizenmehl 550 S-Fit': 'flour',
  'Weizenmehl 1050': 'flour',
  'Weizenmehl Type 1050': 'flour',
  'Weizenmehl T65/T55/550 S-Fit': 'flour',
  'Weizenmehl T65/T55/550 S-Fit (Kochstück)': 'flour',
  Weizenvollkornmehl: 'whole-wheat',
  Dinkelvollkornmehl: 'whole-spelt',
  Roggenvollkornmehl: 'whole-rye',
  Wasser: 'water',
  'Wasser (mit dem Salz)': 'water',
  'Wasser, kochend (Quellstück)': 'soaker-water',
  Haferdrink: 'water',
  'Haferdrink (Kochstück)': 'water',
  Starter: 'starter',
  'Leinsamen (Quellstück)': 'seeds',
  Hanfsamen: 'seeds',
  'Leinsamen für die Kruste': 'seeds',
  Salz: 'other',
  Zucker: 'other',
  'Butter, weich': 'butter',
  'Olivenöl (im Teig)': 'other',
};

/** Share of the starter that is flour (fed 1:1:1: equal parts flour and water). */
const STARTER_FLOUR_SHARE = 0.5;

export interface BakersField {
  id: 'hydration' | 'whole-grain' | 'spelt' | 'rye' | 'seeds' | 'butter';
  /** Mono label, lowercase like the Schriftfeld. */
  label: string;
  /** "72 %" or "ca. 55 %". */
  value: string;
}

const percent = (share: number) => `${formatNumber(Math.round(share * 100))} %`;

/** The fields of one variant at one amount factor, from the grams as shown in the list. */
export function bakersFields(ingredients: Ingredient[], factor = 1): BakersField[] {
  const grams: Record<BakersRole, number> = {
    flour: 0,
    'whole-wheat': 0,
    'whole-spelt': 0,
    'whole-rye': 0,
    water: 0,
    'soaker-water': 0,
    starter: 0,
    seeds: 0,
    butter: 0,
    other: 0,
  };
  for (const ingredient of ingredients) {
    const role = BAKERS_ROLES[ingredient.name];
    if (!role) {
      throw new Error(
        `bakersFields: "${ingredient.name}" has no role in src/lib/bakersFields.ts (BAKERS_ROLES)`,
      );
    }
    // Only what is weighed counts ("1 Handvoll" and ml do not).
    if (ingredient.fixed || ingredient.unit !== 'g') continue;
    grams[role] += scaleAmount(ingredient.amount, ingredient.unit, factor);
  }
  const starterFlour = grams.starter * STARTER_FLOUR_SHARE;
  const starterWater = grams.starter - starterFlour;
  const wholeInDough = grams['whole-wheat'] + grams['whole-spelt'] + grams['whole-rye'];
  const allFlour = grams.flour + wholeInDough + starterFlour;
  if (allFlour <= 0) throw new Error('bakersFields: a variant without flour in grams');

  const fields: BakersField[] = [
    {
      id: 'hydration',
      label: 'hydration',
      value: percent((grams.water + starterWater) / allFlour),
    },
  ];
  const share = (id: BakersField['id'], label: string, weight: number) => {
    if (weight > 0) fields.push({ id, label, value: `ca. ${percent(weight / allFlour)}` });
  };
  // Shares only when the dough itself has whole grain; then the starter's flour counts in.
  if (wholeInDough > 0) share('whole-grain', 'vollkorn', wholeInDough + starterFlour);
  share('spelt', 'davon dinkel', grams['whole-spelt']);
  share('rye', 'davon roggen', grams['whole-rye']);
  share('seeds', 'saaten', grams.seeds);
  // TODO(valentin): label "butter" is a draft.
  share('butter', 'butter', grams.butter);
  return fields;
}

/** Field values per amount factor ("0.5" → "67 %"), for the recipe page script. */
export function bakersFieldsByFactor(ingredients: Ingredient[]): Record<string, BakersField[]> {
  return Object.fromEntries(
    SCALE_FACTORS.map((factor) => [String(factor), bakersFields(ingredients, factor)]),
  );
}
