/**
 * "andere menge" (SPEC §5): scale the dough of a recipe. Shared by the server
 * render and the client script on the recipe page, so both format alike.
 */
import { glueUnits } from './typography';

/** Factors offered next to the parts list; 1 = Valentin's basket (standard). */
export const SCALE_FACTORS = [0.5, 0.75, 1, 1.5, 2] as const;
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

/**
 * A rough amount that scaling leaves alone (`fixed`, "1 Handvoll") in its
 * wording at a factor: `scaledAmounts` holds the recipe's own words where they
 * differ (Valentin, 2026-12-23: Saatenbrot "1 Handvoll" at every amount, only
 * at 2× "1 Handvoll pro Laib").
 */
export function formatFixedAmount(
  ingredient: { amount: number; unit: string; scaledAmounts?: Record<string, string> },
  factor: number,
): string {
  return (
    ingredient.scaledAmounts?.[String(factor)] ?? formatAmount(ingredient.amount, ingredient.unit)
  );
}

/**
 * A fixed amount of more than two words breaks only in its middle ("1 Handvoll"
 * / "pro Laib"), so its cell in the Stückliste keeps the width of "1 Handvoll".
 * Typographic only, the wording is untouched.
 */
export function glueFixedAmount(text: string): string {
  return text.replace(/^(\S+) /, '$1\u00A0').replace(/ (\S+)$/, '\u00A0$1');
}

/** Ingredient count with singular/plural ("1 zutat", "5 zutaten"). */
export function formatIngredientCount(count: number): string {
  return `${count} ${count === 1 ? 'zutat' : 'zutaten'}`;
}

const FACTOR_FORMAT = new Intl.NumberFormat('de-DE', {
  maximumFractionDigits: 2,
  useGrouping: false,
});

/** Factor label for the buttons ("0,5×", "0,75×"). */
export function formatFactor(factor: number): string {
  return `${FACTOR_FORMAT.format(factor)}×`;
}

/** Yield label at the standard size (loaf.yieldLabel; default). */
export const DEFAULT_YIELD_LABEL = '1 laib';

/**
 * Round 6, block 37 (Valentin's words, lowercase like the mono header): the
 * loaf breads (default yield "1 laib") name the size instead of the factor.
 * Valentin, 2026-12-19: new step 0,75×, and 0,5× is the "mini" loaf.
 */
export const LOAF_YIELDS: Record<number, string> = {
  0.5: 'mini laib',
  0.75: 'kleiner laib',
  1: '1 laib',
  1.5: 'großer laib',
  2: '2 laibe',
};

/**
 * Header text for a factor. Recipes with their own words per factor
 * (`scaled`, round 8: toast, focaccia, ciabatta) use them; loaf breads:
 * LOAF_YIELDS. Other tin and tray bakes (own yield label) stay count-free
 * ("2× menge"): "2×" may mean two pieces or one big one; 1× keeps the label.
 */
export function formatYield(
  factor: number,
  label: string = DEFAULT_YIELD_LABEL,
  scaled: Record<string, string> = {},
): string {
  // Round 8, block 52: the recipe's own words per factor (loaf.scaledYields).
  if (factor !== 1 && scaled[String(factor)]) return scaled[String(factor)];
  if (label === DEFAULT_YIELD_LABEL && LOAF_YIELDS[factor]) return LOAF_YIELDS[factor];
  return factor === 1 ? label : `${formatFactor(factor)} menge`;
}

/**
 * The proofing-basket line per factor for loaf breads (Valentin round 7; his
 * words of 2026-12-19: the oval basket belongs to 0,75×, the round one to 1×).
 * One basket with its measure per amount (Valentin, 2026-12-23: "In der
 * Stückliste steht pro Menge nur ein Korb mit Maß, kein 'oder oval'. Bei
 * 0,75× ist es der ovale (25 × 15 × 8 cm), bei 1× der runde (ø 22 cm). Die
 * Form ist egal, es geht um die Größe.").
 */
