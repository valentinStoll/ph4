/**
 * Everything the PDF sheet prints (src/pages/pdf/[sheet].astro, drawing sheet
 * src/components/pdf/DrawingSheet.astro; night round N6-A, Valentin
 * 2026-12-22: "Zeichnungsblatt A übernehmen"), taken from the recipe: the
 * same amounts, scaled sheet lines, bake-time hint, yield and basket words as
 * the recipe page. Nothing is worded here.
 */
import { SHEET_TIPS, isSameTip, tipStepIndex } from '../content/sheetTips';
import { BAKE_TIME_HINTS, SITE_NOTES, isBakeTimeEstimate } from '../content/site';
import { bakersFields, type BakersField } from './bakersFields';
import { BREAD_KINDS, type BreadKind } from './breadDrawings';
import { stripTodoMarker } from './draftText';
import {
  SHEET_PART_SEPARATOR,
  deriveSheetLines,
  splitRingedValues,
  type TextSegment,
} from './pdfLines';
import { formatRevisionStamp, formatRevisionStampShort, recipeRevisionDate } from './recipeStand';
import type { RecipeEntry, RecipeSchedule } from './recipes';
import {
  formatAmount,
  formatBasket,
  formatFixedAmount,
  formatNumber,
  formatYield,
  glueFixedAmount,
  scaleAmount,
  scaleStepText,
  type ScaleFactor,
} from './scaling';
import { noteShowsAt } from './stepVersions';
import { glueHyphens, glueUnits } from './typography';

/**
 * Named variants whose label alone is no bread name get the recipe's word
 * after it on the sheet (Valentin, 2026-12-22: "Toast: »Dinkelvollkorn
 * Toast« oder so, also mit dem Wort Toast"), joined by a hyphen
 * (Valentin, 2026-12-23: "Dinkelvollkorn-Toast"). "Buttertoast" keeps its name.
 */
const SHEET_TITLE_WORDS: Partial<Record<string, string>> = { 'BR-05': 'Toast' };

export interface SheetPart {
  /** "01", "02", as in the parts list of the recipe page. */
  position: string;
  name: string;
  amount: string;
  /** A fixed amount of more words ("1 Handvoll pro Laib", 2×) breaks in its middle. */
  amountBreaks?: true;
}

export interface SheetStep {
  /** Daypart or plan phase, lowercase ("mittags", "tag 2"). */
  phase: string;
  /** True on the first step of a phase. */
  opensPhase: boolean;
  /** Work step number as on the recipe page: "010", "020". */
  number: string;
  /** The sheet line (Valentin's short wording), one entry per " · " part. */
  parts: string[];
  duration?: string;
  bake: boolean;
  /** The hand note of the step, where it shows at this amount. */
  note?: string;
  /**
   * The tip of the sheet (src/content/sheetTips.ts), on the one step it
   * belongs to. A step note with the same words is left out there.
   */
  tip?: string;
}

export interface SheetModel {
  code: string;
  /**
   * The bread's name (Valentin, 2026-12-22: "Auf dem Blatt steht der Name des
   * Brotes, nicht der Überbegriff Weizenbrot"): the variant's name where the
   * recipe has several named variants ("Pain de Campagne"; at BR-05 with the
   * word "Toast", SHEET_TITLE_WORDS), else the title.
   */
  title: string;
  subtitle: string;
  /**
   * The flour variant as a title-block field, only where the variant's label
   * is no bread name but a flour choice (recipes with `variantAxes`, BR-02:
   * "Dunkel mit Weizen + Dinkel"). Named variants are the title instead.
   */
  variant?: string;
  breadKind?: BreadKind;
  /** "ca. 25 × 20 cm, höhe ca. 10 cm"; only at 1× and when the sizes are real. */
  dimension?: string;
  parts: SheetPart[];
  bakers: BakersField[];
  yieldLabel: string;
  basket: string;
  plan: string;
  duration: string;
  /** "12/2026" for the title block, "12/26" for the signature. */
  stand: string;
  signature: string;
  steps: SheetStep[];
  closing: string;
  schedule: RecipeSchedule;
}

export interface SheetChoice {
  entry: RecipeEntry;
  variantId?: string;
  planId?: string;
  factor?: ScaleFactor;
}

