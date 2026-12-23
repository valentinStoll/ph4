/**
 * Valentin's equipment as one inventory for the tool wall on the home page
 * (N8-01b "Werkzeugwand mit Datenblatt", Valentin 2026-12-22: "als Abschnitt
 * auf der Startseite übernehmen"), built from what the site already says:
 *
 * - pieces, names and measures: the list `equipment` at the answer "Was
 *   brauche ich am Anfang?" (src/content/faq/general.md; until 2026-12-23 at
 *   the question "Welches Equipment benutze ich?", which Valentin took out);
 * - Valentin's words on a piece: the section of the answer "Was brauche ich
 *   am Anfang?" that names it, word for word; the pot rule is his own hand
 *   note on the sheets of pot and roaster (TOOL_HAND_NOTES, 2026-12-23), not
 *   part of the running text;
 * - where a piece is used: the step texts of the recipes, searched for the
 *   word of the piece (first plan of every recipe, step numbers as in the
 *   work plan: 010, 020, …), with Valentin's rule for the pot (2026-12-22:
 *   "Der Topf ist z. B. für alle Laibe gleich, also entweder Ikea oder Le
 *   Creuset. Den kann man auch für Focaccia verwenden, wenn man mag, oder
 *   dort eben ein normales Backblech."): pot and roaster serve the same
 *   loaves. The focaccia is baked in the pot too (Valentin, 2026-12-22
 *   evening: "Ich backe sie tatsächlich im Topf. Man kann sie aber auch in
 *   einer Backform oder auf dem Blech machen."): its vessel line names the
 *   pot first, so pot and roaster list it.
 */
import { answerBlocks, answerSections } from './answerBlocks';
import type { EquipmentKind } from './equipment';
import { getGeneralFaq, getVisibleRecipes } from './recipes';
import { FACTOR_PARAM } from './recipeControls';
import { TOOL_HAND_NOTES, TOOL_WORDS } from '../content/tools';

export interface ToolUse {
  /** Code of the page: "BR-01", "ST-00". */
  code: string;
  /** Short name of the page. */
  name: string;
  /** Address without base. */
  href: string;
  /** Step numbers of the work plan that name the piece. */
  steps: string[];
  /** The piece belongs to the recipe at this amount only (the oval basket: 0.75); the address opens it. */
  amount?: number;
}

export interface ToolWords {
  text: string;
}

export interface Tool {
  /** Inventory number: "EQ-01". */
  code: string;
  kind: EquipmentKind;
  name: string;
  width?: string;
  /** The second plan measure (the toast tin's 12 cm): title block only, not drawn. */
  depth?: string;
  height?: string;
  detail?: string;
  /** Valentin's own sentences on this piece (the running text of its sheet). */
  words: ToolWords[];
  /** His hand note at the foot of the sheet (the pot rule on pot and roaster). */
  handNote?: string;
  uses: ToolUse[];
}

/** Which section of "Was brauche ich am Anfang?" speaks about which piece (paragraph index in the section). */
const WORDS_FROM: Partial<Record<EquipmentKind, { section: string; paragraph: number }>> = {
  'starter-jar': { section: 'Gläser', paragraph: 0 },
  pot: { section: 'Topf', paragraph: 0 },
  'basket-round': { section: 'Gärkorb', paragraph: 0 },
  mixer: { section: 'Rühren und Kneten', paragraph: 1 },
};

/**
 * The word of a piece in a step text. The roaster is the other pot (Valentin's
 * rule). The oval basket is the basket of the 0,75× amount (Valentin,
 * 2026-12-23: "In der Stückliste steht pro Menge nur ein Korb mit Maß, kein
 * 'oder oval'. Bei 0,75× ist es der ovale (25 × 15 × 8 cm), bei 1× der runde
 * (ø 22 cm). Die Form ist egal, es geht um die Größe. Der ovale steht auf der
 * Werkzeugwand deshalb nur für die 0,75×-Menge."): it lists the recipes and
 * steps of the round one, each for that amount (USE_AMOUNT).
 */
