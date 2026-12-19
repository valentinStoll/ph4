/**
 * A work-plan step whose wording follows the amount ("andere menge"), not
 * only its grams (Valentin, 2026-12-19: the ciabatta is divided into as many
 * pieces as the amount gives; at one piece it is not divided). The recipe
 * writes the 1× wording as `text` / `pdf` and the others per factor as
 * `textByFactor` / `pdfByFactor`; a factor without an entry keeps the 1×
 * wording. Shared by the work plan, the PDF sheet and the step drawings.
 */
import { SCALE_FACTORS } from './scaling';

export interface StepWordings {
  text: string;
  pdf?: string;
  textByFactor?: Record<string, string>;
  pdfByFactor?: Record<string, string>;
}

/** The step text at a factor. */
export function stepTextAt(step: StepWordings, factor: number): string {
  return step.textByFactor?.[String(factor)] ?? step.text;
}

/** The step's own PDF wording at a factor, if it has one. */
export function stepPdfAt(step: StepWordings, factor: number): string | undefined {
  return step.pdfByFactor?.[String(factor)] ?? step.pdf;
}

export interface StepVersion {
  /** The factors that share this wording ("0.5", "0.75"), as in `data-factors`. */
  factors: string[];
  text: string;
}

/**
 * The different wordings of a step with their factors, in the order of the
 * factors. One entry (all factors) for a step that reads the same at every amount.
 */
export function stepVersions(step: StepWordings): StepVersion[] {
  const versions: StepVersion[] = [];
  for (const factor of SCALE_FACTORS) {
    const text = stepTextAt(step, factor);
    const same = versions.find((version) => version.text === text);
    if (same) same.factors.push(String(factor));
    else versions.push({ factors: [String(factor)], text });
  }
  return versions;
}

/**
 * Whether a note that belongs to some amounts only (`noteFactors` of a step,
 * `factors` of a schedule note) shows at a factor. A note without the list
 * shows at every amount.
 */
export function noteShowsAt(factors: number[] | undefined, factor: number): boolean {
  return !factors || factors.includes(factor);
}