export function buildSheetModel({ entry, variantId, planId, factor = 1 }: SheetChoice): SheetModel {
  const recipe = entry.data;
  const variant =
    recipe.variants.find((candidate) => candidate.id === variantId) ?? recipe.variants[0];
  const plan = recipe.plans.find((candidate) => candidate.id === planId) ?? recipe.plans[0];
  const factorHint = recipe.bakeTimeHint ? BAKE_TIME_HINTS[factor] : undefined;
  // Estimates drop the word "backzeit" (the bake step already says it); the 2×
  // hint is whole sentences and keeps it (Valentin, 2026-12-23: the line must
  // read in full "backzeit pro laib wie bei 1×. der zweite laib wartet im
  // kühlschrank.").
  const cleanHint = factorHint && stripTodoMarker(factorHint);
  const bakeHint =
    cleanHint && (isBakeTimeEstimate(cleanHint) ? cleanHint.replace('backzeit ', '') : cleanHint);
  const lines = deriveSheetLines(plan.steps, factor);

  const tip = SHEET_TIPS[recipe.code];
  const tipStep = tipStepIndex(
    recipe.code,
    plan.steps.map((step, index) => ({
      line: lines[index].text,
      text: step.text,
      bake: Boolean(step.bake),
    })),
  );

  const steps = plan.steps.map((step, index): SheetStep => {
    const line = lines[index];
    const text = scaleStepText(line.text, factor);
    const withHint =
      bakeHint && step.bake && !text.includes('TODO(valentin)')
        ? `${text}${SHEET_PART_SEPARATOR}${bakeHint}${isBakeTimeEstimate(bakeHint) ? ', schätzung' : ''}`
        : text;
    return {
      phase: line.part,
      opensPhase: index === 0 || lines[index - 1].part !== line.part,
      number: String((index + 1) * 10).padStart(3, '0'),
      parts: withHint.split(SHEET_PART_SEPARATOR).map((part) => glueUnits(part)),
      duration: line.duration && glueUnits(line.duration),
      bake: Boolean(step.bake),
      note:
        step.note && noteShowsAt(step.noteFactors, factor) && !(tip && isSameTip(step.note, tip))
          ? step.note
          : undefined,
      tip: index === tipStep ? tip : undefined,
    };
  });

  const { loaf } = recipe;
  const approx = loaf.sizeApprox ? 'ca. ' : '';
  const dimension =
    factor === 1 && !loaf.sizePlaceholder
      ? [
          `${loaf.sizeOf ? `${loaf.sizeOf} ` : ''}${approx}${formatNumber(loaf.lengthCm)} × ${formatNumber(loaf.widthCm)} cm`,
          loaf.heightCm && `höhe ${approx}${formatNumber(loaf.heightCm)} cm`,
        ]
          .filter(Boolean)
          .join(', ')
      : undefined;

  const revision = recipeRevisionDate(entry);
  const severalVariants = recipe.variants.length > 1;
  const namedVariants = severalVariants && !recipe.variantAxes;
  const titleWord = SHEET_TITLE_WORDS[recipe.code];
  const variantTitle =
    titleWord && !variant.label.toLowerCase().includes(titleWord.toLowerCase())
      ? `${variant.label}-${titleWord}`
      : variant.label;

  return {
    code: recipe.code,
    title: namedVariants ? variantTitle : recipe.title,
    subtitle: recipe.subtitle,
    variant: severalVariants && !namedVariants ? variant.label : undefined,
    breadKind: BREAD_KINDS[recipe.code],
    dimension: dimension && glueUnits(dimension),
    parts: variant.ingredients.map((ingredient, index) => ({
      position: String(index + 1).padStart(2, '0'),
      name: glueHyphens(ingredient.name),
      amount: ingredient.fixed
        ? glueFixedAmount(formatFixedAmount(ingredient, factor))
        : formatAmount(scaleAmount(ingredient.amount, ingredient.unit, factor), ingredient.unit),
      ...(ingredient.fixed && glueFixedAmount(formatFixedAmount(ingredient, factor)).includes(' ')
        ? { amountBreaks: true as const }
        : {}),
    })),
    bakers: bakersFields(variant.ingredients, factor),
    yieldLabel: formatYield(factor, loaf.yieldLabel, loaf.scaledYields),
    basket: formatBasket(factor, loaf.basket),
    plan: plan.label.toLowerCase(),
    duration: glueUnits(plan.duration),
    stand: formatRevisionStamp(revision),
    signature: formatRevisionStampShort(revision),
    steps,
    closing: SITE_NOTES.closing.toLowerCase(),
    schedule: plan.schedule,
  };
}

/**
 * The parts of every step as text segments, the first percentage of the whole
 * sheet marked `ringed` (the one pen ring of the sheet, src/lib/pdfLines.ts).
 */
export function ringedParts(steps: SheetStep[]): TextSegment[][][] {
  const flat = splitRingedValues(steps.flatMap((step) => step.parts));
  let index = 0;
  return steps.map((step) => step.parts.map(() => flat[index++]));
}
