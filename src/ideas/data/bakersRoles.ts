/**
 * I-10 "Bäckerprozent-Maßstab": which row of a parts list is flour, water,
 * starter or salt, and the share of every row in the flour (flour = 100 %).
 * Only the ideas build reads this table; the recipes stay as they are
 * (src/content is not touched). No amount stands here: every number is
 * computed from the grams of the recipe.
 *
 * Rule (to be confirmed by Valentin, 17-auswahl.md I-10):
 * - percent = grams of the ingredient / grams of all flours of the variant;
 * - the flour and water inside the starter do not count;
 * - "Wasser (mit dem Salz)" counts as water;
 * - the flour of the Kochstück (toast) is flour and counts into the 100 %;
 * - Haferdrink, the Kochstück's Haferdrink and the boiling water of the
 *   Quellstück are shown on their own and are not counted as water;
 * - a row that is not weighed in grams (ml, "1 Handvoll") has no percent;
 * - one decimal.
 *
 * Every ingredient name must stand in BAKERS_ROLES, otherwise the ideas build
 * stops with an error (no guessing).
 */
import type { Ingredient } from '../../lib/recipes';
import { formatNumber } from '../../lib/scaling';

export type BakersRole = 'flour' | 'water' | 'starter' | 'salt' | 'other';

/** Ingredient name (as written in the recipes) → its role in the baker's percentage. */
export const BAKERS_ROLES: Record<string, BakersRole> = {
  'Weizenmehl T55': 'flour',
  'Weizenmehl T55, mind. 12 % Eiweiß': 'flour',
  'Weizenmehl T65': 'flour',
  'Weizenmehl 550 S-Fit': 'flour',
  'Weizenmehl 1050': 'flour',
  'Weizenmehl Type 1050': 'flour',
  'Weizenmehl T65/T55/550 S-Fit': 'flour',
  'Weizenmehl T65/T55/550 S-Fit (Kochstück)': 'flour',
  Weizenvollkornmehl: 'flour',
  Dinkelvollkornmehl: 'flour',
  Roggenvollkornmehl: 'flour',
  Wasser: 'water',
  'Wasser (mit dem Salz)': 'water',
  Starter: 'starter',
  Salz: 'salt',
  'Wasser, kochend (Quellstück)': 'other',
  Haferdrink: 'other',
  'Haferdrink (Kochstück)': 'other',
  Zucker: 'other',
  'Butter, weich': 'other',
  'Olivenöl (im Teig)': 'other',
  'Leinsamen (Quellstück)': 'other',
  Hanfsamen: 'other',
  'Leinsamen für die Kruste': 'other',
};

/** A parts list with more rows than this shows the one scale instead of a line per row. */
export const BAKERS_MAX_LINE_ROWS = 7;

export interface BakersRow {
  /** Position number as in the parts list ("03"). */
  position: string;
  name: string;
  role: BakersRole;
  /** Percent of the flour (unrounded); null when the row is not weighed in grams. */
  share: number | null;
  /** Where the line starts: flours lie one after another, and so do the waters. */
  start: number;
  /** Last water row: its line ends with the water mark. */
  waterEnd: boolean;
}

/** "65,2 %": one decimal, German comma, glued unit. */
export const formatPercent = (share: number) => `${formatNumber(share)} %`;

const isWeighed = (ingredient: Ingredient) => !ingredient.fixed && ingredient.unit === 'g';

/** The rows of one variant with their share in the flour. */
export function bakersRows(ingredients: Ingredient[]): BakersRow[] {
  const roleOf = (ingredient: Ingredient) => {
    const role = BAKERS_ROLES[ingredient.name];
    if (!role) {
      throw new Error(
        `I-10: "${ingredient.name}" has no role in src/ideas/data/bakersRoles.ts (BAKERS_ROLES)`,
      );
    }
    return role;
  };
  const flourGrams = ingredients
    .filter((ingredient) => roleOf(ingredient) === 'flour' && isWeighed(ingredient))
    .reduce((sum, ingredient) => sum + ingredient.amount, 0);
  if (flourGrams <= 0) throw new Error('I-10: a variant without flour in grams');
  const lastWater = ingredients.findLastIndex((ingredient) => roleOf(ingredient) === 'water');
  /** Running end per role whose rows lie one after another. */
  const runningEnd: Partial<Record<BakersRole, number>> = { flour: 0, water: 0 };
  return ingredients.map((ingredient, index) => {
    const role = roleOf(ingredient);
    const share = isWeighed(ingredient) ? (ingredient.amount / flourGrams) * 100 : null;
    const start = runningEnd[role] ?? 0;
    if (share !== null && role in runningEnd) runningEnd[role] = start + share;
    return {
      position: String(index + 1).padStart(2, '0'),
      name: ingredient.name,
      role,
      share,
      start: role in runningEnd ? start : 0,
      waterEnd: index === lastWater,
    };
  });
}

export interface BakersMark {
  role: 'water' | 'starter' | 'salt';
  /** "03" or "03–04" when several rows add up (water). */
  positions: string;
  share: number;
}

/** The three marks of the one scale: water (all water rows together), starter, salt. */
export function bakersMarks(rows: BakersRow[]): BakersMark[] {
  return (['salt', 'starter', 'water'] as const).flatMap((role) => {
    const ofRole = rows.filter((row) => row.role === role && row.share !== null);
    if (ofRole.length === 0) return [];
    const first = ofRole[0].position;
    const last = ofRole[ofRole.length - 1].position;
    return [
      {
        role,
        positions: first === last ? first : `${first}–${last}`,
        share: ofRole.reduce((sum, row) => sum + (row.share ?? 0), 0),
      },
    ];
  });
}