export const BASKET_HINTS: Record<number, string> = {
  0.5: 'kleinerer gärkorb',
  0.75: 'gärkorb oval 25 × 15 × 8 cm',
  // Valentin's text pass (2026-12-22).
  1.5: 'größerer gärkorb, größerer topf',
  2: '2 gärkörbe',
};

/** The tin line per factor for breads baked in a loaf tin (Valentin, 2026-12-19). */
export const TIN_HINTS: Record<number, string> = {
  0.5: 'kleinere form',
  0.75: 'kleinere form',
  1.5: 'größere form',
  2: '2 formen',
};

/**
 * Basket/tin line. A proofing basket ("gärkorb …") names the basket to use at
 * the other factors (BASKET_HINTS), a loaf tin ("toastform …") the tin
 * (TIN_HINTS); trays and cloths are marked as the 1× reference ("bei 1×: …").
 * Sizes are glued ("25 × 15 cm" stays on one line).
 */
export function formatBasket(factor: number, basket: string): string {
  if (factor === 1) return glueUnits(basket);
  if (basket.startsWith('gärkorb') && BASKET_HINTS[factor]) return glueUnits(BASKET_HINTS[factor]);
  if (basket.startsWith('toastform') && TIN_HINTS[factor]) return TIN_HINTS[factor];
  return glueUnits(`bei 1×: ${basket}`);
}

/**
 * A weighed amount inside a step text: one value ("30 g") or a range
 * ("10–15 g", `amountTo` set), with the range dash as written.
 */
export interface StepAmount {
  amount: number;
  amountTo?: number;
  dash?: string;
  unit: string;
}

/** A piece of a step text: plain text, or a weighed amount that scales. */
export type StepTextPart = { text: string } | StepAmount;

/**
 * A weighed amount inside a step text ("30 g Leinsamen", "60 g Wasser",
 * "1,5 ml"): German decimal comma, a plain or no-break space, unit g or ml.
 * A range ("10–15 g", en dash or hyphen, optionally glued with a word joiner
 * by glueUnits) is one amount and scales at both ends (B-104). Not part of a
 * longer number or word. Temperatures, times, percentages and lengths have
 * other units and never match (B-091).
 */
const STEP_AMOUNT =
  /(?<![\d,.–-])(\d+(?:,\d+)?)(?:([–-])\u2060?(\d+(?:,\d+)?))?[ \u00A0](g|ml)(?![\p{L}\d])/gu;

const parseNumber = (value: string) => Number(value.replace(',', '.'));

/** Splits a step text into plain text and weighed amounts (see STEP_AMOUNT). */
export function splitStepAmounts(text: string): StepTextPart[] {
  const parts: StepTextPart[] = [];
  let position = 0;
  for (const match of text.matchAll(STEP_AMOUNT)) {
    if (match.index > position) parts.push({ text: text.slice(position, match.index) });
    const [, from, dash, to, unit] = match;
    parts.push(
      to === undefined
        ? { amount: parseNumber(from), unit }
        : { amount: parseNumber(from), amountTo: parseNumber(to), dash, unit },
    );
    position = match.index + match[0].length;
  }
  if (position < text.length) parts.push({ text: text.slice(position) });
  return parts;
}

/**
 * A step amount at a factor, rounded like the parts list (scaleAmount):
 * "30 g" at 2× → "60 g", "10–15 g" at 0,5× → "5–7,5 g".
 */
export function formatStepAmount(part: StepAmount, factor: number): string {
  const from = scaleAmount(part.amount, part.unit, factor);
  if (part.amountTo === undefined) return formatAmount(from, part.unit);
  const to = scaleAmount(part.amountTo, part.unit, factor);
  return `${formatNumber(from)}${part.dash ?? '–'}${formatAmount(to, part.unit)}`;
}

/**
 * Step text with its weighed amounts scaled like the parts list
 * (formatStepAmount): "30 g Leinsamen" at 2× → "60 g Leinsamen".
 */
export function scaleStepText(text: string, factor: number): string {
  return splitStepAmounts(text)
    .map((part) => ('text' in part ? part.text : formatStepAmount(part, factor)))
    .join('');
}
