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
import { noteShowsAt, stepTextAt } from './stepVersions';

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

/**
 * Work-step drawings (src/components/step-graphics/, built in 2026-12-20,
 * StepGraphics.astro): the sequences of frames that show a move of the hands.
 * They stand under the text of their step, at every width.
 *
 * - stretch-fold (01, "Dehnen"): at the step that says "Dehnen" (the fold
 *   steps say "Dehnen und Falten", the toast "eine Runde Dehnen"). `pulls` is
 *   the number the drawing may name ("insgesamt 4×"): only where the step
 *   says "pro Runde 4 Züge". `total` is the line under the drawing where the
 *   step names no pulls (Focaccia, Ciabatta; Valentin, 2026-12-20: "4–5× von
 *   allen Seiten"). It is his own wording from the order, not a word of the
 *   step, so the build does not look for it in the step text.
 *   TODO(valentin): draft; the work-plan rebuild renders it (StepGraphics
 *   does not yet).
 * - roll-up (03) and bench-tension (08, shown as 03b): at the shaping step
 *   that says "falten, aufrollen" and "auf der unbemehlten Fläche zu dir
 *   ziehen, bis die Oberfläche straff ist". The Saatenbrot says it too since
 *   2026-12-20.
 * - stitch (04, "Vernähen"): at the step that says "Naht vernähen" (the
 *   shaping step of the loaves, the basket step of the Saatenbrot).
 * - kneader (09, the stand mixer of the equipment): at the toast's step that
 *   says "kneten".
 * - basket-to-pot (05) and bake (06): at the step that turns the loaf out,
 *   cuts it and bakes it in the pot with and without the lid. 06 reads its
 *   times from that step itself and stops the build if they are not there.
 *
 * - coil-fold (02, "Falten (Coil Folds)"): after 01 at every fold step whose
 *   margin note says "coil folds" (Valentin, 2026-12-20: the sentence "Meistens
 *   ist die erste Runde nur Dehnen, danach mache ich Coil Folds …" is a
 *   handwritten note, no longer step text). Not at the toast, which is only
 *   stretched once.
 *
 * A step "says" a word when its text at that amount has it, or one of its
 * margin notes that shows at that amount (notes are lowercase, so they are
 * compared without case). 07 "Starter füttern" stands on the starter page.
 *
 * stitch (04) and kneader (09) are registered for the work-plan rebuild;
 * StepGraphics.astro does not render them yet, so `stepGraphicsOf` leaves
 * them out unless asked (`withPending`), and no step gets an empty row.
 */
export type StepGraphic =
  | { kind: 'stretch-fold'; pulls?: '4'; total?: string }
  | { kind: 'coil-fold' }
  | { kind: 'roll-up' }
  | { kind: 'bench-tension' }
  | { kind: 'stitch' }
  | { kind: 'kneader' }
  | { kind: 'basket-to-pot' }
  | { kind: 'bake' };

/** Kinds the work-plan rebuild renders; StepGraphics.astro does not yet. */
export const PENDING_GRAPHIC_KINDS: ReadonlySet<StepGraphic['kind']> = new Set([
  'stitch',
  'kneader',
]);

/** What the step text must say, word for word, for a work-step drawing to stand at it. */
function saidByGraphic(graphic: StepGraphic): string[] {
  switch (graphic.kind) {
    case 'stretch-fold':
      return ['Dehnen', ...(graphic.pulls ? [`pro Runde ${graphic.pulls} Züge`] : [])];
    case 'coil-fold':
      return ['Coil Folds'];
    case 'roll-up':
      return ['falten, aufrollen'];
    case 'bench-tension':
      return ['auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist'];
    case 'stitch':
      return ['Naht vernähen'];
    case 'kneader':
      return ['kneten'];
    case 'basket-to-pot':
      return ['stürzen', 'einschneiden', 'mit Deckel'];
    case 'bake':
      return ['min mit Deckel bei', 'min ohne Deckel bei'];
  }
}

/** One round of four pulls, as the loaf recipes say it ("pro Runde 4 Züge"). */
const STRETCH_FOLD_4: StepGraphic = { kind: 'stretch-fold', pulls: '4' };
/** The step names the rounds only, not the pulls of a round. */
const STRETCH_FOLD: StepGraphic = { kind: 'stretch-fold' };
/** Focaccia and Ciabatta: the line under 01 in Valentin's words (TODO(valentin): draft). */
const STRETCH_FOLD_ALL_SIDES: StepGraphic = {
  kind: 'stretch-fold',
  total: '4–5× von allen Seiten',
};
/** Drawing 02, after 01 at the fold steps that say "Coil Folds". */
const COIL_FOLD: StepGraphic = { kind: 'coil-fold' };
const SHAPING: StepGraphic[] = [{ kind: 'roll-up' }, { kind: 'bench-tension' }];
/** Drawing 04, after the loaf lies seam up in the basket. */
const STITCH: StepGraphic = { kind: 'stitch' };
/** Drawing 09, the stand mixer of the equipment (toast). */
const KNEADER: StepGraphic = { kind: 'kneader' };
const INTO_THE_POT: StepGraphic[] = [{ kind: 'basket-to-pot' }, { kind: 'bake' }];

