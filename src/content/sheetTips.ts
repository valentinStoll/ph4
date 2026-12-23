/**
 * The one tip of each recipe's PDF sheet, in Valentin's hand at the work step
 * it belongs to (src/components/pdf/DrawingSheet.astro). Valentin's text pass
 * (2026-12-22, incoming/ph4-texte-gesamtstand.md part 6): "tipp: ‹Text›" on
 * every sheet; BR-01 to BR-04 his words, BR-05 to BR-07 approved by him
 * (2026-12-23: "Die Texte für Toast, Focaccia und Ciabatta passen. Jeder Tipp
 * soll beim Schritt stehen, zu dem er gehört. Das gilt für alle Rezepte, auch
 * für »gärkorb großzügig bemehlen«."). Lowercase like all hand notes. A step
 * note with the same words is not repeated on the sheet.
 */
export const SHEET_TIP_PREFIX = 'tipp: ';

export const SHEET_TIPS: Partial<Record<string, string>> = {
  'BR-01': 'gärkorb großzügig bemehlen',
  'BR-02': 'gärkorb großzügig bemehlen',
  'BR-03': 'gärkorb großzügig bemehlen',
  'BR-04': 'gärkorb großzügig bemehlen',
  'BR-05': 'die butter erst einkneten, wenn der teig schon glatt ist.',
  'BR-06': 'beim olivenöl nicht sparen. es kommt reichlich in den topf und nochmal obendrauf.',
  'BR-07': 'die arbeitsfläche stark bemehlen. dann klebt der teig nicht, und die luft bleibt drin.',
};

/**
 * The step a tip belongs to: the first step of the plan whose sheet line (or,
 * failing that, whose full text) matches. BR-01 to BR-04: the loaf goes into
 * the basket. BR-05: the butter is kneaded in. BR-06: the pot is oiled.
 * BR-07: the dough is tipped onto the floured bench.
 */
const TIP_STEPS: Partial<Record<string, RegExp>> = {
  'BR-01': /gärkorb/i,
  'BR-02': /gärkorb/i,
  'BR-03': /gärkorb/i,
  'BR-04': /gärkorb/i,
  'BR-05': /butter/i,
  'BR-06': /topf mit|viel öl/i,
  'BR-07': /bemehlte fläche/i,
};

/**
 * Index of the step that carries the tip of recipe `code`. Where no step
 * names the thing, the tip stands at the last step before the oven.
 */
export function tipStepIndex(
  code: string,
  steps: readonly { line: string; text: string; bake: boolean }[],
): number | undefined {
  const pattern = TIP_STEPS[code];
  if (!SHEET_TIPS[code] || !pattern || steps.length === 0) return undefined;
  const byLine = steps.findIndex((step) => pattern.test(step.line));
  if (byLine >= 0) return byLine;
  const byText = steps.findIndex((step) => pattern.test(step.text));
  if (byText >= 0) return byText;
  const bake = steps.findIndex((step) => step.bake);
  return Math.max(0, (bake >= 0 ? bake : steps.length) - 1);
}

/** Same words, apart from case and a closing full stop. */
export function isSameTip(note: string, tip: string): boolean {
  const plain = (text: string) => text.trim().toLowerCase().replace(/\.$/, '');
  return plain(note) === plain(tip);
}
