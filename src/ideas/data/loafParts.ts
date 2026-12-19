/**
 * I-04 "Explosionszeichnung des Laibs": which part of the loaf belongs to
 * which question of the FAQ group "Backen & Aufbewahren" (17-auswahl.md:
 * 1 Ohr → Schnitt, 2 Kruste → Ofentrieb, 3 Krume → Krume, 4 Boden → "fertig?").
 * The questions are named by their exact wording in src/content/faq/general.md;
 * the ideas build stops when one is missing.
 */
export const LOAF_TOPIC = 'Backen & Aufbewahren';

export const LOAF_PARTS = [
  // TODO(valentin): the four words are placeholders.
  { number: 1, label: 'ohr', question: 'Der Schnitt saß zu weit an der Seite.' },
  { number: 2, label: 'kruste', question: 'Wie viel soll das Brot im Ofen noch aufgehen?' },
  {
    number: 3,
    label: 'krume',
    question: 'Die Krume ist feucht und klebrig, obwohl die Kruste perfekt aussieht.',
  },
  { number: 4, label: 'boden', question: 'Woran erkenne ich, dass das Brot fertig ist?' },
] as const;

export type LoafPart = (typeof LOAF_PARTS)[number];

/** Id of the small number in front of a question (jump target of the drawing). */
export const loafPartAnchor = (part: LoafPart) => `laib-teil-${part.number}`;

export const loafPartFor = (question: string): LoafPart | undefined =>
  LOAF_PARTS.find((part) => part.question === question);
