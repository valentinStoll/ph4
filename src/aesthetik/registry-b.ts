/**
 * Proposals of area B of the aesthetics round (docs/aesthetik/25-auswahl.md).
 * Owner: builder 27. Add an entry per selected proposal with all its versions
 * (`built: false`); set `built: true` in the commit that implements a version.
 */
import type { StyleProposal } from './types';

export const STYLES_B: StyleProposal[] = [
  {
    number: 2201,
    title: 'Beton als Wand: Korn und Fuge',
    summary:
      'Der Beton bekommt einen zweiten Maßstab (Korn) und Fugen dort, wo Abschnitte aneinanderstoßen: aus Hintergrund wird Wand.',
    area: 'B',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      { id: 'a', label: 'Korn: feine Kornkachel über dem Beton', built: true },
      {
        id: 'b',
        label: 'Korn und Fuge: gröberes zweites Korn, Fuge zwischen Abschnitten in voller Breite',
        built: true,
      },
    ],
  },
  {
    number: 2209,
    title: 'Eine Kantenregel',
    summary:
      'Gebautes ist eckig, was aus Papier in die Hand genommen wird, hat die abgeschrägte Ecke, und rund ist nur das Glas.',
    area: 'B',
    tryPath: '/mehl/',
    versions: [
      {
        id: 'a',
        label:
          'Regel anwenden: Blätter, Kästen, Karten und Fotorahmen haben 0 px, der Anhänger behält seine Ecke',
        built: true,
      },
    ],
  },
  {
    number: 2211,
    title: 'Der Zeitplan: Nacht und Ofen als zwei Schwärzen',
    summary:
      'Der Balken bekommt einen festen Rahmen; die lange Strecke im Kühlschrank wird schwarz mit Raster, der Ofen schwarz mit Rille. Beide unterscheiden sich durch Struktur, nicht durch Grau.',
    area: 'B',
    tryPath: '/rezepte/br-01-weizenbrot/#zeitplan',
    versions: [
      {
        id: 'a',
        label:
          'schärfer: 2-px-Rahmen und Trennlinien, Etiketten in Tinte auf Papier, Legende in einer Zeile (Handy: drei feste Spalten)',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'b',
        label:
          'zwei Schwärzen: Kühlschrank schwarz mit hellem Punktraster, Ofen schwarz mit Rille, Etiketten in Papier darauf',
        built: true,
        status: 'übernommen',
      },
    ],
  },
  {
    number: 2301,
    title: 'Die Überschrift als Schnitt',
    summary:
      'Überschriften erscheinen mit einer harten Kante oder öffnen sich an einer Schnittlinie, ohne Unschärfe und ohne blaues Raster.',
    area: 'B',
    tryPath: '/',
    versions: [
      {
        id: 'a',
        label: 'Kante: harte Kante von links nach rechts mit blauem 2-px-Messkopf, 0,7 s',
        built: true,
      },
      {
        id: 'b',
        label:
          'Schnitt: Tintenlinie auf halber Höhe, dann öffnet sich die Schrift nach oben und unten',
        built: true,
      },
    ],
  },
  {
    number: 2302,
    title: 'Seitenwechsel: Blatt, Schnitt oder Klappe',
    summary:
      'Beim Seitenwechsel wird der Bildschirm nicht mehr blau: Ein Blatt fährt durch, die neue Seite öffnet sich an einer Linie, oder es gibt einen harten Wechsel mit Kennung.',
    area: 'B',
    tryPath: '/',
    versions: [
      {
        id: 'a',
        label: 'Blatt: Papier mit Tintenkanten fährt durch, 0,7 s, kein Blau',
        built: true,
      },
      {
        id: 'b',
        label: 'Schnitt: Tintenlinie auf Klickhöhe, die neue Seite öffnet sich nach oben und unten',
        built: true,
      },
      {
        id: 'c',
        label: 'Klappe: harter Wechsel, 0,2 s Beton mit Kennung und Name der Zielseite',
        built: true,
      },
    ],
  },
  {
    number: 2304,
    title: 'Das Zählwerk rastet: Mengen und Umschalter',
    summary:
      'Mengen in der Stückliste rollen in harten Schritten statt weich, und die Umschalter springen statt zu blenden.',
    area: 'B',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'Rolle in Schritten: Mengen rollen in drei harten Schritten, 0,2 s',
        built: true,
      },
      {
        id: 'b',
        label:
          'Umschalter springen: das gewählte Feld wechselt ohne Blende, die Mengen rasten Zeile für Zeile',
        built: true,
      },
    ],
  },
  {
    number: 2308,
    title: 'Schublade: Menü und Stückliste am Handy',
    summary:
      'Menü und Stückliste fahren flach und gerade aus und schlagen hart an, statt weich auszulaufen.',
    area: 'B',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'gerade: Blatt und Menü in 0,2 s linear, die Abdunklung schaltet in einem Schritt',
        built: true,
      },
      {
        id: 'b',
        label:
          'Schublade: der schwarze Balken fährt als Front mit, die Liste des Menüs fährt gerade heraus, die Zeilen setzen nacheinander auf',
        built: true,
      },
    ],
  },
  {
    number: 2309,
    title: 'Hover und Fokus: hart statt weich',
    summary:
      'Farben schalten statt zu blenden, die Sucher-Ecken haben zwei Stellungen, und in der stärksten Fassung wird die gezeigte Zeile schwarz statt blau.',
    area: 'B',
    tryPath: '/',
    versions: [
      {
        id: 'b',
        label:
          'zwei Stellungen: Farben schalten in einem Schritt, die Sucher-Ecken springen, das „+“ wechselt',
        built: true,
        status: 'übernommen',
      },
      {
        id: 'c',
        label:
          'Eisen: die gezeigte oder fokussierte Zeile wird schwarz mit Schrift in Papier, Blau antwortet nicht mehr auf den Zeiger',
        built: true,
      },
    ],
  },
  {
    number: 2310,
    title: 'Am Plotter: Maßlinien und Zeitplan',
    summary:
      'Maßlinien ziehen sich einmal von der Mitte zu ihren Anschlägen, und der Zeitplan zeichnet sich kürzer.',
    area: 'B',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label:
          'Maßlinie und kürzere Texte: die Linie zieht sich von der Mitte zu den Anschlägen, die Texte im Zeitplan brauchen höchstens 1,4 s, Notizen kommen Wort für Wort',
        built: true,
      },
    ],
  },
  {
    number: 2311,
    title: 'Fotos am Schnitt, Marken gestempelt',
    summary:
      'Große Fotos öffnen sich einmal an einer Schnittlinie, und kleine Marken setzen in einem Schritt auf.',
    area: 'B',
    tryPath: '/rezepte/br-02-halbvollkornbrot/',
    versions: [
      {
        id: 'a',
        label:
          'Schnitt, einmal: Tintenlinie auf halber Höhe, dann öffnet sich das Foto nach oben und unten, 0,7 s',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'b',
        label: 'dazu Stempel: „entwurf“ und „foto folgt“ setzen 0,2 s nach ihrem Träger auf',
        built: true,
        status: 'übernommen',
      },
    ],
  },
  {
    number: 2312,
    title: 'Der Takt: gerade Kurven, langsames Licht',
    summary:
      'Die zwei Kurven und die Dauern der ganzen Seite werden kürzer und gerader, und das wandernde Licht auf dem Beton wird so langsam, dass man es nicht mehr als Bewegung sieht.',
    area: 'B',
    tryPath: '/',
    versions: [
      {
        id: 'a',
        label: 'kürzer: drei Dauern kürzer, Betonlicht 28 s',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'b',
        label: 'gerade: Antworten fahren linear, Betonlicht 56 s',
        built: true,
        status: 'übernommen',
      },
      {
        id: 'c',
        label: 'Rasten, als Versuch für sich: beide Kurven in Schritten, das Betonlicht steht',
        built: true,
      },
    ],
  },
  {
    number: 2401,
    title: 'Protokoll-Schrift',
    summary:
      'Kleine Angaben (Nummer, Dauer, Maß, Stand) sind Protokoll, kein Kleingedrucktes: in Tinte statt Grau, in Fassung b dichter gesetzt.',
    area: 'B',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'Tinte: die grauen Mono-Angaben (Feldnamen, Positionsnummern) stehen in Tinte',
        built: true,
        status: 'übernommen',
      },
      {
        id: 'b',
        label: 'dicht: Martian Mono variabel, Breite 87,5, Gewicht 500, Zeilen von 12 px auf 11 px',
        built: true,
      },
    ],
  },
  {
    number: 2402,
    title: 'Größensprung',
    summary:
      'Sehr groß gegen sehr klein, weniger Mitte: In „Was ich gelernt habe“ werden die Themen zum Ereignis und die Fragen zur Liste.',
    area: 'B',
    tryPath: '/#gelernt',
    versions: [
      {
        id: 'b',
        label: 'Thema als Ereignis: Themen 96 px (Handy 48), Fragen 24 px (Handy 20)',
        built: true,
        status: 'übernommen',
      },
      {
        id: 'c',
        label: 'Verzeichnis: Themen 136 px (Handy 64), Fragen als Text in Schibsted 500, 20 px',
        built: true,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
    ],
  },
  {
    number: 2403,
    title: 'Eine Hand',
    summary:
      'Alle Notizen der Seite stehen in einer Handschrift statt in Rock Salt. Die Zeilenkästen bleiben so hoch wie heute, die Pfeile zeigen weiter auf ihr Ziel.',
    area: 'B',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'Caveat 600, die Hand des PDFs, 23 px',
        built: true,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'b',
        label: 'Reenie Beanie, 28 px, Bleistift in voller Tinte',
        built: true,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'c',
        label: 'Covered By Your Grace, 23 px',
        built: true,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
    ],
  },
  {
    number: 2404,
    title: 'Ziffern',
    summary: 'Zahlen untereinander stehen gleich breit.',
    area: 'B',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'Tabellenziffern in der Textschrift: Mehl-Blatt, Bäckerprozente, Stückliste, Zeiten',
        built: true,
        status: 'übernommen',
      },
    ],
  },
  {
    number: 2405,
    title: 'Laufweite',
    summary: 'Große Schrift enger, kleine Schrift weiter.',
    area: 'B',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'dezent: Namen ab 72 px −0,01 em, Mono +0,03 em, Codes +0,04 em',
        built: true,
        status: 'übernommen',
      },
      {
        id: 'b',
        label: 'mittel: Namen −0,02 em, Mono +0,06 em, Codes +0,12 em',
        built: true,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
    ],
  },
  {
    number: 2407,
    title: 'Ein Etikett',
    summary: 'Alle kleinen Schilder haben eine Bauart.',
    area: 'B',
    tryPath: '/',
    versions: [
      {
        id: 'a',
        label: 'Mono 10 px, Tinte, 1-px-Rahmen, Papiergrund; nur „ging schief“ gefüllt',
        built: true,
        status: 'übernommen',
      },
    ],
  },
  {
    number: 2406,
    title: 'Das Menü als Verzeichnis',
    summary:
      'Vor jedem Namen im Menü steht der Code des Blatts; in der zweiten Fassung ist das Menü die Rezeptliste im Kleinen, mit der Dauer aus den Daten.',
    area: 'B',
    tryPath: '/',
    versions: [
      {
        id: 'a',
        label: 'Code davor: Code in Mono 10 px vor jedem Namen, die Namen in einer Flucht',
        built: true,
        status: 'übernommen',
      },
      {
        id: 'b',
        label:
          'als Rezeptliste: Code in Schablone 14 px, Name in 40 px, rechts die Dauer (Handy: Name 30 px)',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
    ],
  },
  {
    number: 2408,
    title: 'Lesetext',
    summary:
      'Der Schritttext wird mit Mehl an den Händen gelesen: auf dem Beton steht er kräftiger, auf Papier bleibt er, wie er ist.',
    area: 'B',
    tryPath: '/rezepte/br-01-weizenbrot/#arbeitsplan',
    versions: [
      {
        id: 'a',
        label: 'Schritttext auf dem Beton in Gewicht 500, Text auf Papier bleibt 400',
        built: true,
        status: 'übernommen',
      },
    ],
  },
  {
    number: 2409,
    title: 'Masse und Linie',
    summary:
      'Die Display-Schrift bekommt eine zweite, leichtere Stufe aus derselben Familie: kleine Zeilen atmen, Unterzeilen werden Linie.',
    area: 'B',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'kleine Display-Zeilen von 16 bis 20 px in 800 statt 900',
        built: true,
      },
      {
        id: 'b',
        label: 'Unterzeilen der Umschalter in Display 400, 14 px, statt Mono',
        built: true,
      },
    ],
  },
];