const STEP_WORD: Partial<Record<EquipmentKind, RegExp>> = {
  'basket-round': /Gärkorb/,
  'basket-oval': /Gärkorb/,
  pot: /\bTopf\b/,
  roaster: /\bTopf\b/,
  'loaf-tin': /\bForm\b/,
  blade: /einschneiden/,
  // "10 min kneten", not "nie kneten".
  mixer: /\d+ min kneten/,
};

/** Which recipes a piece can belong to at all, by the vessel the recipe names (`loaf.basket`). */
const VESSEL: Partial<Record<EquipmentKind, RegExp>> = {
  'basket-round': /^gärkorb rund/,
  'basket-oval': /^gärkorb rund/,
  'loaf-tin': /^toastform/,
};

/** The one amount a piece belongs to (scaling.ts, BASKET_HINTS); without an entry: every amount. */
const USE_AMOUNT: Partial<Record<EquipmentKind, number>> = {
  'basket-oval': 0.75,
};

/** Pieces a recipe uses without naming them in a step: its vessel line names them (the focaccia, "topf, …"). */
const NAMED_IN_VESSEL: Partial<Record<EquipmentKind, RegExp>> = {
  pot: /^topf\b/,
  roaster: /^topf\b/,
};

export async function getTools(): Promise<Tool[]> {
  const faq = await getGeneralFaq();
  const pieces = faq.find((entry) => entry.equipment)?.equipment;
  const start = faq.find((entry) => entry.figures);
  if (!pieces || !start) throw new Error('tools: the equipment answers are missing');
  const sections = answerSections(answerBlocks(start.answer));
  const recipes = await getVisibleRecipes();

  return pieces.map((piece, index) => {
    const source = WORDS_FROM[piece.kind];
    const paragraph = source
      ? sections.find((section) => section.heading === source.section)?.paragraphs[source.paragraph]
      : undefined;
    if (source && !paragraph) {
      throw new Error(`tools: no words for "${piece.kind}" in section "${source.section}"`);
    }
    const word = STEP_WORD[piece.kind];
    const vessel = VESSEL[piece.kind];
    const named = NAMED_IN_VESSEL[piece.kind];
    const amount = USE_AMOUNT[piece.kind];
    const uses: ToolUse[] = [];
    if (piece.kind === 'starter-jar') {
      uses.push({ code: 'ST-00', name: 'Starter', href: '/starter/', steps: [] });
    }
    for (const { id, data } of recipes) {
      const basket = data.loaf?.basket ?? '';
      const use = {
        code: data.code,
        name: data.overviewTitle ?? data.title,
        href: amount ? `/rezepte/${id}/?${FACTOR_PARAM}=${amount}` : `/rezepte/${id}/`,
        ...(amount ? { amount } : {}),
      };
      if (word && (!vessel || vessel.test(basket))) {
        const steps = data.plans[0].steps
          .map((step, stepIndex) => ({
            hit: word.test(step.text),
            number: String((stepIndex + 1) * 10).padStart(3, '0'),
          }))
          .filter((step) => step.hit)
          .map((step) => step.number);
        if (steps.length > 0) {
          uses.push({ ...use, steps });
          continue;
        }
      }
      if (named?.test(basket)) uses.push({ ...use, steps: [] });
    }
    return {
      code: `EQ-${String(index + 1).padStart(2, '0')}`,
      kind: piece.kind,
      name: piece.name,
      width: piece.width,
      depth: piece.depth,
      height: piece.height,
      detail: piece.detail,
      words: [
        ...(paragraph ? [{ text: paragraph.text }] : []),
        ...(TOOL_WORDS[piece.kind] ?? []).map((text) => ({ text })),
      ],
      handNote: TOOL_HAND_NOTES[piece.kind],
      uses,
    };
  });
}

/** The vessels that are drawn as a half section (EquipmentFigure `half`). */
export const HALF_SECTION_KINDS: readonly EquipmentKind[] = [
  'pot',
  'roaster',
  'loaf-tin',
  'basket-round',
];
