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
 * - cut: how the cut is set, "1 cm", at the step that names it. Only the
 *   breads that are cut: BR-01 to BR-04. Since 2026-12-20 it is no picture of
 *   its own: it is the frame of drawing 05 after "einschneiden" and before
 *   the lid goes on (`stepPicturesOf` hands the measure to 05), because the
 *   step says "stürzen, leicht bemehlen und … einschneiden" and then the lid.
 * - rise: at the Stockgare the dough in the bowl, risen to the goal of this
 *   bread ("+50 %"), the dough at the start dashed. A recipe that names no
 *   goal has no such drawing. Since Valentin's text pass (2026-12-22) every
 *   recipe names one (Weizenroggenbrot +40 %, Focaccia +40 % / +70 %).
 *
 * Toast, Focaccia and Ciabatta are not cut (Valentin, 2026-12-19, Einbau 24);
 * they show how they are shaped:
 * - rolls (BR-05): three pieces, each a strip, rolled up tight, seam down in the tin.
 * - tin-rise (BR-05): the dough rising in the tin in section, from the start
 *   to 1–2 cm below the rim, with the three light domes of the three rolls.
 * - dimples (BR-06): the tin from above with evenly spread dimples.
 * - dimple-section (BR-06): one dimple in section, in two frames: the finger
 *   down to the bottom, then the dough a little sprung back.
 * - divide (BR-07): two frames: the dough cut with the dough card, then the
 *   pieces upright side by side on the baking paper, with a gap. The number
 *   of pieces follows the amount (Valentin, 2026-12-19: 0,5× and 0,75× one
 *   piece, not divided; 1× two; 1,5× three; 2× four); the step text of each
 *   factor must say that number (src/lib/stepVersions.ts).
 *
 * Since 2026-12-20 each of the five has its words in the dark strip under its
 * frame (StepDrawings.astro, `FRAME_CAPTIONS`); `saidBy` names the words of
 * the step they follow.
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
const TIN_RISE: StepDrawing = { kind: 'tin-rise', measure: '1–2 cm' };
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
      // The measure, and the words of its caption ("1 cm tief, schräg").
      return [drawing.measure, 'tief', 'schräg'];
    case 'tin-rise':
      // The measure, and the word of its caption ("1–2 cm luft zum rand").
      return [drawing.measure, 'Rand'];
    case 'rise':
      // The goal, and the words of its caption ("bis +50 % volumen").
      return [drawing.goal, 'bis', 'Volumen'];
    case 'rolls':
      return ['in 3 gleich schwere Stücke teilen', 'eng aufrollen', 'mit der Naht nach unten'];
    case 'dimples':
      // With the words of its caption ("mit geölten fingern").
      return ['Mit geölten Fingern Dellen in den Teig drücken'];
    case 'dimple-section':
      return ['Dellen in den Teig drücken'];
    case 'divide': {
      // The captions of its two frames: "in 2 streifen", "auf backpapier heben".
      // One piece (Valentin's text pass, 2026-12-22): the step only lifts it.
      const pieces = drawing.piecesByFactor[String(factor)];
      return pieces === 1
        ? ['Auf Backpapier heben']
        : [`In ${pieces} Streifen teilen`, 'auf Backpapier heben'];
    }
  }
}

