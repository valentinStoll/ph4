/**
 * What the two composed versions of test page /aesthetik/nacht/gesamtbild/
 * consist of: the parts that stand live in the framed page, and the parts
 * that are a drawing or a motion and are therefore shown as a still beside
 * it. All texts are working texts (German).
 */
import type { LeverId } from '../zwanzig-prozent/levers';
import type { StagePage } from './stage';

/** Levers of ../zwanzig-prozent/ per version. Z-04 in its version a: the cards stay round. */
export const LEVERS_BAND_A: LeverId[] = ['Z-01', 'Z-02', 'Z-03'];
export const LEVERS_NEXT: LeverId[] = [...LEVERS_BAND_A, 'Z-04a', 'Z-05', 'Z-06', 'Z-07', 'Z-08'];

/** Details of ../details/ per version. */
export const DETAILS_BAND_A = ['01', '03', '07'];
export const DETAILS_NEXT = [...DETAILS_BAND_A, '02', '04', '10'];

/** The example of ../details/: Valentin's own date is still missing. */
export const EXAMPLE_START_DATE = '2025-03-01';

export const STAGE_PAGES: { key: StagePage; label: string; path: string }[] = [
  { key: 'start', label: 'start', path: '/' },
  { key: 'rezept', label: 'weizenbrot', path: '/rezepte/br-01-weizenbrot/' },
  { key: 'starter', label: 'starter', path: '/starter/' },
  { key: 'mehl', label: 'mehl', path: '/mehl/' },
];

const EVERY_PAGE: StagePage[] = ['start', 'rezept', 'starter', 'mehl'];

export interface LivePart {
  /** Proposal id, as in ./plan.ts. */
  id: string;
  /** First version that has it: band a, or only the next version. */
  from: 'a' | 'next';
  pages: StagePage[];
  /** What to look for in the frame. */
  look: string;
}

export const LIVE_PARTS: LivePart[] = [
  {
    id: 'Z-01',
    from: 'a',
    pages: EVERY_PAGE,
    look: 'Jede Abschnittsüberschrift 72 px, am Handy 44 px. Sieh dir „Dann das Mehl“, „Rezepte“ und „Arbeitsplan“ an.',
  },
  {
    id: 'Z-02',
    from: 'a',
    pages: EVERY_PAGE,
    look: 'Nur in der Ansicht „handy“: 64 px Luft zwischen den Abschnitten, Schritttext 17 px.',
  },
  {
    id: 'Z-03',
    from: 'a',
    pages: EVERY_PAGE,
    look: 'Kein einzelnes Wort mehr allein in der letzten Zeile.',
  },
  {
    id: 'N9-01',
    from: 'a',
    pages: ['starter'],
    look: 'Typenschild: „angesetzt“ mit festem Datum, rechts der Tag. Das Datum ist ein Beispiel, deins fehlt.',
  },
  {
    id: 'N9-03',
    from: 'a',
    pages: EVERY_PAGE,
    look: 'Ganz unten: 15 Striche an der Fußlinie, der bei 4 ist blau.',
  },
  {
    id: 'N9-07',
    from: 'a',
    pages: EVERY_PAGE,
    look: 'Markiere im rechten Rahmen ein Stück Text.',
  },
  {
    id: 'T-01',
    from: 'next',
    pages: EVERY_PAGE,
    look: 'Die Wand: Beton mit Korn statt Wolke.',
  },
  {
    id: 'T-09',
    from: 'next',
    pages: ['starter'],
    look: 'Das Typenschild ist gebürsteter Stahl.',
  },
  {
    id: 'Z-04',
    from: 'next',
    pages: ['rezept', 'starter', 'mehl', 'start'],
    look: 'Fassung a: jede Linie aus Tinte, 2 px für Teile, 1 px für Zeilen. Die Karten bleiben rund.',
  },
  {
    id: 'Z-05',
    from: 'next',
    pages: EVERY_PAGE,
    look: 'Ganz unten: der Fuß als Schriftfeld, die pH-Skala steht auf seiner oberen Kante.',
  },
  {
    id: 'Z-06',
    from: 'next',
    pages: ['rezept', 'starter', 'mehl'],
    look: 'Über dem Fuß: Blatt davor und nächstes Blatt.',
  },
  {
    id: 'Z-07',
    from: 'next',
    pages: ['mehl', 'rezept'],
    look: 'Namen, Werte und Links in Tinte. Blau bleibt für Maß und Wahl.',
  },
  {
    id: 'Z-08',
    from: 'next',
    pages: EVERY_PAGE,
    look: 'Große Überschriften stehen bündig mit dem Text darunter.',
  },
  {
    id: 'N9-02',
    from: 'next',
    pages: ['start'],
    look: 'Unter dem Laib steht der Maßstab, gemessen an der Linie.',
  },
  {
    id: 'N9-04',
    from: 'next',
    pages: ['rezept'],
    look: 'Stückliste: letzte Zeile „teig gesamt“. Sie rechnet bei „andere menge“ mit.',
  },
  {
    id: 'N9-10',
    from: 'next',
    pages: ['starter'],
    look: 'Die Notiz „im winter eher 4–6 h“: „winter“ ist jetzt, im Dezember, unterstrichen.',
  },
];

/** Parts of band a that no frame can show. */
export const BAND_A_ELSEWHERE = [
  { id: 'N6-P01', text: 'der Fehler „24 0 °C“ im Ciabatta-PDF' },
  { id: 'N8-08', text: 'das Impressum' },
  { id: 'N7-07', text: 'die Griffgrößen am Handy' },
  { id: 'N8-05', text: 'die Wörter in der Link-Vorschau der Mehl-Seite' },
];

export type StillKey = 'n4-01' | 'n4-02' | 'n4-04' | 'n6-a' | 'n2-01' | 'n2-02';

export interface StillPart {
  /** Proposal id, as in ./plan.ts. */
  id: string;
  still: StillKey;
  page: StagePage;
  name: string;
  /** Where on the page it goes and what it replaces. */
  place: string;
}

export const STILL_PARTS: StillPart[] = [
  {
    id: 'N4-01',
    still: 'n4-01',
    page: 'start',
    name: 'Der Laib steht vor der Wand',
    place:
      'Erster Bildschirm. Das Logo fast doppelt so groß, der Laib davor. Er geht auf wie heute.',
  },
  {
    id: 'N4-02',
    still: 'n4-02',
    page: 'rezept',
    name: 'Maßblatt',
    place:
      'Erster Bildschirm jedes Rezepts ohne Foto, an Stelle des leeren Rahmens. Hier am Vollkornbrot.',
  },
  {
    id: 'N2-02',
    still: 'n2-02',
    page: 'rezept',
    name: 'Krume',
    place:
      'Im Krume-Rahmen neben der Stückliste, solange das Foto fehlt. Endbild des Films von 7 s.',
  },
  {
    id: 'N6-A',
    still: 'n6-a',
    page: 'rezept',
    name: 'Zeichnungsblatt',
    place: 'Das PDF hinter dem Knopf am Ende des Rezepts.',
  },
  {
    id: 'N4-04',
    still: 'n4-04',
    page: 'starter',
    name: 'Dunkelfeld',
    place:
      'Erster Bildschirm. Das einzige neue Schwarz der Seite. Das Glas rückt einen Bildschirm tiefer.',
  },
  {
    id: 'N2-01',
    still: 'n2-01',
    page: 'starter',
    name: 'Starter im Glas',
    place:
      'Bei den drei Zeilen, an Stelle des Glases aus Zeichen. Endbild des Films von 8,5 s, Fassung b.',
  },
];
