/**
 * The one tip of each recipe's PDF sheet, in Valentin's hand under the closing
 * line of the work plan (src/components/pdf/DrawingSheet.astro). Valentin's
 * text pass (2026-12-22, incoming/ph4-texte-gesamtstand.md part 6): "tipp:
 * ‹Text›" on every sheet; BR-01 to BR-04 his words. Lowercase like all hand
 * notes. A step note with the same words is not repeated on the sheet.
 */
export const SHEET_TIP_PREFIX = 'tipp: ';

export const SHEET_TIPS: Partial<Record<string, string>> = {
  'BR-01': 'gärkorb großzügig bemehlen',
  'BR-02': 'gärkorb großzügig bemehlen',
  'BR-03': 'gärkorb großzügig bemehlen',
  'BR-04': 'gärkorb großzügig bemehlen',
  // TODO(valentin): drafts for BR-05 to BR-07 (answer 5 of the text pass:
  // "Schreib selbst etwas, ich überprüfe nur noch. Als Entwurf."), taken from
  // his own recipe texts. Hand lines carry no visible draft mark.
  'BR-05': 'die butter erst einkneten, wenn der teig schon glatt ist.',
  'BR-06': 'beim olivenöl nicht sparen. es kommt reichlich in den topf und nochmal obendrauf.',
  'BR-07': 'die arbeitsfläche stark bemehlen. dann klebt der teig nicht, und die luft bleibt drin.',
};

/** Same words, apart from case and a closing full stop. */
export function isSameTip(note: string, tip: string): boolean {
  const plain = (text: string) => text.trim().toLowerCase().replace(/\.$/, '');
  return plain(note) === plain(tip);
}
