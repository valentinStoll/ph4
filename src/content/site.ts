/**
 * Site-level texts in Valentin's voice that are not part of a content
 * collection. They were taken from the approved mockups; Valentin confirms
 * or rewrites them here, in one place.
 */
import type { ScaleFactor } from '../lib/scaling';

export const SITE_NOTES = {
  // TODO(valentin): confirm wording (from mockup)
  /** Margin note at the home page loaf, one entry per line. */
  loafNote: ['das ohr! entsteht im ofen,', 'wenn der schnitt aufreißt.'],
  // TODO(valentin): confirm wording (from mockup)
  /** Closing line under the work steps, on the recipe page and (lowercase) on the PDF. */
  closing: 'Geh nach dem Teig, nicht nach der Uhr.',
  // TODO(valentin): confirm wording
  /** Link preview card (og/default.png) for the home page and pages without own image. */
  ogDefault: { title: 'Sauerteig-Rezepte', meta: 'stückliste · arbeitsplan · zeitplan' },
  // TODO(valentin): confirm wording (copied from the approved 404 mockup, variant b)
  /** 404 page. */
  notFound: {
    title: 'Diese Seite ist nicht aufgegangen.',
    lead: 'Passiert mir auch manchmal. Alle Rezepte, die funktionieren, findest du auf der Startseite.',
    button: 'Zu allen Rezepten',
  },
} as const;

/**
 * Rough bake-time hint per scale factor, clearly an estimate (general rule of
 * thumb, not Valentin's measured times). Shown right after the bake time in the
 * work-plan step marked `bake: true`; none at 1× (the plan's time applies).
 * Neutral on loaf count: "2×" may be two loaves or one big one.
 */
export const BAKE_TIME_HINTS: Partial<Record<ScaleFactor, string>> = {
  // TODO(valentin): confirm wording
  0.5: 'TODO(valentin): backzeit grob 10–15 min kürzer',
  1.5: 'TODO(valentin): backzeit grob 10 min länger',
  2: 'TODO(valentin): backzeit grob 15–20 min länger',
};