/** Recipe code → plan id → step number → work-step drawings (in the order shown). */
const STEP_GRAPHICS: Record<string, Record<string, Record<string, StepGraphic[]>>> = {
  'BR-01': {
    nacht: { '060': [STRETCH_FOLD_4, COIL_FOLD], '070': [...SHAPING, STITCH], '090': INTO_THE_POT },
    tag: {
      '050': [STRETCH_FOLD_4, COIL_FOLD],
      '060': [...SHAPING, STITCH],
      '090': INTO_THE_POT,
    },
  },
  'BR-02': {
    nacht: { '060': [STRETCH_FOLD_4, COIL_FOLD], '070': [...SHAPING, STITCH], '090': INTO_THE_POT },
    tag: {
      '050': [STRETCH_FOLD_4, COIL_FOLD],
      '060': [...SHAPING, STITCH],
      '090': INTO_THE_POT,
    },
  },
  'BR-03': {
    nacht: { '060': [STRETCH_FOLD_4, COIL_FOLD], '070': [...SHAPING, STITCH], '090': INTO_THE_POT },
    tag: {
      '050': [STRETCH_FOLD_4, COIL_FOLD],
      '060': [...SHAPING, STITCH],
      '090': INTO_THE_POT,
    },
  },
  // The Saatenbrot is stitched at the next step, in the basket with its seeds.
  'BR-04': {
    nacht: {
      '070': [STRETCH_FOLD_4, COIL_FOLD],
      '080': SHAPING,
      '090': [STITCH],
      '110': INTO_THE_POT,
    },
    tag: {
      '060': [STRETCH_FOLD_4, COIL_FOLD],
      '070': SHAPING,
      '080': [STITCH],
      '110': INTO_THE_POT,
    },
  },
  // The toast: kneaded in the machine, then one round of Dehnen, no Coil Folds.
  'BR-05': {
    nacht: { '050': [KNEADER], '060': [STRETCH_FOLD] },
    tag: { '040': [KNEADER], '050': [STRETCH_FOLD] },
  },
  'BR-06': {
    nacht: { '040': [STRETCH_FOLD_ALL_SIDES, COIL_FOLD] },
    tag: { '030': [STRETCH_FOLD_ALL_SIDES, COIL_FOLD] },
  },
  'BR-07': {
    nacht: { '060': [STRETCH_FOLD_ALL_SIDES, COIL_FOLD] },
    tag: { '050': [STRETCH_FOLD_ALL_SIDES, COIL_FOLD] },
  },
  'BR-08': {
    nacht: { '060': [STRETCH_FOLD, COIL_FOLD] },
    tag: { '050': [STRETCH_FOLD, COIL_FOLD] },
  },
};

type PlanStep = RecipePlan['steps'][number];

/** Whether a step says a word at an amount: in its text, or in a margin note shown there. */
function stepSays(step: PlanStep, factor: number, said: string): boolean {
  if (plain(stepTextAt(step, factor)).includes(said)) return true;
  const notes = [
    ...(step.note && noteShowsAt(step.noteFactors, factor) ? [step.note] : []),
    ...(step.extraNote ? [step.extraNote.text] : []),
  ];
  return notes.some((note) => plain(note).toLowerCase().includes(said.toLowerCase()));
}

/**
 * Step number → work-step drawings for one plan of a recipe. Stops the build
 * when an entry names a step that does not exist or something its text does
 * not say (at any amount), or a bake drawing at a step that is not the bake.
 * The kinds StepGraphics.astro does not render yet (PENDING_GRAPHIC_KINDS)
 * are checked too, but returned only `withPending`.
 */
export function stepGraphicsOf(
  recipeCode: string,
  plan: RecipePlan,
  { withPending = false }: { withPending?: boolean } = {},
): Record<string, StepGraphic[]> {
  const graphics = STEP_GRAPHICS[recipeCode]?.[plan.id] ?? {};
  for (const [number, atStep] of Object.entries(graphics)) {
    const step = plan.steps[Number(number) / 10 - 1];
    for (const graphic of atStep) {
      for (const factor of SCALE_FACTORS) {
        const missing = step
          ? saidByGraphic(graphic).find((said) => !stepSays(step, factor, said))
          : '';
        if (!step || missing !== undefined) {
          throw new Error(
            `stepGraphics (src/lib/stepDrawings.ts): ${recipeCode}, plan "${plan.id}", step ${number} at ${factor}× does not say "${missing}"`,
          );
        }
      }
      if (graphic.kind === 'bake' && !step.bake) {
        throw new Error(
          `stepGraphics: ${recipeCode}, plan "${plan.id}", step ${number} is not the bake step`,
        );
      }
    }
  }
  if (withPending) return graphics;
  return Object.fromEntries(
    Object.entries(graphics)
      .map(([number, atStep]) => [
        number,
        atStep.filter((graphic) => !PENDING_GRAPHIC_KINDS.has(graphic.kind)),
      ])
      .filter(([, atStep]) => atStep.length > 0),
  );
}
