/**
 * Ideas of area B (recipe pages, starter page): I-08 to I-14 from
 * docs/ideen/17-auswahl.md. Created by agent 18 with every version open;
 * from then on the file belongs to agent 19.
 * Set `built: true` in the commit that implements a version (see
 * docs/ideen/koordination.md, "Eine Idee anmelden").
 */
import type { IdeaEntry } from './types';

const RECIPE_PATH = '/rezepte/br-01-weizenbrot/';

export const IDEAS_B: IdeaEntry[] = [
  {
    number: 8,
    title: 'Zeit als Strecke: Band im Kopf, Zeitplan „ab jetzt“',
    summary:
      'Die 2-px-Linie unter dem Rezeptkopf wird zum maßstäblichen Zeitband mit den Schraffuren der Legende und der Zeitplan lässt sich auf die eigene Uhr stellen, damit jede Rezeptseite im ersten Bildschirm anders aussieht und „wann muss ich anfangen?“ beantwortet ist.',
    area: 'B',
    tryPath: RECIPE_PATH,
    versions: [
      { id: 'a', label: 'nur das Band im Kopf, ohne Zahl und Wort', built: false },
      { id: 'b', label: 'dazu am Zeitplan der Umschalter „beispiel / ab jetzt“', built: false },
    ],
  },
  {
    number: 9,
    title: 'Der Zeitplan zeichnet sich',
    summary:
      'Kommt der Beispiel-Zeitplan ins Bild, wird er einmal mit gleichbleibender Geschwindigkeit freigelegt, sodass man in zwei Sekunden sieht, wo man etwas tun muss und wo man wartet.',
    area: 'B',
    tryPath: RECIPE_PATH,
    versions: [
      { id: 'a', label: '1 s, nur die Kante wandert', built: false },
      { id: 'b', label: '2,1 s, mit blauer Stiftlinie, Marken erscheinen am Stift', built: false },
    ],
  },
  {
    number: 10,
    title: 'Bäckerprozent-Maßstab',
    summary:
      'In der Stückliste zeigt ein Strich pro Zutat ihren Anteil am Mehl (Mehl = 100 %), damit man ohne Rechnen sieht, dass Ciabatta viel nasser ist als Weizenbrot.',
    area: 'B',
    tryPath: RECIPE_PATH,
    versions: [
      { id: 'a', label: 'eine Maßstabsleiste unter der letzten Zeile', built: false },
      { id: 'b', label: 'ein Strich pro Zeile, Skala am Fuß', built: false },
    ],
  },
  {
    number: 11,
    title: 'Zählwerk in der Stückliste',
    summary:
      'Beim Wechsel von Menge oder Mehl bewegen sich in der Gramm-Spalte nur die Ziffern, die sich ändern, sodass man ohne Farbe sieht, welche Zeilen sich geändert haben.',
    area: 'B',
    tryPath: RECIPE_PATH,
    versions: [
      { id: 'a', label: 'die Zahl springt in vier Schritten auf den neuen Wert', built: false },
      { id: 'b', label: 'Rollen je Ziffer, von rechts nach links versetzt', built: false },
    ],
  },
  {
    number: 12,
    title: 'Die Stückliste liest mit',
    summary:
      'Die Stückliste antwortet auf den Arbeitsgang, bei dem man gerade ist, damit man mit Teig an den Händen das Blatt nicht aufziehen muss.',
    area: 'B',
    tryPath: RECIPE_PATH,
    versions: [
      { id: 'a', label: 'am Handy zeigt die Leiste die Zutat des Schritts', built: false },
      { id: 'b', label: 'dazu am Laptop: Arbeitsgang und Zeile markieren einander', built: false },
    ],
  },
  {
    number: 13,
    title: 'Schnitt und Pegel am Arbeitsplan',
    summary:
      'Jedes Brot bekommt im Arbeitsplan eine Schnittzeichnung dort, wo Valentin ein Zentimeter-Maß nennt, und an der Stockgare einen Pegel mit zwei Marken, damit die zwei unsichersten Handgriffe ablesbar werden.',
    area: 'B',
    tryPath: RECIPE_PATH,
    versions: [
      { id: 'a', label: 'nur die Schnittzeichnung, 120 px, ein Maß in Blau', built: false },
      { id: 'b', label: 'Schnittzeichnung mit Punktraster, dazu der Pegel', built: false },
    ],
  },
  {
    number: 14,
    title: 'Glas am Maßstab',
    summary:
      'Die Marken „start“ und „×2“ des Starterglases laufen als Linien in ein Blatt Millimeterpapier weiter, auf dem das Zeitfenster „3–6 h“ als Bereich steht, sodass aus der Schleife ein Messgerät wird.',
    area: 'B',
    tryPath: '/starter/',
    versions: [
      {
        id: 'a',
        label: 'Marken verlängert, Toleranzbalken, Balken in der Merkhilfe',
        built: false,
      },
      { id: 'b', label: 'ein Papierblatt ersetzt die drei Zeilen', built: false },
      {
        id: 'c',
        label: 'dazu läuft ein Strich im Takt des Glases über die Zeitachse',
        built: false,
      },
    ],
  },
];
