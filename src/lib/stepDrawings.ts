/**
 * Cut and rise at the work plan (ideas round I-13 b, StepDrawings.astro):
 * which step of which recipe gets a drawing, with which template and which
 * measure. The recipes stay as they are (src/content is not touched).
 *
 * Every number shown in a drawing is written here exactly as it stands in the
 * text of its step. The build checks that (`stepDrawingsOf`): if the
 * measure is not in the step text word for word, the build stops.
 *
 * - cut: the drawing at the step that names a centimetre measure.
 *   BR-01 to BR-04: the loaf in cross-section with the slanted cut, "1 cm".
 *   BR-05: the tin in section, the lid as a dashed line, "1,5–2 cm" to the rim.
 * - rise: at the Stockgare the dough ball before ("start") and after, with
 *   the goal of this bread ("+50 %"). A recipe that names no goal has no
 *   such drawing (Roggenmischbrot, Focaccia): the gap is right.
 *
 * Not drawn: BR-06 Focaccia (its steps name neither a size of the tin nor a
 * goal), BR-07/BR-08 cut (no template for them in docs/ideen/17-auswahl.md).
 */
import type { RecipePlan } from './recipes';

export type CutTemplate = 'loaf' | 'tin';

export type StepDrawing =
  { kind: 'cut'; template: CutTemplate; measure: string } | { kind: 'rise'; goal: string };

const LOAF_CUT: StepDrawing = { kind: 'cut', template: 'loaf', measure: '1 cm' };
const TIN_CUT: StepDrawing = { kind: 'cut', template: 'tin', measure: '1,5–2 cm' };
const rise = (goal: string): StepDrawing => ({ kind: 'rise', goal });

/** Recipe code → plan id → step number → drawing. */
const STEP_DRAWINGS: Record<string, Record<string, Record<string, StepDrawing>>> = {
  'BR-01': {
    nacht: { '060': rise('+50 %'), '090': LOAF_CUT },
    tag: { '050': rise('+50 %'), '090': LOAF_CUT },
  },
  'BR-02': {
    nacht: { '060': rise('+30–40 %'), '090': LOAF_CUT },
    tag: { '050': rise('+30–40 %'), '090': LOAF_CUT },
  },
  'BR-03': {
    nacht: { '090': LOAF_CUT },
    tag: { '090': LOAF_CUT },
  },
  'BR-04': {
    nacht: { '070': rise('+30–40 %'), '110': LOAF_CUT },
    tag: { '060': rise('+30–40 %'), '110': LOAF_CUT },
  },
  'BR-05': {
    nacht: { '060': rise('+50 %'), '090': TIN_CUT },
    tag: { '050': rise('+50 %'), '070': TIN_CUT },
  },
  'BR-07': {
    nacht: { '060': rise('+40 %') },
    tag: { '050': rise('+70 %') },
  },
  'BR-08': {
    nacht: { '060': rise('+40 %') },
    tag: { '050': rise('+50–60 %') },
  },
};

const plain = (text: string) => text.replace(/\s+/g, ' ');

/**
 * Step number → drawing for one plan of a recipe. Stops the build when
 * an entry names a step that does not exist or a measure its text does not say.
 */
export function stepDrawingsOf(recipeCode: string, plan: RecipePlan): Record<string, StepDrawing> {
  const drawings = STEP_DRAWINGS[recipeCode]?.[plan.id] ?? {};
  for (const [number, drawing] of Object.entries(drawings)) {
    const step = plan.steps[Number(number) / 10 - 1];
    const said = drawing.kind === 'cut' ? drawing.measure : drawing.goal;
    if (!step || !plain(step.text).includes(said)) {
      throw new Error(
        `stepDrawings (src/lib/stepDrawings.ts): ${recipeCode}, plan "${plan.id}", step ${number} does not say "${said}"`,
      );
    }
    if (drawing.kind === 'rise' && !/^\+\d+(–\d+)? %$/.test(drawing.goal)) {
      throw new Error(
        `stepDrawings: goal "${drawing.goal}" is not of the form "+50 %" or "+30–40 %"`,
      );
    }
  }
  return drawings;
}

/** "+30–40 %" → [30, 40]; "+50 %" → [50]. */
export function goalPercents(goal: string): number[] {
  return (goal.match(/\d+/g) ?? []).map(Number);
}