/** Recipe code → plan id → step number → drawings (in the order shown). */
// Step numbers after Valentin's text pass (2026-12-22): every plan starts
// with the evening feed (010), the 30 min rests after starter and salt are gone.
const STEP_DRAWINGS: Record<string, Record<string, Record<string, StepDrawing[]>>> = {
  'BR-01': {
    nacht: { '060': [rise('+50 %')], '090': [LOAF_CUT] },
    tag: { '060': [rise('+50 %')], '100': [LOAF_CUT] },
  },
  'BR-02': {
    nacht: { '060': [rise('+30–40 %')], '090': [LOAF_CUT] },
    tag: { '060': [rise('+30–40 %')], '100': [LOAF_CUT] },
  },
  'BR-03': {
    nacht: { '060': [rise('+40 %')], '090': [LOAF_CUT] },
    tag: { '060': [rise('+40 %')], '100': [LOAF_CUT] },
  },
  'BR-04': {
    nacht: { '070': [rise('+30–40 %')], '110': [LOAF_CUT] },
    tag: { '070': [rise('+30–40 %')], '120': [LOAF_CUT] },
  },
  'BR-05': {
    // Toast overnight without the eve feeding (Valentin, 2026-12-23): one step fewer.
    nacht: { '060': [rise('+50 %')], '070': [ROLLS], '090': [TIN_RISE] },
    tag: { '070': [rise('+50 %')], '080': [ROLLS], '090': [TIN_RISE] },
  },
  'BR-06': {
    nacht: { '060': [rise('+40 %')], '090': DIMPLES },
    tag: { '060': [rise('+70 %')], '080': DIMPLES },
  },
  'BR-07': {
    nacht: { '060': [rise('+40 %')], '090': [DIVIDE] },
    tag: { '060': [rise('+70 %')], '070': [DIVIDE] },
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
 * StepCarousel.astro): the sequences of frames that show a move of the hands.
 * They stand beside the text of their step, one frame at a time.
 *
 * - stretch-fold (01, "Dehnen"): at the step that says "Dehnen" (the fold
 *   steps say "Dehnen und Falten", the toast "eine Runde Dehnen"). The
 *   drawing names no number of pulls any more (Valentin, 2026-12-20: lines
 *   like "schüssel ¼ drehen, insgesamt 4×" go from the box), so the build
 *   does not look for "pro Runde 4 Züge" in the step either.
 * - roll-up (03) and bench-tension (08, shown as 03b): at the shaping step
 *   that says "falten, aufrollen" and "auf der unbemehlten Fläche zu dir
 *   ziehen, bis die Oberfläche straff ist". The Saatenbrot says it too since
 *   2026-12-20.
 * - stitch (04, "Vernähen"): at the step that says "im Wechsel von links und
 *   von rechts über die Naht ziehen" (the shaping step of the loaves, the
 *   basket step of the Saatenbrot; Valentin, 2026-12-20: the sentence does
 *   not say "die Naht vernähen", so the build looks for the move itself).
 * - kneader (09, the stand mixer of the equipment): at the toast's step that
 *   says "kneten".
 * - basket-to-pot (05) and bake (06): at the step that turns the loaf out,
 *   cuts it and bakes it in the pot with and without the lid. 05 shows how
 *   the cut is set as its fourth frame (see "cut" above). 06 reads its
 *   times from that step itself and stops the build if they are not there.
 *
 * - coil-fold (02, "Falten (Coil Folds)"): after 01 at every fold step whose
 *   margin note says "coil folds" (Valentin, 2026-12-20: the sentence "Meistens
 *   ist die erste Runde nur Dehnen, danach mache ich Coil Folds …" is a
 *   handwritten note, no longer step text). Not at the toast, which is only
 *   stretched once.
 *
 * - seed-crust (10, "Saatenkruste") and poke-test (11, "Fingerprobe"): new
 *   with Valentin's text pass (2026-12-22, orders 5 and 6). They are not
 *   listed per step: they stand at every step that says their words
 *   (`SAID_GRAPHICS`), so a plan that gains or loses a step keeps them. The
 *   seed crust at the Saatenbrot's step that wets the loaf, presses it into
 *   the linseed and lays it seed side down in the basket (before "Vernähen");
 *   the finger test at the "Stückgare im Gärkorb" that names it (the day
 *   plans of the loaves; the fridge plans do not name it, and a cold dough
 *   springs back fast whatever its proof).
 *
 * A step "says" a word when its text at that amount has it, or one of its
 * margin notes that shows at that amount (notes are lowercase, so they are
 * compared without case). 07 "Starter füttern" stands on the starter page.
 *
 * Work-plan rebuild (Valentin, 2026-12-20, order point 4): drawings and
 * work-step drawings of a step are ONE row of pictures (`stepPicturesOf`,
 * StepCarousel.astro): one frame shows at a time beside the step text. The
 * drawings themselves are the same for every bread; temperatures and times
 * belong to the work plan and are given per bread (`bake` with `phases`).
 *
 * - bake at a bread that is not a loaf in the pot (toast, focaccia, ciabatta,
 *   baguette): drawing 06 with the temperatures and times of that bread and
 *   its vessel: the loaf tin of the equipment sheet (toast), the pot without
 *   its lid with the focaccia in it (Valentin's text pass, 2026-12-22: he
 *   bakes it in the pot; shared-pot.ts), the tray of the ciabatta in section
 *   (shared-tray.ts, Valentin, 2026-12-20: "Blech-Zeichnung ja"), or none
 *   where no drawing of the vessel exists (the baguette, not published).
 *   Every number and word of such a phase is checked against the step text
 *   (`said`).
 */
