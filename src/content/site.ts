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
  // Round 12 ("·" list, 8): one meta part per line.
  ogDefault: { title: 'Sauerteig-Rezepte', meta: ['stückliste', 'arbeitsplan', 'zeitplan'] },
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
  // TODO(valentin): draft (Mehl-Seite, 2026-12-21).
  mehl: 'Woher meine Mehle kommen, welche Brote ich daraus backe und was du mit deinem Mehl heute backen kannst.',
} as const;

/**
 * Home intro, Valentin's final wording (round 5, use exactly).
 */
export const HOME_INTRO = {
  /** Intro paragraph next to the loaf (Valentin round 5, block 9: the intro is
   * wordmark, this lead and the loaf; no button). */
  lead: 'pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe und was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze.',
  /** Sentence under "Erst der Starter", above the jar (round 6, block 32,
   * Valentin's wording); the word `starterLeadEmphasis` is set in italics. */
  starterLead: 'Da sich hier alles um Sauerteig dreht, brauchen wir zuerst einen aktiven Starter.',
  starterLeadEmphasis: 'aktiven',
  /** Handwritten note with arrow at the "pH4" wordmark. */
  wordmarkNote: 'pH4 steht für den pH-Wert von Sauerteig',
} as const;

/**
 * Section "Über pH4" at the end of the home page: Valentin's text, verbatim
 * (round 11, block 67). Paragraphs, then the small subheading, then more
 * paragraphs.
 */
export const ABOUT = {
  intro: [
    'pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe, was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze.',
    'Entstanden ist die Seite, weil ich meine selbst erprobten Rezepte festhalten und mit Freunden und Familie teilen wollte. Ich bekomme oft Fragen, wie genau ich vorgehe, was bei dem Thema auch absolut verständlich ist. Sobald man sich mit Sauerteig beschäftigt, wird man von allen Seiten mit Infos, Tipps und Rezepten erschlagen. So ging es mir am Anfang auch. Hier stehen jetzt all meine Kniffe und Tricks an einem Ort.',
    'Außerdem ist die Seite nicht ganz uneigennützig entstanden, denn ich hatte es satt, ständig in meiner Galerie nach den richtigen Screenshots zu suchen. Jetzt reicht ein Blick auf die Seite und ich habe alle Rezepte direkt griffbereit.',
  ],
  subheading: 'Wie alles angefangen hat',
  story: [
    'Die Motivation, mich mit Sauerteig zu beschäftigen, hatte einen ganz pragmatischen Grund. Ich war gerade in mein Auslandssemester in den Niederlanden gestartet und vom Brot aus dem Supermarkt dort enttäuscht. Außerdem habe ich eine neue Challenge gesucht, ein Hobby, in das ich einmal wieder richtig eintauchen kann. Da ich eh gerne koche (und obwohl Backen eigentlich gar nicht mein Ding ist), hat mich das traditionelle Bäckerhandwerk interessiert.',
    'Dazu kommt, dass ich mich gerne bewusst ernähre. Statt irgendeinem Industriebrot habe ich jetzt immer frisches, selbstgebackenes Brot zu Hause, das auch noch viel besser verträglich ist. Heute backe ich meistens ein- bis zweimal pro Woche, und das lässt sich super in den Alltag integrieren.',
    "Und ganz ehrlich, ich halte mich auch nicht immer ans Rezept oder an den Zeitplan, und es klappt trotzdem. Es ist wirklich nicht so deep. Probier's einfach aus.",
  ],
  /** Valentin's photo beside the section; "foto folgt" until the file exists. */
  photo: 'valentin.jpg',
  photoAlt: 'Valentin',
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
  // New step (2026-12-19): no number is known for it yet, so none is made up.
  0.75: 'TODO(valentin): backzeit etwas kürzer',
  1.5: 'TODO(valentin): backzeit grob 10 min länger',
  2: 'TODO(valentin): backzeit grob 15–20 min länger',
};

/**
 * The flour page /mehl/ (Valentin, 2026-12-21: "Die Seite soll eine flüssige
 * Geschichte erzählen, vom Korn zum Brot"): intro, three numbered chapters,
 * a handwritten transition between two chapters, and the flour block on the
 * home page that leads there.
 *
 * TODO(valentin): every text here is a draft by the build agent ("entwurf"
 * on the page), except `title` (the menu item of the order) and
 * `homeBlock.link` (the old sheet head "Alles zum Mehl"). The chapter
 * headings are the words of the order.
 */
export const FLOUR_PAGE = {
  /** Sheet code, in the scheme of ST-00 and BR-01 (assumption, see progress.md). */
  code: 'MH-00',
  title: 'Mehl',
  // TODO(valentin): draft.
  intro:
    'Vom Korn zum Brot. Woher meine Mehle kommen, was ich daraus backe und was du mit deinem Mehl heute backen kannst.',
  // TODO(valentin): draft (round 2: "oben kurz sagen, dass ich auf den
  // Eiweißgehalt achte, damit man weiß, warum ich ihn angebe").
  protein:
    'Beim Mehl schaue ich vor allem auf den Eiweißgehalt, nicht auf die Type. Deshalb steht er bei jedem Mehl dabei.',
  chapters: {
    // TODO(valentin): headings from the order, half sentences drafts.
    origin: {
      id: 'herkunft',
      number: '01',
      title: 'Woher meine Mehle kommen',
      sub: 'wo ich mein Mehl kaufe, jedes Mehl mit seinem Eiweiß und wofür ich es nehme',
    },
    menu: {
      id: 'speisekarte',
      number: '02',
      title: 'Was ich daraus backe',
      sub: 'jede Mehlmischung mit dem Brot, das daraus wird, und wie es schmeckt',
    },
    finder: {
      id: 'finder',
      number: '03',
      title: 'Was kannst du heute backen?',
      sub: 'auswählen, welche Mehle zu Hause stehen, und sehen, welche Brote damit gehen',
    },
  },
  // TODO(valentin): drafts, in the hand (the transitions: intro → 01 → 02 → 03).
  transitions: {
    introToOrigin: 'zuerst das mehl selbst: wo ich es kaufe',
    originToMenu: 'aus diesen mehlen mische ich meine brote',
    menuToFinder: 'und was geht mit dem mehl, das bei dir im schrank steht?',
  },
  /** The way on at the end of the page (round 2): the site's own names. */
  // TODO(valentin): draft, the list name for screen readers ("Weiter").
  end: {
    label: 'Weiter',
    links: [
      { title: 'Rezepte', href: '/#rezepte' },
      { title: 'Starter', href: '/starter/' },
    ],
  },
  /** The flour block on the home page, between the starter and the recipes. */
  homeBlock: {
    // TODO(valentin): draft, in the pattern of "Erst der Starter".
    heading: 'Dann das Mehl',
    // TODO(valentin): draft.
    sentence:
      'Welche Mehle ich benutze, was ich daraus backe und welches Brot mit deinem Mehl geht.',
    /** Valentin's old sheet head, now the way to the page. */
    link: 'Alles zum Mehl',
  },
} as const;
