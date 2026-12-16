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

/** A piece of a step text: plain text, or a weighed amount that scales. */
export type StepTextPart = { text: string } | { amount: number; unit: string };

/**
 * A weighed amount inside a step text ("30 g Leinsamen", "60 g Wasser",
 * "1,5 ml"): German decimal comma, a plain or no-break space, unit g or ml.
 * Not a range end ("20–25 g" stays as written) and not part of a longer word.
 * Temperatures, times, percentages and lengths have other units and never
 * match (B-091).
 */
const STEP_AMOUNT = /(?<![\d,.–-])(\d+(?:,\d+)?)[  ](g|ml)(?![\p{L}\d])/gu;

/** Splits a step text into plain text and weighed amounts (see STEP_AMOUNT). */
export function splitStepAmounts(text: string): StepTextPart[] {
  const parts: StepTextPart[] = [];
  let position = 0;
  for (const match of text.matchAll(STEP_AMOUNT)) {
    if (match.index > position) parts.push({ text: text.slice(position, match.index) });
    parts.push({ amount: Number(match[1].replace(',', '.')), unit: match[2] });
    position = match.index + match[0].length;
  }
  if (position < text.length) parts.push({ text: text.slice(position) });
  return parts;
}

/**
 * Step text with its weighed amounts scaled like the parts list
 * (scaleAmount, formatAmount): "30 g Leinsamen" at 2× → "60 g Leinsamen".
 */
export function scaleStepText(text: string, factor: number): string {
  return splitStepAmounts(text)
    .map((part) =>
      'text' in part
        ? part.text
        : formatAmount(scaleAmount(part.amount, part.unit, factor), part.unit),
    )
    .join('');
}