export type StepGraphic =
  | { kind: 'stretch-fold' }
  | { kind: 'coil-fold' }
  | { kind: 'roll-up' }
  | { kind: 'bench-tension' }
  | { kind: 'stitch' }
  | { kind: 'seed-crust' }
  | { kind: 'poke-test' }
  | { kind: 'kneader' }
  /** `cutMeasure`: the measure of the cut of this step, set by `stepPicturesOf`. */
  | { kind: 'basket-to-pot'; cutMeasure?: string }
  | { kind: 'bake'; oven?: OvenBake };

/** One state of a bake that is not in the pot: what stands above and below the vessel. */
export interface OvenPhase {
  /** "200", without the unit. */
  degrees: string;
  /** "35–40", without the unit. */
  minutes: string;
  /** The word after the time ("mit deckel"), as the step says it. */
  label: string;
  /** The tray only: with the dish of water and its steam, or without. */
  steam?: boolean;
}

/** A bake outside the pot: the vessel drawn (if a drawing of it exists) and its phases. */
export interface OvenBake {
  vessel: 'loaf-tin' | 'focaccia-pot' | 'tray' | 'none';
  phases: OvenPhase[];
  /** What the bake step must say, word for word, for these phases to stand. */
  said: string[];
}

/** What the step text must say, word for word, for a work-step drawing to stand at it. */
function saidByGraphic(graphic: StepGraphic): string[] {
  switch (graphic.kind) {
    case 'stretch-fold':
      return ['Dehnen'];
    case 'coil-fold':
      return ['Coil Folds'];
    case 'roll-up':
      return ['falten, aufrollen'];
    case 'bench-tension':
      return ['auf der unbemehlten Fläche zu dir ziehen, bis die Oberfläche straff ist'];
    case 'stitch':
      // The caption sentence, not the word "vernähen".
      return ['im Wechsel von links und von rechts über die Naht ziehen'];
    case 'seed-crust':
      // The three frames: "oben anfeuchten", "in die leinsamen drücken", "saatenseite nach unten".
      return [
        'oben kurz anfeuchten',
        'in eine Schüssel mit Leinsamen drücken',
        'mit der Saatenseite nach unten in den Gärkorb legen',
      ];
    case 'poke-test':
      // The basket of frame 1 and the reading of the frame "genau richtig".
      return ['Stückgare im Gärkorb', 'Fingerprobe', 'langsam zurückfedert'];
    case 'kneader':
      return ['kneten'];
    case 'basket-to-pot':
      return ['stürzen', 'einschneiden', 'mit Deckel'];
    case 'bake':
      return graphic.oven?.said ?? ['min mit Deckel bei', 'min ohne Deckel bei'];
  }
}

/** Drawing 01, at every step that says "Dehnen". */
const STRETCH_FOLD: StepGraphic = { kind: 'stretch-fold' };
/** Drawing 02, after 01 at the fold steps that say "Coil Folds". */
const COIL_FOLD: StepGraphic = { kind: 'coil-fold' };
const SHAPING: StepGraphic[] = [{ kind: 'roll-up' }, { kind: 'bench-tension' }];
/** Drawing 04, after the loaf lies seam up in the basket. */
const STITCH: StepGraphic = { kind: 'stitch' };
/**
 * Drawings 10 and 11: at every step that says their words, at every amount
 * (no step numbers to keep in step with the plans).
 */
const SAID_GRAPHICS: StepGraphic[] = [{ kind: 'seed-crust' }, { kind: 'poke-test' }];
/** Drawing 09, the stand mixer of the equipment (toast). */
const KNEADER: StepGraphic = { kind: 'kneader' };
const INTO_THE_POT: StepGraphic[] = [{ kind: 'basket-to-pot' }, { kind: 'bake' }];
/**
 * The bakes outside the pot. Numbers and words are those of the bake step
 * (`said` is checked by the build). The words after the time are approved
 * (Valentin, 2026-12-23, docs/entwurfsmarken-liste.md item 38).
 */
