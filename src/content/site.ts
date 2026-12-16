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
  /** Caption under the crumb photo on recipe pages. */
  crumbCaption: 'so sieht die krume aus',
  // TODO(valentin): confirm wording (from mockup)
  /** Hint next to the "Beispiel-Zeitplan" heading. */
  scheduleCaption: 'zeiten nur als beispiel',
} as const;

/**
 * Rough bake-time hint per scale factor, clearly an estimate (general rule of
 * thumb, not Valentin's measured times).
 */
export const BAKE_TIME_HINTS: Record<ScaleFactor, string> = {
  // TODO(valentin): confirm wording
  0.5: 'TODO(valentin): backzeit grob 10–15 min kürzer',
  1: 'TODO(valentin): backzeit wie im arbeitsplan',
  1.5: 'TODO(valentin): backzeit grob 10 min länger',
  2: 'TODO(valentin): backzeit grob 15–20 min länger',
};
