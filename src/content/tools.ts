/**
 * Texts of the tool wall on the home page (N8-01b, src/components/ToolWall.astro).
 *
 * All texts here are approved by Valentin (docs/entwurfsmarken-liste.md,
 * answers of 2026-12-23): the pot note with his new last sentence, the
 * kicker and the scale field removed (items 6 and 7), the rest as it was.
 */
import type { EquipmentKind } from '../lib/equipment';

/**
 * Valentin's own sentences on a piece (2026-12-22, word for word; not drafts).
 * They stand after the words from "Was brauche ich am Anfang?" and before the
 * notes.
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

/** Notes on a piece after Valentin's own words (approved 2026-12-23, items 1 and 2). */
export const TOOL_NOTES: Partial<Record<EquipmentKind, string[]>> = {
  pot: [
    'Für alle Laibe nehme ich denselben Topf, entweder den von Ikea oder den Bräter von Le Creuset. Auch die Focaccia backe ich im Topf. Du kannst sie aber genauso in einer Backform oder auf dem Blech backen.',
  ],
  roaster: [
    'Für alle Laibe nehme ich denselben Topf, entweder den von Ikea oder den Bräter von Le Creuset. Auch die Focaccia backe ich im Topf. Du kannst sie aber genauso in einer Backform oder auf dem Blech backen.',
  ],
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
