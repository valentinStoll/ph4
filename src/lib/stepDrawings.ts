/**
 * Drawings at the work plan (ideas round I-13 b, StepDrawings.astro): which
 * step of which recipe gets which drawing, with which measure. The recipes
 * stay as they are (src/content is not touched).
 *
 * Every number and every word of the step that a drawing shows is written
 * here exactly as it stands in the text of its step. The build checks that
 * (`stepDrawingsOf`): if it is not in the step text word for word, the build
 * stops.
 *
 * - cut: the loaf in cross-section with the slanted cut, "1 cm", at the step
 *   that names it. Only the breads that are cut: BR-01 to BR-04.
 * - rise: at the Stockgare the dough ball before ("start") and after, with
 *   the goal of this bread ("+50 %"). A recipe that names no goal has no
 *   such drawing (Roggenmischbrot, Focaccia): the gap is right.
 *
 * Toast, Focaccia and Ciabatta are not cut (Valentin, 2026-12-19, Einbau 24);
 * they show how they are shaped:
 * - rolls (BR-05): three pieces, each a strip, rolled up tight, seam down in the tin.
 * - tin-rise (BR-05): the dough rising in the tin in section, from the start
 *   to 1,5–2 cm below the rim, with the three light domes of the three rolls.
 * - dimples (BR-06): the tray from above with evenly spread dimples.
 * - dimple-section (BR-06): one dimple in section, the finger down to the
 *   bottom, the dough a little sprung back afterwards.
 * - divide (BR-07): the dough cut with the dough card, then the pieces
 *   upright side by side on the tray, with a gap. The number of pieces
 *   follows the amount (Valentin, 2026-12-19: 0,5× and 0,75× one piece, not
 *   divided; 1× two; 1,5× three; 2× four); the step text of each factor must
 *   say that number (src/lib/stepVersions.ts).
 */
import type { RecipePlan } from './recipes';
import { SCALE_FACTORS } from './scaling';
import { stepTextAt } from './stepVersions';

export type StepDrawing =
  | { kind: 'cut'; measure: string }
  | { kind: 'rise'; goal: string }
  | { kind: 'rolls' }
  | { kind: 'tin-rise'; measure: string }
  | { kind: 'dimples' }
  | { kind: 'dimple-section' }
  | { kind: 'divide'; piecesByFactor: Record<string, number> };

const LOAF_CUT: StepDrawing = { kind: 'cut', measure: '1 cm' };
const rise = (goal: string): StepDrawing => ({ kind: 'rise', goal });
const ROLLS: StepDrawing = { kind: 'rolls' };
const TIN_RISE: StepDrawing = { kind: 'tin-rise', measure: '1,5–2 cm' };
const DIMPLES: StepDrawing[] = [{ kind: 'dimples' }, { kind: 'dimple-section' }];
/** Ciabatta pieces per amount (Valentin, 2026-12-19). */
const DIVIDE: StepDrawing = {
  kind: 'divide',
  piecesByFactor: { '0.5': 1, '0.75': 1, '1': 2, '1.5': 3, '2': 4 },
};

/** What the step text of a factor must say, word for word, for a drawing to stand at it. */
function saidBy(drawing: StepDrawing, factor: number): string[] {
  switch (drawing.kind) {
    case 'cut':
    case 'tin-rise':
      return [drawing.measure];
    case 'rise':
      return [drawing.goal];
    case 'rolls':
      return ['in 3 gleich schwere Stücke teilen', 'eng aufrollen', 'mit der Naht nach unten'];
    case 'dimples':
    case 'dimple-section':
      return ['Dellen in den Teig drücken'];
    case 'divide': {
      const pieces = drawing.piecesByFactor[String(factor)];
      return [pieces === 1 ? 'Nicht teilen' : `In ${pieces} Streifen teilen`];
    }
  }
}

/** Recipe code → plan id → step number → drawings (in the order shown). */
const STEP_DRAWINGS: Record<string, Record<string, Record<string, StepDrawing[]>>> = {
  'BR-01': {
    nacht: { '060': [rise('+50 %')], '090': [LOAF_CUT] },
    tag: { '050': [rise('+50 %')], '090': [LOAF_CUT] },
  },
  'BR-02': {
    nacht: { '060': [rise('+30–40 %')], '090': [LOAF_CUT] },
    tag: { '050': [rise('+30–40 %')], '090': [LOAF_CUT] },
  },
  'BR-03': {
    nacht: { '090': [LOAF_CUT] },
    tag: { '090': [LOAF_CUT] },
  },
  'BR-04': {
    nacht: { '070': [rise('+30–40 %')], '110': [LOAF_CUT] },
    tag: { '060': [rise('+30–40 %')], '110': [LOAF_CUT] },
  },
  'BR-05': {
    nacht: { '060': [rise('+50 %')], '070': [ROLLS], '090': [TIN_RISE] },
    tag: { '050': [rise('+50 %')], '060': [ROLLS], '070': [TIN_RISE] },
  },
  'BR-06': {
    nacht: { '070': DIMPLES },
    tag: { '050': DIMPLES },
  },
  'BR-07': {
    nacht: { '060': [rise('+40 %')], '090': [DIVIDE] },
    tag: { '050': [rise('+70 %')], '060': [DIVIDE] },
  },
  'BR-08': {
    nacht: { '060': [rise('+40 %')] },
    tag: { '050': [rise('+50–60 %')] },
  },
};

const plain = (text: string) => text.replace(/\s+/g, ' ');

/**
 * Step number → drawings for one plan of a recipe. Stops the build when an
 * entry names a step that does not exist or something its text does not say.
 */
export function stepDrawingsOf(
  recipeCode: string,
  plan: RecipePlan,
): Record<string, StepDrawing[]> {
  const drawings = STEP_DRAWINGS[recipeCode]?.[plan.id] ?? {};
  for (const [number, atStep] of Object.entries(drawings)) {
    const step = plan.steps[Number(number) / 10 - 1];
    for (const drawing of atStep) {
      for (const factor of SCALE_FACTORS) {
        const missing = step
          ? saidBy(drawing, factor).find((said) => !plain(stepTextAt(step, factor)).includes(said))
          : '';
        if (!step || missing !== undefined) {
          throw new Error(
            `stepDrawings (src/lib/stepDrawings.ts): ${recipeCode}, plan "${plan.id}", step ${number} at ${factor}× does not say "${missing}"`,
          );
        }
      }
      if (drawing.kind === 'rise' && !/^\+\d+(–\d+)? %$/.test(drawing.goal)) {
        throw new Error(
          `stepDrawings: goal "${drawing.goal}" is not of the form "+50 %" or "+30–40 %"`,
        );
      }
    }
  }
  return drawings;
}

/** "+30–40 %" → [30, 40]; "+50 %" → [50]. */
export function goalPercents(goal: string): number[] {
  return (goal.match(/\d+/g) ?? []).map(Number);
}
