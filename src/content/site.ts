/**
 * Site-level texts in Valentin's voice that are not part of a content
 * collection. They were taken from the approved mockups; Valentin confirms
 * or rewrites them here, in one place.
 */
import type { ScaleFactor } from '../lib/scaling';

export const SITE_NOTES = {
  /** Margin note at the home page loaf, one entry per line (Valentin round 5). */
  loafNote: ['damit dein brot', 'genauso aufgeht'],
  // Valentin's text pass (2026-12-22, incoming/ph4-texte-gesamtstand.md part 5); no draft (2026-12-23).
  /** Closing line under the work steps, on the recipe page and (lowercase) on the PDF. */
  closing: 'Geh nach dem Teig, nicht nach der Uhr.',
  // Valentin's text pass (2026-12-22, incoming/ph4-texte-gesamtstand.md part 5); no draft (2026-12-23).
  /** Link preview card (og/default.jpg) for the home page and pages without own image. */
  // Round 12 ("·" list, 8): one meta part per line.
  ogDefault: { title: 'Sauerteig-Rezepte', meta: ['stückliste', 'arbeitsplan', 'zeitplan'] },
  /** 404 page (from the approved 404 mockup, variant b). */
  notFound: {
    // Title and lead: Valentin's text pass (2026-12-22, incoming/ph4-texte-gesamtstand.md part 5); no draft (2026-12-23).
    title: 'Diese Seite ist nicht aufgegangen.',
    lead: 'Passiert mir auch manchmal. Alle Rezepte, die funktionieren, findest du auf der Startseite.',
    // Approved by Valentin (2026-12-23, docs/entwurfsmarken-liste.md item 44).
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
  // Valentin's text pass (2026-12-22, incoming/ph4-texte-gesamtstand.md part 5); no draft (2026-12-23).
  mehl: 'Woher meine Mehle kommen, welche Brote ich daraus backe und was du mit deinem Mehl heute backen kannst.',
} as const;

/**
 * Title of the home page in link previews (og:title, twitter:title; Valentin,
 * 2026-12-23, OG report V1). The browser tab keeps "pH4".
 */
export const HOME_SHARE_TITLE = 'pH4 Sauerteig-Rezepte';

/**
 * Home intro, Valentin's final wording (round 5, use exactly).
 */
export const HOME_INTRO = {
  /** Intro paragraph next to the loaf (Valentin round 5, block 9: the intro is
   * wordmark, this lead and the loaf; no button). */
  lead: 'pH4 ist mein persönliches Notizbuch für Sauerteig-Rezepte. Hier zeige ich dir, wie ich meine Brote backe, was ich bisher in meiner Sauerteig-Journey gelernt habe, was bei mir schiefgelaufen ist und welches Equipment und Mehl ich selbst benutze.',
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
 * At 2× the parts list says "2 laibe": two loaves baked one after the other.
 */
// Valentin's text pass (2026-12-22): wording confirmed. Valentin, 2026-12-23,
// after the baker check (docs/baecker-pruefung-2.md, question 3): 1.5× "10–15 min
// länger", 2× the baker's draft.
export const BAKE_TIME_HINTS: Partial<Record<ScaleFactor, string>> = {
  0.5: 'backzeit grob 10–15 min kürzer',
  0.75: 'backzeit etwas kürzer',
  1.5: 'backzeit grob 10–15 min länger',
  2: 'backzeit pro laib wie bei 1×. der zweite laib wartet im kühlschrank.',
};

/**
 * Whether a bake-time hint is an estimate (it then ends in ", schätzung").
 * The 2× hint is whole sentences with a full stop and no estimate: each loaf
 * bakes as long as at 1×.
 */
export function isBakeTimeEstimate(hint: string): boolean {
  return !hint.endsWith('.');
}

/**
 * The flour page /mehl/ (Valentin, 2026-12-21: "Die Seite soll eine flüssige
 * Geschichte erzählen, vom Korn zum Brot"): intro, three numbered chapters,
 * a handwritten transition between two chapters, and the flour block on the
 * home page that leads there.
 *
 * Every text here is in Valentin's text pass (2026-12-22, part 5), so none
 * is a draft any more (Valentin, 2026-12-23: "Die Entwurfsmarken bei allen
 * Texten aus meinem Dokument können weg."). The chapter headings are the
 * words of the order.
 */
export const FLOUR_PAGE = {
  /** Sheet code, in the scheme of ST-00 and BR-01 (assumption, see progress.md). */
  code: 'MH-00',
  title: 'Mehl',
  intro:
    'Vom Korn zum Brot. Woher meine Mehle kommen, was ich daraus backe und was du mit deinem Mehl heute backen kannst.',
  // Round 2: "oben kurz sagen, dass ich auf den Eiweißgehalt achte, damit man
  // weiß, warum ich ihn angebe"; wording from Valentin's text pass (2026-12-22).
  protein:
    'Bei hellem Weizenmehl schaue ich vor allem auf den Eiweißgehalt, nicht auf die Type. Er steht bei jedem Mehl dabei.',
  chapters: {
    // Headings from the order, half sentences from Valentin's text pass.
    origin: {
      id: 'herkunft',
      number: '01',
      title: 'Woher meine Mehle kommen',
      sub: 'wo ich mein Mehl kaufe, wie viel Eiweiß es hat und wofür ich es nehme',
    },
    menu: {
      id: 'speisekarte',
      number: '02',
      title: 'Was ich daraus backe',
      sub: 'welche Mischung welches Brot ergibt und wie es schmeckt',
    },
    finder: {
      id: 'finder',
      number: '03',
      title: 'Was kannst du heute backen?',
      sub: 'wähl aus, welche Mehle du zu Hause hast, und sieh, was du damit backen kannst',
    },
  },
  // In the hand (the transitions: intro → 01 → 02 → 03), Valentin's text pass
  // (2026-12-22).
  transitions: {
    introToOrigin: 'zuerst das mehl selbst',
    originToMenu: 'aus diesen mehlen backe ich meine brote',
    menuToFinder: 'was kann ich mit meinem mehl backen?',
  },
  /** The flour block on the home page, between the starter and the recipes. */
  homeBlock: {
    // In the pattern of "Erst der Starter" (Valentin's text pass).
    heading: 'Dann das Mehl',
    // Wording from Valentin's text pass (2026-12-22).
    sentence:
      'Welche Mehle ich benutze, was ich daraus backe und was du mit deinem Mehl backen kannst.',
    /** Valentin's old sheet head, now the way to the page. */
    link: 'Alles zum Mehl',
  },
} as const;
