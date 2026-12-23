/**
 * Texts of the tool wall on the home page (N8-01b, src/components/ToolWall.astro).
 *
 * All texts here are approved by Valentin (docs/entwurfsmarken-liste.md,
 * answers of 2026-12-23): the kicker and the scale field removed (items 6
 * and 7), the rest as it was. The pot rule is his hand note since the
 * evening of 2026-12-23 (TOOL_HAND_NOTES).
 */
import type { EquipmentKind } from '../lib/equipment';

/**
 * Valentin's own sentences on a piece (2026-12-22, word for word; not drafts).
 * They stand after the words from "Was brauche ich am Anfang?".
 */
export const TOOL_WORDS: Partial<Record<EquipmentKind, string[]>> = {
  blade: [
    'Das ist ein klassisches Bäckermesser, eine Rasierklinge an einem Stab. Damit schneide ich den Teig kurz vor dem Backen ein, damit das Brot im Ofen genau an dieser Stelle aufreißt.',
  ],
  'loaf-tin': [
    'Das ist meine Toastform. Der Deckel hält den Teig beim Backen in Form, deshalb wird der Toast auf allen Seiten gerade und schön eckig.',
  ],
  'basket-oval': [
    'Den ovalen Gärkorb nehme ich vor allem für den länglichen Bräter, weil er dem Laib gleich die passende Form gibt. Er ist etwas kleiner als der runde und passt deshalb gut zur 0,75-fachen Menge.',
  ],
};

/**
 * The pot rule as a hand note on the sheets of the pot and the roaster
 * (Valentin, 2026-12-23: "Der zweite Absatz kommt aus dem Fließtext raus und
 * steht stattdessen als Handnotiz unten links"; his words, lower case as he
 * gave them).
 */
const POT_HAND_NOTE =
  'für alle laibe nehme ich einen der beiden töpfe. auch die focaccia backe ich darin. die focaccia kannst du aber genauso in einer backform oder auf dem blech backen.';

export const TOOL_HAND_NOTES: Partial<Record<EquipmentKind, string>> = {
  pot: POT_HAND_NOTE,
  roaster: POT_HAND_NOTE,
};

/** Labels of the wall (night round N8; approved 2026-12-23). */
export const TOOL_WALL = {
  heading: 'Equipment',
  usedIn: 'gebraucht in',
  noUse: 'in keinem rezept genannt',
  noWords: 'notiz folgt',
  /** Accessible name of the choice of pieces. */
  choose: 'Teil wählen',
  fields: {
    piece: 'teil',
    measures: 'maße',
    detail: 'stoff, inhalt',
    view: 'ansicht',
  },
  halfView: 'links ansicht, rechts schnitt',
  /**
   * Off the live site since 2026-12-23 (Valentin: "Der Link 'Alle Teile mit
   * Maßen: Equipment' kommt raus."); only the FAQ draft page
   * src/aesthetik/nacht/faq/Answer.astro still reads it.
   */
  faqLink: 'Alle Teile mit Maßen',
} as const;
