/**
 * Which hand notes leave the PDF sheet first when the work plan does not fit
 * (src/pages/pdf/[sheet].astro drops them one by one until it does). Valentin,
 * 2026-12-23: "Der Tipp bleibt wenn möglich immer drin. Von den Handnotizen
 * bleiben wenn möglich die rezeptspezifischen und wichtigsten […].
 * Allgemeinere, zum Beispiel zum Starter, weichen zuerst."
 *
 * The order, first to go on top:
 *   0  the starter: setting up more than the recipe needs
 *   1  the autolyse he mostly skips
 *   2  the salt before the first fold
 *   3  first round stretching, then coil folds
 *   4  every other note: it belongs to this recipe (wet hands for rye, the
 *      soaker, the oiled bowl, butter in pieces, …)
 *   5  the tip of the sheet: only when nothing else is left
 * Notes of the same rank go from the bottom of the plan upwards.
 *
 * Ranks 0 to 3 are the notes that stand in the same words in several
 * recipes: they are about his habits in general, not about this bread.
 */
const GENERAL_NOTES: readonly RegExp[] = [
  /ich setze immer deutlich mehr an/i,
  /autolyse lasse ich meistens weg/i,
  /das salz gebe ich meistens/i,
  /erste runde nur dehnen/i,
];

export const RECIPE_NOTE_RANK = GENERAL_NOTES.length;
export const TIP_RANK = RECIPE_NOTE_RANK + 1;

/** Drop rank of a step note: the lower, the sooner it leaves the sheet. */
export function sheetNoteRank(note: string): number {
  const general = GENERAL_NOTES.findIndex((pattern) => pattern.test(note));
  return general >= 0 ? general : RECIPE_NOTE_RANK;
}
