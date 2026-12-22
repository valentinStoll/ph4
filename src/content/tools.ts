/**
 * Texts of the tool wall on the home page (N8-01b, src/components/ToolWall.astro).
 *
 * TODO(valentin): everything here is a draft by the build-in ("entwurf" on
 * the page). The pot note follows your rule of 2026-12-22, word for word as
 * far as it goes: "Der Topf ist z. B. für alle Laibe gleich, also entweder
 * Ikea oder Le Creuset. Den kann man auch für Focaccia verwenden, wenn man
 * mag, oder dort eben ein normales Backblech." The focaccia part follows
 * his words of 2026-12-22 evening: "Ich backe sie tatsächlich im Topf. Man
 * kann sie aber auch in einer Backform oder auf dem Blech machen."
 */
import type { EquipmentKind } from '../lib/equipment';

/** Notes on a piece after Valentin's own words (drafts). */
export const TOOL_NOTES: Partial<Record<EquipmentKind, string[]>> = {
  pot: [
    'Für alle Laibe nehme ich denselben Topf, entweder den von Ikea oder den Bräter von Le Creuset. Auch die Focaccia backe ich im Topf. Sie geht aber genauso in einer Backform oder auf dem Blech.',
  ],
  roaster: [
    'Für alle Laibe nehme ich denselben Topf, entweder den von Ikea oder den Bräter von Le Creuset. Auch die Focaccia backe ich im Topf. Sie geht aber genauso in einer Backform oder auf dem Blech.',
  ],
};

/** Labels of the wall (drafts, after the night round N8). */
export const TOOL_WALL = {
  heading: 'Equipment',
  /** Kicker beside the heading; `{count}` is the number of pieces. */
  kicker: '{count} teile, ein maßstab',
  usedIn: 'gebraucht in',
  noUse: 'in keinem rezept genannt',
  noWords: 'notiz folgt',
  /** Accessible name of the choice of pieces. */
  choose: 'Teil wählen',
  fields: {
    piece: 'teil',
    measures: 'maße',
    detail: 'stoff, inhalt',
    scale: 'maßstab',
    view: 'ansicht',
  },
  scale: '10 px pro cm',
  scalePhone: '5 px pro cm',
  halfView: 'links ansicht, rechts schnitt',
  /** Link from the FAQ answers about equipment to the wall. */
  faqLink: 'Alle Teile mit Maßen',
} as const;
