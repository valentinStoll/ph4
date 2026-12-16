/**
 * "andere menge" (SPEC §5): scale the dough of a recipe. Shared by the server
 * render and the client script on the recipe page, so both format alike.
 */

/** Factors offered next to the parts list; 1 = Valentin's basket (standard). */
export const SCALE_FACTORS = [0.5, 1, 1.5, 2] as const;
export type ScaleFactor = (typeof SCALE_FACTORS)[number];

/** Units weighed on a kitchen scale. */
const WEIGHED_UNITS = new Set(['g', 'ml']);
/** Below this, weighed amounts (salt, yeast) keep half-gram steps. */
const HALF_GRAM_LIMIT = 20;

/**
 * Scaled amount: grams (and ml) from 20 upwards rounded half up to whole
 * units, smaller ones (salt, yeast) to 0,5 steps; anything else (pieces,
 * spoons) to one decimal.
 */
export function scaleAmount(amount: number, unit: string, factor: number): number {
  const scaled = amount * factor;
  if (WEIGHED_UNITS.has(unit.toLowerCase())) {
    return scaled < HALF_GRAM_LIMIT ? Math.round(scaled * 2) / 2 : Math.round(scaled);
  }
  return Math.round(scaled * 10) / 10;
}

const NUMBER_FORMAT = new Intl.NumberFormat('de-DE', {
  maximumFractionDigits: 1,
  useGrouping: false,
});

/** German number: decimal comma, no grouping ("1,5", "1200"). */
export function formatNumber(value: number): string {
  return NUMBER_FORMAT.format(value);
}

/** Amount with unit as shown in the parts list ("338 g"). */
export function formatAmount(value: number, unit: string): string {
  return `${formatNumber(value)} ${unit}`;
}

/** Ingredient count with singular/plural ("1 zutat", "5 zutaten"). */
export function formatIngredientCount(count: number): string {
  return `${count} ${count === 1 ? 'zutat' : 'zutaten'}`;
}

/** Factor label for the buttons ("0,5×"). */
export function formatFactor(factor: number): string {
  return `${formatNumber(factor)}×`;
}

/** Yield label at the standard size (loaf.yieldLabel; default). */
export const DEFAULT_YIELD_LABEL = '1 laib';

/**
 * Header text for a factor. Count-free on purpose: "2×" may mean two loaves or
 * one big one, so it only names the factor ("2× menge"); 1× keeps the label.
 */
export function formatYield(factor: number, label: string = DEFAULT_YIELD_LABEL): string {
  return factor === 1 ? label : `${formatFactor(factor)} menge`;
}

/** Basket/tin line: at other factors it is marked as the 1× reference. */
export function formatBasket(factor: number, basket: string): string {
  return factor === 1 ? basket : `bei 1×: ${basket}`;
}