// Valentin's text pass (2026-12-22): the bake time of the toast and the
// focaccia stands in the duration column only; the build finds it there
// (`minutesSaid`).
const BAKE_TOAST: StepGraphic = {
  kind: 'bake',
  oven: {
    vessel: 'loaf-tin',
    phases: [{ degrees: '200', minutes: '35–40', label: 'mit deckel' }],
    said: ['Den Toast mit Deckel bei 200 °C backen'],
  },
};
const BAKE_FOCACCIA: StepGraphic = {
  kind: 'bake',
  oven: {
    // Valentin's text pass (2026-12-22): the focaccia is baked in the pot,
    // without the lid (the steps before say "Topf", this one "ohne Deckel").
    vessel: 'focaccia-pot',
    phases: [{ degrees: '220', minutes: '25–30', label: 'unterste schiene' }],
    said: ['Auf der untersten Schiene ohne Deckel bei 220 °C backen'],
  },
};
const BAKE_CIABATTA: StepGraphic = {
  kind: 'bake',
  oven: {
    vessel: 'tray',
    phases: [
      { degrees: '240', minutes: '10', label: 'mit dampf', steam: true },
      { degrees: '240', minutes: '10–15', label: 'fertig backen', steam: false },
    ],
    // What the drawing shows is said too: the tray, the dish of water, and that it goes out.
    said: [
      'auf 240 °C vorheizen',
      'aufs heiße Blech setzen',
      'einer Schale Wasser',
      '10 min mit Dampf backen',
      'die Wasserschale herausnehmen',
      '10–15 min fertig backen',
    ],
  },
};
const BAKE_BAGUETTE: StepGraphic = {
  kind: 'bake',
  oven: {
    vessel: 'none',
    phases: [
      { degrees: '250', minutes: '10', label: 'mit dampf' },
      { degrees: '230', minutes: '12', label: 'fertig backen' },
    ],
    said: [
      'auf 250 °C vorheizen',
      '10 min mit Dampf backen',
      'bei 230 °C etwa 12 min fertig backen',
    ],
  },
};

