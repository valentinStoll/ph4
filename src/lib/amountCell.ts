/**
 * Amount cells of the Stückliste keep their digits in place (ideas round
 * I-11 b, Valentin 2026-12-19): an amount is set in two fixed-width parts,
 * the whole number (right-aligned) and the rest (", 5 g", left-aligned). Both
 * widths are reserved for the longest value over every flour variant and
 * amount factor of the recipe, so "11 g" → "16,5 g" moves no digit, no unit
 * of another row and no column. The font is mono: a width is a number of
 * characters.
 */
import type { RecipeVariant } from './recipes';
import { SCALE_FACTORS, formatAmount, scaleAmount } from './scaling';

export const AMOUNT_WHOLE_CLASS = 'parts-list__amount-whole';
export const AMOUNT_REST_CLASS = 'parts-list__amount-rest';

/** "16,5 g" → whole "16", rest ",5 g"; a text that does not start with a number is all rest. */
export function splitAmount(text: string): { whole: string; rest: string } {
  const match = /^(\d+)(.*)$/s.exec(text);
  return match ? { whole: match[1], rest: match[2] } : { whole: '', rest: text };
}

/** Characters to reserve for the two parts: the longest over all variants and factors. */
export function amountWidths(variants: RecipeVariant[]): { whole: number; rest: number } {
  let whole = 0;
  let rest = 0;
  for (const variant of variants) {
    for (const ingredient of variant.ingredients) {
      if (ingredient.fixed) continue;
      for (const factor of SCALE_FACTORS) {
        const parts = splitAmount(
          formatAmount(scaleAmount(ingredient.amount, ingredient.unit, factor), ingredient.unit),
        );
        whole = Math.max(whole, parts.whole.length);
        rest = Math.max(rest, parts.rest.length);
      }
    }
  }
  return { whole, rest };
}

/** The two parts of an amount as elements (client side). */
export function amountParts(text: string): [HTMLElement, HTMLElement] {
  const { whole, rest } = splitAmount(text);
  const wholePart = document.createElement('span');
  wholePart.className = AMOUNT_WHOLE_CLASS;
  wholePart.textContent = whole;
  const restPart = document.createElement('span');
  restPart.className = AMOUNT_REST_CLASS;
  restPart.textContent = rest;
  return [wholePart, restPart];
}

/** Writes an amount into a cell of the Stückliste; an unchanged cell is left alone. */
export function writeAmountCell(cell: HTMLElement, text: string) {
  const plain =
    cell.children.length === 2 && cell.firstElementChild?.classList.contains(AMOUNT_WHOLE_CLASS);
  if (plain && cell.textContent === text) return;
  cell.replaceChildren(...amountParts(text));
}
