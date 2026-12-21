/**
 * Which bag of the flour finder a flour of chapter 01 of the flour page
 * belongs to (Valentin, 2026-12-21: "Tüten-Symbol an jedem Mehl in 01: ja,
 * sehr gut."). The names are the flour names of
 * src/content/flours/flours.yaml; an unknown name stops the build (no
 * guessing), as an unknown ingredient does in src/lib/flourFinderRows.ts.
 */
import type { PantryFlourId } from './flourMixes';

const BAG_OF_FLOUR: Record<string, PantryFlourId> = {
  T55: 'hell',
  T65: 'hell',
  '550 S-Fit': 'hell',
  // Assumption (progress.md): the light wheat flour of Luna e Terra ("Für
  // helle Brote") counts as the light bag, though the bag's label names
  // T55, T65 and 550 S-Fit only.
  Weizenmehl: 'hell',
  '1050': '1050',
  Weizenvollkorn: 'weizenvollkorn',
  Dinkelvollkorn: 'dinkelvollkorn',
  Roggenvollkorn: 'roggenvollkorn',
};

export function bagOfFlour(name: string): PantryFlourId {
  const bag = BAG_OF_FLOUR[name];
  if (!bag) {
    throw new Error(`bagOfFlour: unknown flour "${name}". Add it to src/lib/flourBagSymbols.ts.`);
  }
  return bag;
}