/** Recipe code → plan id → step number → work-step drawings (in the order shown). */
const STEP_GRAPHICS: Record<string, Record<string, Record<string, StepGraphic[]>>> = {
  'BR-01': {
    nacht: { '060': [STRETCH_FOLD, COIL_FOLD], '070': [...SHAPING, STITCH], '090': INTO_THE_POT },
    tag: {
      '060': [STRETCH_FOLD, COIL_FOLD],
      '070': [...SHAPING, STITCH],
      '100': INTO_THE_POT,
    },
  },
  'BR-02': {
    nacht: { '060': [STRETCH_FOLD, COIL_FOLD], '070': [...SHAPING, STITCH], '090': INTO_THE_POT },
    tag: {
      '060': [STRETCH_FOLD, COIL_FOLD],
      '070': [...SHAPING, STITCH],
      '100': INTO_THE_POT,
    },
  },
  'BR-03': {
    nacht: { '060': [STRETCH_FOLD, COIL_FOLD], '070': [...SHAPING, STITCH], '090': INTO_THE_POT },
    tag: {
      '060': [STRETCH_FOLD, COIL_FOLD],
      '070': [...SHAPING, STITCH],
      '100': INTO_THE_POT,
    },
  },
  // The Saatenbrot is stitched at the next step, in the basket with its seeds.
  'BR-04': {
    nacht: {
      '070': [STRETCH_FOLD, COIL_FOLD],
      '080': SHAPING,
      '090': [STITCH],
      '110': INTO_THE_POT,
    },
    tag: {
      '070': [STRETCH_FOLD, COIL_FOLD],
      '080': SHAPING,
      '090': [STITCH],
      '120': INTO_THE_POT,
    },
  },
  // The toast: kneaded in the machine, then one round of Dehnen, no Coil Folds.
  'BR-05': {
    nacht: { '050': [KNEADER], '060': [STRETCH_FOLD], '100': [BAKE_TOAST] },
    tag: { '060': [KNEADER], '070': [STRETCH_FOLD], '100': [BAKE_TOAST] },
  },
  'BR-06': {
    nacht: { '060': [STRETCH_FOLD, COIL_FOLD], '090': [BAKE_FOCACCIA] },
    tag: { '060': [STRETCH_FOLD, COIL_FOLD], '080': [BAKE_FOCACCIA] },
  },
  'BR-07': {
    nacht: { '060': [STRETCH_FOLD, COIL_FOLD], '100': [BAKE_CIABATTA] },
    tag: { '060': [STRETCH_FOLD, COIL_FOLD], '080': [BAKE_CIABATTA] },
  },
  'BR-08': {
    nacht: { '060': [STRETCH_FOLD, COIL_FOLD], '110': [BAKE_BAGUETTE] },
    tag: { '050': [STRETCH_FOLD, COIL_FOLD], '090': [BAKE_BAGUETTE] },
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
 */
export function stepGraphicsOf(
  recipeCode: string,
  plan: RecipePlan,
): Record<string, StepGraphic[]> {
  const graphics = { ...(STEP_GRAPHICS[recipeCode]?.[plan.id] ?? {}) };
  // Drawings 10 and 11 join the listed ones wherever a step says their words.
  plan.steps.forEach((step, index) => {
    const said = SAID_GRAPHICS.filter((graphic) =>
      SCALE_FACTORS.every((factor) =>
        saidByGraphic(graphic).every((words) => stepSays(step, factor, words)),
      ),
    );
    const number = String((index + 1) * 10).padStart(3, '0');
    if (said.length > 0) graphics[number] = [...(graphics[number] ?? []), ...said];
  });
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
      // The minutes of every oven phase: in the step text or as its duration.
      const unsaid =
        graphic.kind === 'bake' && graphic.oven
          ? graphic.oven.phases.find(
              ({ minutes }) =>
                step.duration !== `${minutes} min` &&
                SCALE_FACTORS.some((factor) => !stepSays(step, factor, `${minutes} min`)),
            )
          : undefined;
      if (unsaid) {
        throw new Error(
          `stepGraphics: ${recipeCode}, plan "${plan.id}", step ${number} says "${unsaid.minutes} min" neither in its text nor as its duration`,
        );
      }
      if (graphic.kind === 'bake' && !step.bake) {
        throw new Error(
          `stepGraphics: ${recipeCode}, plan "${plan.id}", step ${number} is not the bake step`,
        );
      }
    }
  }
  return graphics;
}

/**
 * The pictures of a step (work-plan rebuild, Valentin, 2026-12-20): the small
 * drawings and the work-step drawings of one step in one row, in the order of
 * the work. StepCarousel.astro shows one frame at a time, with two arrows to
 * step through them; `label` names the move of the hands in the dark strip
 * under the frame.
 */
export type StepPicture = {
  /** The move of the hands ("Dehnen"), shown in the strip under every frame of the picture. */
  label: string;
  /** Number of frames. */
  frames: number;
} & (
  | { from: 'graphic'; graphic: StepGraphic }
  | { from: 'drawing'; drawing: Exclude<StepDrawing, { kind: 'cut' }> }
  /** Drawing 07 "Starter füttern": no step of a recipe (the starter page, the check page). */
  | { from: 'starter-feeding' }
);

/**
 * Drawing 07 as a series (Valentin, 2026-12-20: "Grafik 07 auch als Bildfolge
 * mit Pfeilen"), now on the check page only: the starter page spreads its four
 * frames out side by side (2026-12-22). The label is the title Valentin gave
 * the drawing.
 */
export const STARTER_FEEDING_PICTURE: StepPicture = {
  label: 'Starter füttern',
  frames: 4,
  from: 'starter-feeding',
};

type CutDrawing = Extract<StepDrawing, { kind: 'cut' }>;
/** The small drawings that are pictures of their own (the cut is a frame of 05). */
type ShownDrawing = Exclude<StepDrawing, CutDrawing>;
type PictureKind = StepGraphic['kind'] | ShownDrawing['kind'];

/**
 * Label and number of frames of every kind, in the order of the work at one
 * step. The labels of 01 to 09 are the titles Valentin gave the drawings;
 * 03 and 03b stand here with his short titles "Einrollen" and "Spannen"
 * (2026-12-20). The labels of the small drawings and "Kneten" are approved
 * (Valentin, 2026-12-23, docs/entwurfsmarken-liste.md item 27).
 */
