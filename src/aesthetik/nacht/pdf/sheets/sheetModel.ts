/**
 * Everything a sheet variant of the night round prints, taken from the recipe
 * exactly as the real print page does (src/pages/pdf/[sheet].astro): the same
 * amounts, the same scaled sheet lines, the same bake-time hint, the same
 * yield and basket words. Nothing is worded here.
 */
import { BAKE_TIME_HINTS, SITE_NOTES } from '../../../../content/site';
import { bakersFields, type BakersField } from '../../../../lib/bakersFields';
import { BREAD_KINDS, type BreadKind } from '../../../../lib/breadDrawings';
import { stripTodoMarker } from '../../../../lib/draftText';
import { SHEET_PART_SEPARATOR, deriveSheetLines } from '../../../../lib/pdfLines';
import {
  formatRevisionStamp,
  formatRevisionStampShort,
  recipeRevisionDate,
} from '../../../../lib/recipeStand';
import type { RecipeEntry, RecipeSchedule } from '../../../../lib/recipes';
import {
  formatAmount,
  formatBasket,
  formatNumber,
  formatYield,
  scaleAmount,
  scaleStepText,
  type ScaleFactor,
} from '../../../../lib/scaling';
import { exampleTimeAt, notesInTimeOrder, scheduleSpan } from '../../../../lib/schedule';
import { noteShowsAt } from '../../../../lib/stepVersions';
import { glueHyphens, glueUnits } from '../../../../lib/typography';

export interface SheetPart {
  /** "01", "02", as in the parts list of the recipe page. */
  position: string;
  name: string;
  amount: string;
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
}

export interface SheetTime {
  clock: string;
  day: string;
  text: string;
}

export interface SheetModel {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  /** Name of the flour variant, only where the recipe has several. */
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
  /** The hand steps of the example schedule with their example clock times. */
  times: SheetTime[];
  /** Example clock time at which the bread is done. */
  doneAt: SheetTime;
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
  const bakeHint = factorHint && stripTodoMarker(factorHint).replace('backzeit ', '');
  const lines = deriveSheetLines(plan.steps, factor);

  const steps = plan.steps.map((step, index): SheetStep => {
    const line = lines[index];
    const text = scaleStepText(line.text, factor);
    const withHint =
      bakeHint && step.bake && !text.includes('TODO(valentin)')
        ? `${text}${SHEET_PART_SEPARATOR}${bakeHint}, schätzung`
        : text;
    return {
      phase: line.part,
      opensPhase: index === 0 || lines[index - 1].part !== line.part,
      number: String((index + 1) * 10).padStart(3, '0'),
      parts: withHint.split(SHEET_PART_SEPARATOR).map((part) => glueUnits(part)),
      duration: line.duration && glueUnits(line.duration),
      bake: Boolean(step.bake),
      note: step.note && noteShowsAt(step.noteFactors, factor) ? step.note : undefined,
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

  const { schedule } = plan;
  const revision = recipeRevisionDate(entry);
  const timeAt = (hour: number, text: string): SheetTime => ({
    ...exampleTimeAt(schedule, hour),
    text,
  });

  return {
    slug: entry.id,
    code: recipe.code,
    title: recipe.title,
    subtitle: recipe.subtitle,
    variant: recipe.variants.length > 1 ? variant.label : undefined,
    breadKind: BREAD_KINDS[recipe.code],
    dimension: dimension && glueUnits(dimension),
    parts: variant.ingredients.map((ingredient, index) => ({
      position: String(index + 1).padStart(2, '0'),
      name: glueHyphens(ingredient.name),
      amount: formatAmount(
        ingredient.fixed
          ? ingredient.amount
          : scaleAmount(ingredient.amount, ingredient.unit, factor),
        ingredient.unit,
      ),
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
    schedule,
    times: notesInTimeOrder(schedule.notes)
      .filter((note) => noteShowsAt(note.factors, factor))
      .map((note) => timeAt(note.at, note.text)),
    doneAt: timeAt(scheduleSpan(schedule).end, 'genießen'),
  };
}
