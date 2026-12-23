/**
 * "Was kann ich mit meinem Mehl backen?" (home, sheet "Alles zum Mehl";
 * Valentin's point E, 2026-12-19; replaces the flour matrix of ideas round
 * I-06): the flours one can have at home and the ingredient names that
 * belong to each. The mix of a variant is computed from them in
 * src/lib/flourFinderRows.ts (`doughFlourMix`): shares of the dough's own
 * flour, without the starter (Valentin, 2026-12-19).
 *
 * The flours one can have at home are counted by kind, not by mill; the
 * light wheat flours are one kind, as Valentin lists them
 * ("T65/T55/550 S-Fit", Valentin 2026-12-23, answer 21).
 *
 * An ingredient counts as flour when its name contains "mehl". Every such
 * name must stand in FLOUR_NAMES, otherwise the build stops with an error
 * (no guessing).
 */

export const PANTRY_FLOURS = [
  { id: 'hell', label: 'T65/T55/550 S-Fit' },
  { id: '1050', label: '1050' },
  { id: 'weizenvollkorn', label: 'Weizenvollkorn' },
  { id: 'dinkelvollkorn', label: 'Dinkelvollkorn' },
  { id: 'roggenvollkorn', label: 'Roggenvollkorn' },
] as const;

export type PantryFlourId = (typeof PANTRY_FLOURS)[number]['id'];

/** Ingredient name (as written in the recipes) → the flour to have at home. */
export const FLOUR_NAMES: Record<string, PantryFlourId> = {
  'Weizenmehl T55': 'hell',
  'Weizenmehl T55, mind. 12 % Eiweiß': 'hell',
  'Weizenmehl T65': 'hell',
  'Weizenmehl 550 S-Fit': 'hell',
  'Weizenmehl T65/T55/550 S-Fit': 'hell',
  'Weizenmehl T65/T55/550 S-Fit (Kochstück)': 'hell',
  'Weizenmehl 1050': '1050',
  'Weizenmehl Type 1050': '1050',
  Weizenvollkornmehl: 'weizenvollkorn',
  Dinkelvollkornmehl: 'dinkelvollkorn',
  Roggenvollkornmehl: 'roggenvollkorn',
};
