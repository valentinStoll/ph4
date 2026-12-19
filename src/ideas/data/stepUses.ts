/**
 * I-12 "Die Stückliste liest mit": which rows of the parts list go into the
 * dough at which step of the work plan. Only the ideas build reads this
 * table; the recipes stay as they are (src/content is not touched). No
 * amount and no name is written on the page from here: the bar and the marks
 * take position, amount and name from the parts list itself.
 *
 * To be confirmed by Valentin (17-auswahl.md I-12). Rule of this draft:
 * - a step has an entry only when an ingredient of the parts list is added
 *   in its text; feeding the starter (before the dough) has none;
 * - the table follows the plan as written, not the pencil notes (Autolyse
 *   left out, salt before the first fold);
 * - "flour" stands for every flour row of the chosen variant.
 *
 * Recipes without an entry behave as today. Every entry names words that
 * must stand in the text of its step (`says`); if a recipe changes and they
 * are gone, the ideas build stops with an error (no guessing).
 */
import type { Recipe } from '../../lib/recipes';
import { BAKERS_ROLES } from '../../lib/bakersFields';

const FLOUR_ROLES = new Set(['flour', 'whole-wheat', 'whole-spelt', 'whole-rye']);

/** "flour" = all flour rows of the variant; any other value is the exact ingredient name. */
type StepUse = 'flour' | (string & {});

interface StepUseEntry {
  /** Words of the step text this entry belongs to. */
  says: string;
  uses: StepUse[];
}

/** Recipe code → plan id → step number ("030") → what is added. */
const STEP_USES: Record<string, Record<string, Record<string, StepUseEntry>>> = {
  'BR-01': {
    nacht: {
      '030': { says: 'Mehl und Wasser mischen', uses: ['flour', 'Wasser'] },
      '040': { says: 'Starter einarbeiten', uses: ['Starter'] },
      '050': { says: 'Salz einarbeiten', uses: ['Salz'] },
    },
    tag: {
      '020': { says: 'Mehl und Wasser mischen', uses: ['flour', 'Wasser'] },
      '030': { says: 'Starter einarbeiten', uses: ['Starter'] },
      '040': { says: 'Salz einarbeiten', uses: ['Salz'] },
    },
  },
  'BR-07': {
    nacht: {
      '030': { says: 'Mehl mit 370 g Wasser mischen', uses: ['flour', 'Wasser'] },
      '040': { says: 'Starter einarbeiten', uses: ['Starter'] },
      '050': {
        says: 'Salz mit den restlichen 30 g Wasser',
        uses: ['Wasser (mit dem Salz)', 'Salz'],
      },
    },
    tag: {
      '020': { says: 'Mehl mit 370 g Wasser mischen', uses: ['flour', 'Wasser'] },
      '030': { says: 'Starter einarbeiten', uses: ['Starter'] },
      '040': {
        says: 'Salz mit den restlichen 30 g Wasser',
        uses: ['Wasser (mit dem Salz)', 'Salz'],
      },
    },
  },
};

/** What the page script gets: row indexes (0-based) per plan, step and variant. */
export interface ResolvedStepUses {
  /** Variant id → ingredient names in the order of the parts list. */
  names: Record<string, string[]>;
  /** Plan id → step number → variant id → rows of the parts list. */
  steps: Record<string, Record<string, Record<string, number[]>>>;
}

/** The table of one recipe with the rows of every variant, or null when it has no entry. */
export function resolveStepUses(recipe: Recipe): ResolvedStepUses | null {
  const plans = STEP_USES[recipe.code];
  if (!plans) return null;
  const fail = (message: string): never => {
    throw new Error(`I-12 (src/ideas/data/stepUses.ts), ${recipe.code}: ${message}`);
  };
  const steps: ResolvedStepUses['steps'] = {};
  for (const [planId, entries] of Object.entries(plans)) {
    const plan = recipe.plans.find((candidate) => candidate.id === planId);
    if (!plan) return fail(`no plan "${planId}"`);
    steps[planId] = {};
    for (const [number, entry] of Object.entries(entries)) {
      const step = plan.steps[Number(number) / 10 - 1];
      if (!step?.text.includes(entry.says)) {
        return fail(`step ${number} of plan "${planId}" does not say "${entry.says}"`);
      }
      steps[planId][number] = Object.fromEntries(
        recipe.variants.map((variant) => {
          const rows = entry.uses.flatMap((use) => {
            const found = variant.ingredients.flatMap((ingredient, index) =>
              (
                use === 'flour'
                  ? FLOUR_ROLES.has(BAKERS_ROLES[ingredient.name])
                  : ingredient.name === use
              )
                ? [index]
                : [],
            );
            if (found.length === 0) fail(`variant "${variant.id}" has no row for "${use}"`);
            return found;
          });
          return [variant.id, [...new Set(rows)].sort((a, b) => a - b)];
        }),
      );
    }
  }
  return {
    names: Object.fromEntries(
      recipe.variants.map((variant) => [
        variant.id,
        variant.ingredients.map((ingredient) => ingredient.name),
      ]),
    ),
    steps,
  };
}