const PICTURES: [PictureKind, { label: string; frames: number }][] = [
  ['kneader', { label: 'Kneten', frames: 1 }],
  ['stretch-fold', { label: 'Dehnen', frames: 3 }],
  ['coil-fold', { label: 'Falten (Coil Folds)', frames: 4 }],
  ['rise', { label: 'Stockgare', frames: 1 }],
  ['roll-up', { label: 'Einrollen', frames: 5 }],
  ['bench-tension', { label: 'Spannen', frames: 5 }],
  // "Saatenkruste" and "Fingerprobe": the names Valentin gave the two drawings in his order (2026-12-22).
  ['seed-crust', { label: 'Saatenkruste', frames: 3 }],
  ['stitch', { label: 'Vernähen', frames: 3 }],
  ['poke-test', { label: 'Fingerprobe', frames: 4 }],
  ['rolls', { label: 'Formen', frames: 1 }],
  ['tin-rise', { label: 'Stückgare', frames: 1 }],
  ['divide', { label: 'Teilen', frames: 2 }],
  ['basket-to-pot', { label: 'Vom Gärkorb in den Topf', frames: 4 }],
  ['dimples', { label: 'Dellen', frames: 1 }],
  ['dimple-section', { label: 'Delle im Schnitt', frames: 2 }],
  ['bake', { label: 'Backen', frames: 2 }],
];
const PICTURE_ORDER = PICTURES.map(([kind]) => kind);
const PICTURE_OF = new Map(PICTURES);

/** Step number → pictures for one plan of a recipe, checked like their two sources. */
export function stepPicturesOf(
  recipeCode: string,
  plan: RecipePlan,
): Record<string, StepPicture[]> {
  const checkedDrawings = stepDrawingsOf(recipeCode, plan);
  const checkedGraphics = stepGraphicsOf(recipeCode, plan);
  // The cut is a frame of drawing 05 at its step, not a picture of its own.
  const drawings: Record<string, ShownDrawing[]> = {};
  const graphics: Record<string, StepGraphic[]> = { ...checkedGraphics };
  for (const [number, atStep] of Object.entries(checkedDrawings)) {
    const cut = atStep.find((drawing): drawing is CutDrawing => drawing.kind === 'cut');
    drawings[number] = atStep.filter((drawing): drawing is ShownDrawing => drawing.kind !== 'cut');
    if (!cut) continue;
    const cutMeasure = cut.measure;
    if (!graphics[number]?.some((graphic) => graphic.kind === 'basket-to-pot')) {
      throw new Error(
        `stepPictures: ${recipeCode}, plan "${plan.id}", step ${number} has a cut but not drawing 05 to show it in`,
      );
    }
    graphics[number] = graphics[number].map((graphic) =>
      graphic.kind === 'basket-to-pot' ? { ...graphic, cutMeasure } : graphic,
    );
  }
  const numbers = [...new Set([...Object.keys(drawings), ...Object.keys(graphics)])].sort();
  return Object.fromEntries(
    numbers.map((number) => {
      const pictures: (StepPicture & { kind: PictureKind })[] = [
        ...(graphics[number] ?? []).map((graphic) => ({
          ...PICTURE_OF.get(graphic.kind)!,
          // The bake outside the pot has as many frames as its phases.
          ...(graphic.kind === 'bake' && graphic.oven
            ? { frames: graphic.oven.phases.length }
            : {}),
          // Drawing 05 with the frame of the cut.
          ...(graphic.kind === 'basket-to-pot' && graphic.cutMeasure ? { frames: 5 } : {}),
          kind: graphic.kind,
          from: 'graphic' as const,
          graphic,
        })),
        ...(drawings[number] ?? []).map((drawing) => ({
          ...PICTURE_OF.get(drawing.kind)!,
          kind: drawing.kind,
          from: 'drawing' as const,
          drawing,
        })),
      ];
      pictures.sort((a, b) => PICTURE_ORDER.indexOf(a.kind) - PICTURE_ORDER.indexOf(b.kind));
      return [number, pictures.map(({ kind: _kind, ...picture }) => picture)];
    }),
  );
}
