/**
 * Site-level texts in Valentin's voice that are not part of a content
 * collection. They were taken from the approved mockups; Valentin confirms
 * or rewrites them here, in one place.
 */
import type { ScaleFactor } from '../lib/scaling';

export const SITE_NOTES = {
  /** Margin note at the home page loaf, one entry per line (Valentin round 5). */
  loafNote: ['damit dein brot', 'genauso aufgeht'],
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
 * Meta descriptions (search results and link previews), Valentin's final
 * wording (round 5, block 12). Recipe pages use their subtitle.
 */
export const META_DESCRIPTIONS = {
  home: 'Mein persönliches Sauerteig-Notizbuch. Wie ich backe, was ich gelernt habe und was dabei schiefgelaufen ist.',
  starter:
    'Das Herz jedes Sauerteigs. So füttere und lagere ich meinen Starter und halte ihn ohne großen Aufwand fit.',
} as const;

/**
 * Home intro, Valentin's final wording (round 5, use exactly).
 */
export const HOME_INTRO = {
  /** Intro paragraph next to the loaf (Valentin round 5, block 9: the intro is
   * wordmark, this lead and the loaf; no button). */
  lead: 'pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe und was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze.',
  /** Section "Über pH4" at the end of the home page (Valentin's second
   * paragraph, verbatim, with "euch"). */
  about: "Sobald man sich mit Sauerteig beschäftigt, wird man von allen Seiten mit Infos, Tipps und Rezepten erschlagen. So ging es mir auch, als ich letztes Jahr angefangen habe. Deshalb zeige ich euch hier die Rezepte, die ich selbst verwende, und was für mich funktioniert. Ganz ehrlich, ich halte mich auch nicht immer ans Rezept oder an den Zeitplan, und es klappt trotzdem. Es ist wirklich nicht so deep. Probier's einfach aus.",
  /** Sentence under "Erst der Starter", above the jar (round 6, block 32,
   * Valentin's wording); the word `starterLeadEmphasis` is set in italics. */
  starterLead: 'Da sich hier alles um Sauerteig dreht, brauchen wir zuerst einen aktiven Starter.',
  starterLeadEmphasis: 'aktiven',
  /** Handwritten note with arrow at the "pH4" wordmark. */
  wordmarkNote: 'pH4 steht für den pH-Wert von Sauerteig',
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
