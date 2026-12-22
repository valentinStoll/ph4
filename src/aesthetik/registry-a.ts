/**
 * Proposals of area A of the aesthetics round (docs/aesthetik/25-auswahl.md).
 * Owner: builder 26. Add an entry per selected proposal with all its versions
 * (`built: false`); set `built: true` in the commit that implements a version.
 */
import type { StyleProposal } from './types';

export const STYLES_A: StyleProposal[] = [
  {
    number: 2202,
    title: 'Der Laib: Licht, Punkt, Rand',
    summary:
      'Der Laib der Startseite bekommt Licht von links oben, einen Schatten zum Aufliegen und einen Rand, der aus dem Ende der Punkte entsteht.',
    area: 'A',
    tryPath: '/',
    versions: [
      {
        id: 'a',
        label: 'Licht von einer Seite, eine Punktgröße',
        built: true,
        status: 'übernommen',
      },
      {
        id: 'b',
        label: 'Punktierstich: drei Punktgrößen, Ringe des Gärkorbs als Punktreihen',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'c',
        label: 'Raster „Teig“ der Zeichnungen, die Punktgröße trägt das Licht',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'd',
        label: 'Schnittstapel: etwa 30 Profile auf einer Standlinie',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
    ],
  },
  {
    number: 2305,
    title: 'Der Laib: der Einschnitt geht auf',
    summary:
      'Der Laib blendet nicht mehr ein und aus: Er steht, und was sich bewegt, ist der Einschnitt, langsam und mit langer Pause.',
    area: 'A',
    tryPath: '/',
    versions: [
      {
        id: 'a',
        label:
          'Der heutige Laib ohne Blenden: geht auf, hält 6,3 s, springt hart zurück (ruht, solange 2202 an ist)',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'b',
        label:
          'Der Körper steht, der Schnitt wird gezogen und öffnet sich in zehn Schritten (auf 2202 a, b, c; ohne 2202 mit dem Laib von 2202b; nicht auf 2202d)',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
    ],
  },
  {
    number: 2204,
    title: 'Der Backschritt als Eisen',
    summary:
      'Der Backschritt ist die eine schwarze Fläche im Arbeitsplan, mit der Backtemperatur als größter Zahl.',
    area: 'A',
    tryPath: '/rezepte/br-01-weizenbrot/#arbeitsplan',
    versions: [
      {
        id: 'a',
        label: 'Schwarzer Kopf: Phase und erste Backtemperatur im schwarzen Feld',
        built: true,
      },
      {
        id: 'b',
        label: 'Der ganze Schritt schwarz mit feiner Rille, Temperaturen groß',
        built: true,
      },
    ],
  },
  {
    number: 2203,
    title: 'Das Starterglas: Zeichen mit Aufgabe',
    summary:
      'Das Glas bekommt Kontrast, eine Skala und einen Inhalt aus vier Zeichen, von denen jedes etwas bedeutet. Am Handy steht das kleine Glas ohne Skala, Schriftfeld und Legende.',
    area: 'A',
    tryPath: '/starter/',
    versions: [
      {
        id: 'a',
        label: 'Kontrast und Skala: Zeichen kräftiger und größer, Wand aus Rahmenzeichen',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'b',
        label: 'Vier Zeichen: Teig, kleine Blase, große Blase, Oberfläche, mit Legende (Entwurf)',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'c',
        label:
          'Glas gezeichnet: 2-px-Linie, Skala, Schriftfeld mit der Stufe, „×2“ als blaue Linie',
        built: true,
        status: 'übernommen',
      },
    ],
  },
  {
    number: 2306,
    title: 'Das Starterglas: Blasen steigen, der Pegel rastet',
    summary:
      'Die Zeichen im Glas stehen ruhig, der Pegel steigt Zeile für Zeile, und am Höchststand hält das Glas 4,2 s.',
    area: 'A',
    tryPath: '/starter/',
    versions: [
      {
        id: 'a',
        label: 'Ruhige Zeichen und Pause: jede Stelle behält ihr Zeichen, nur der Pegel rastet',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'b',
        label:
          'Blasen steigen als Lücken und platzen an der Oberfläche, die Pegelmarke rastet auf „×2“ (ohne 2203 im Glas von 2203b)',
        built: true,
        status: 'übernommen',
      },
    ],
  },
  {
    number: 2205,
    title: 'Das Mehl-Blatt als Blatt mit Linien',
    summary:
      'Runde Karten, Punktlinien und blaues Kleingedrucktes im Mehl-Blatt weichen einer Tabelle, wie die Stückliste eine ist. Blau steht nur noch für die Auswahl.',
    area: 'A',
    tryPath: '/mehl/',
    versions: [
      {
        id: 'a',
        label:
          'Eckig und Tinte: 2-px-Linie je Mühle, durchgezogene Führungslinie, kein blauer Text',
        built: true,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'b',
        label: 'Wie die Stückliste: schwarzer Kopf, Zeilen mit Linien, Nummer, Wert rechtsbündig',
        built: true,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
    ],
  },
  {
    number: 2207,
    title: '„foto folgt“ als Linie',
    summary:
      'Der Fotoplatz ohne Foto wird ein gestrichelter Rahmen statt einer hellen Fläche. Gilt für Rezeptkopf und Detailfoto; die kleinen Vorschaubilder über Text behalten ihren Papiergrund.',
    area: 'A',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'Rahmen: gestrichelt, 2 px, der Beton scheint durch, das Bleistiftwort bleibt',
        built: true,
        status: 'übernommen',
      },
      {
        id: 'b',
        label: 'Marke: 1-px-Rahmen mit gepunkteten Diagonalen, „foto folgt“ als Marke in der Ecke',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
    ],
  },
  {
    number: 2206,
    title: 'Der Anhänger als Chargenzettel',
    summary:
      'Der Anhänger an der Überschrift bekommt eine kräftigere Öse und Schnur und, in b, die Ordnung eines Chargenzettels. Position, Neigung und alle Angaben bleiben.',
    area: 'A',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'Linie und Schnur: Öse mit 2-px-Rand, Schnur 2 px stark, Felder und Schrift bleiben',
        built: true,
      },
      {
        id: 'b',
        label:
          'Chargenzettel: schwarzer Kopf mit Name und Blattnummer, darunter eine Zeile je Angabe',
        built: true,
      },
    ],
  },
  {
    number: 2307,
    title: 'Der Anhänger schwingt einmal aus',
    summary:
      'Der Anhänger pendelt nicht mehr ohne Ende. Er schwingt einmal aus und hängt dann still bei 3°. Gilt auch zusammen mit 2206.',
    area: 'A',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'Klingt ab: drei Halbschwingungen mit fallender Weite, 7,8 s, dann Ruhe',
        built: false,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'b',
        label:
          'Losgelassen: beginnt 4° neben der Ruhelage, klingt in 5,25 s ab, Zeigen oder Tippen stößt ihn an',
        built: true,
        status: 'übernommen',
      },
    ],
  },
  {
    number: 2303,
    title: 'Der Kasten im Arbeitsplan: harter Schritt',
    summary:
      'Die Bilder im Kasten wechseln hart statt in einer Überblendung, das letzte Bild hält doppelt so lang. In b zeichnet sich das erste Bild einmal.',
    area: 'A',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label:
          'Harter Schritt: Bild, Wort und Zähler wechseln zugleich, das letzte Bild hält doppelt',
        built: true,
      },
      {
        id: 'b',
        label: 'Gezeichnet: das erste Bild zeichnet sich einmal, Kanten, feine Linien, Maß, Wort',
        built: true,
      },
    ],
  },
  {
    number: 2210,
    title: 'Notizen: weniger offen',
    summary:
      'Im Arbeitsplan bleibt je Phase die erste Bleistiftnotiz offen. Jede weitere wartet als kleine Bleistiftmarke und öffnet sich an ihrem alten Platz. Kein Notiztext ändert sich.',
    area: 'A',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'Marke: erste Notiz je Phase offen, jede weitere als Marke „notiz“ (Entwurf)',
        built: true,
      },
    ],
  },
  {
    number: 2208,
    title: 'Die Schildzeile unter dem Laib',
    summary:
      'Unter dem Laib der Startseite steht ein trockenes Schild: Name, Zutaten, Maße. Alle Angaben kommen aus den Daten von BR-01. Die Zuordnung zum Brot ist Entwurf.',
    area: 'A',
    tryPath: '/',
    versions: [
      {
        id: 'a',
        label: 'Eine Zeile: Mono in Tinte unter der Maßangabe, Name und Zutaten',
        built: true,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
      {
        id: 'b',
        label: 'Schild: kleines Papierschild mit 2-px-Rand, Name, Blattnummer, Zutaten, Maße',
        built: true,
        status: 'nach Übernahme nicht mehr schaltbar',
      },
    ],
  },
  {
    number: 2212,
    title: 'Nummern an den Zeichnungen, Schraffur für Eisen',
    summary:
      'Jeder Kasten im Arbeitsplan trägt die Nummer seines Schritts. In b ist das geschnittene Gusseisen des Topfs schraffiert statt vollschwarz.',
    area: 'A',
    tryPath: '/rezepte/br-01-weizenbrot/',
    versions: [
      {
        id: 'a',
        label: 'Nummer: kleines schwarzes Feld mit der Schrittnummer oben links am Kasten',
        built: true,
        status: 'übernommen',
      },
      {
        id: 'b',
        label: 'Eisen: wie a, dazu Topf und Deckel im Schnitt unter 45° schraffiert',
        built: true,
      },
    ],
  },
];
