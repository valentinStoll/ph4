/**
 * Night round N8: Valentin's equipment as one inventory, built only from what
 * the site already says. Nothing here is new content:
 *
 * - pieces, names and measures: the answer "Welches Equipment benutze ich?"
 *   (src/content/faq/general.md, `equipment`);
 * - Valentin's words on a piece: the section of the answer "Was brauche ich
 *   am Anfang?" that names it, word for word;
 * - where a piece is used: the step texts of the recipes, searched for the
 *   word of the piece (first plan of every recipe, step numbers as in the
 *   work plan: 010, 020, …).
 *
 * A piece without words of Valentin shows a neutral placeholder.
 */
import { answerBlocks, answerSections } from '../../../lib/answerBlocks';
import type { EquipmentKind } from '../../../lib/equipment';
import { getGeneralFaq, getVisibleRecipes } from '../../../lib/recipes';

export interface ToolUse {
  /** Code of the page: "BR-01", "ST-00". */
  code: string;
  /** Short name of the page. */
  name: string;
  /** Address without base. */
  href: string;
  /** Step numbers of the work plan that name the piece. */
  steps: string[];
}

export interface Tool {
  /** Inventory number: "EQ-01". */
  code: string;
  kind: EquipmentKind;
  name: string;
  width?: string;
  height?: string;
  detail?: string;
  /** Valentin's own sentences on this piece, from the answer "Was brauche ich am Anfang?". */
  words: { text: string; draft: boolean }[];
  uses: ToolUse[];
}

/** Which section of "Was brauche ich am Anfang?" speaks about which piece (paragraph index in the section). */
const WORDS_FROM: Partial<Record<EquipmentKind, { section: string; paragraph: number }>> = {
  'starter-jar': { section: 'Gläser', paragraph: 0 },
  pot: { section: 'Topf', paragraph: 0 },
  'basket-round': { section: 'Gärkorb', paragraph: 0 },
  mixer: { section: 'Rühren und Kneten', paragraph: 1 },
};

/** The word of a piece in a step text. */
const STEP_WORD: Partial<Record<EquipmentKind, RegExp>> = {
  'basket-round': /Gärkorb/,
  pot: /\bTopf\b/,
  'loaf-tin': /\bForm\b/,
  blade: /einschneiden/,
  // "10 min kneten", not "nie kneten".
  mixer: /\d+ min kneten/,
};

/** Which recipes a piece can belong to at all, by the vessel the recipe names (`loaf.basket`). */
const VESSEL: Partial<Record<EquipmentKind, RegExp>> = {
  'basket-round': /^gärkorb rund/,
  // Valentin, 2026-12-22: the tin is called "toastform" now.
  'loaf-tin': /^(kastenform|toastform)/,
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
    const uses: ToolUse[] = [];
    if (piece.kind === 'starter-jar') {
      uses.push({ code: 'ST-00', name: 'Starter', href: '/starter/', steps: [] });
    }
    if (word) {
      for (const { id, data } of recipes) {
        if (vessel && !vessel.test(data.loaf?.basket ?? '')) continue;
        const steps = data.plans[0].steps
          .map((step, stepIndex) => ({
            hit: word.test(step.text),
            number: String((stepIndex + 1) * 10).padStart(3, '0'),
          }))
          .filter((step) => step.hit)
          .map((step) => step.number);
        if (steps.length > 0) {
          uses.push({
            code: data.code,
            name: data.overviewTitle ?? data.title,
            href: `/rezepte/${id}/`,
            steps,
          });
        }
      }
    }
    return {
      code: `EQ-${String(index + 1).padStart(2, '0')}`,
      kind: piece.kind,
      name: piece.name,
      width: piece.width,
      height: piece.height,
      detail: piece.detail,
      words: paragraph ? [{ text: paragraph.text, draft: Boolean(paragraph.draft) }] : [],
      uses,
    };
  });
}

/** The pieces a recipe names in its steps, in the order of the inventory. */
export function toolsOf(tools: Tool[], recipeCode: string): (Tool & { steps: string[] })[] {
  return tools.flatMap((tool) => {
    const use = tool.uses.find((entry) => entry.code === recipeCode);
    return use ? [{ ...tool, steps: use.steps }] : [];
  });
}

let drawingCount = 0;
/** A number per drawing on the page, for the ids of its clip paths. */
export const nextDrawingId = () => `n8-tool-${++drawingCount}`;
