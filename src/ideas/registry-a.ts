/**
 * Ideas of area A (home page, navigation, page transition, global elements):
 * I-01 to I-07 from docs/ideen/17-auswahl.md. Owner: agent 18.
 * Set `built: false` in the commit that implements a version.
 */
import type { IdeaEntry } from './types';

export const IDEAS_A: IdeaEntry[] = [
  {
    number: 1,
    title: 'pH-Skala als Horizont',
    summary:
      'Eine dünne Skala von 0 bis 14 liegt im ersten Bildschirm der Startseite und trägt bei 4 einen blauen Strich, denn der Name der Seite ist ein Messwert und wird jetzt gemessen.',
    area: 'A',
    tryPath: '/',
    versions: [
      { id: 'a', label: 'Skala unter dem Logo, so breit wie das Logo', built: false },
      { id: 'b', label: 'Skala über die ganze Spalte, Logo und Laib auf der Linie', built: false },
      {
        id: 'c',
        label: 'nur Logo, Skala und Laib im ersten Bildschirm, die Skala zeichnet sich',
        built: false,
      },
    ],
  },
  {
    number: 2,
    title: 'Die Zeile geht auf',
    summary:
      'Beim Klick auf ein Rezept fahren die zwei Linien der Zeile auseinander und im Spalt liegt die Rezeptseite: der Einschnitt, der im Ofen aufgeht, als Seitenwechsel.',
    area: 'A',
    tryPath: '/#rezepte',
    versions: [
      {
        id: 'a',
        label: 'Linien fahren 8 px auseinander, der blaue Wischer startet aus der Zeile',
        built: false,
      },
      {
        id: 'b',
        label: 'ohne Blau: Linien fahren an die Ränder, der Name wandert in den Rezeptkopf',
        built: false,
      },
    ],
  },
  {
    number: 3,
    title: 'Foto aus dem Raster',
    summary:
      'Beim Zeigen auf einen Rezeptnamen erscheint das Brotfoto als wachsendes Punktraster statt durch Einblenden, sodass man das einzig Warme aus dem Kalten kommen sieht.',
    area: 'A',
    tryPath: '/#rezepte',
    versions: [
      { id: 'a', label: '0,35 s, Raster 4 px', built: false },
      { id: 'b', label: '0,7 s, Raster 7 px, gut sichtbare Punkte', built: false },
    ],
  },
  {
    number: 4,
    title: 'Explosionszeichnung des Laibs',
    summary:
      'In der FAQ-Gruppe „Backen & Aufbewahren“ steht der Laib als Explosionszeichnung mit Positionsnummern, die auch vor den passenden Fragen stehen, damit die lange FAQ einen Höhepunkt bekommt und man die Frage über das Bild findet.',
    area: 'A',
    tryPath: '/#gelernt',
    versions: [
      { id: 'a', label: 'reine Linienzeichnung, 220 px, vier Teile, vier Nummern', built: false },
      {
        id: 'b',
        label: 'ca. 360 px, Punktraster, Führungslinien, Nummer und Frage zeigen aufeinander',
        built: false,
      },
    ],
  },
  {
    number: 5,
    title: 'Equipment-Blatt',
    summary:
      'In der FAQ-Antwort zum Equipment stehen die Teile als Linienzeichnungen in einer Reihe, mit Maß nur dort, wo Valentin eines nennt, damit man beim Einkauf sieht, welche Größe gemeint ist.',
    area: 'A',
    tryPath: '/#gelernt',
    versions: [
      { id: 'a', label: 'je Zwischentitel eine kleine Linienzeichnung, ohne Maß', built: false },
      {
        id: 'b',
        label: 'ein Papierblatt mit vier Zeichnungen auf einer Grundlinie, mit Maß',
        built: false,
      },
    ],
  },
  {
    number: 6,
    title: 'Mehlmatrix',
    summary:
      'Im Mehl-Blatt beantwortet eine Kreuztabelle Mehl × Brot die Überschrift „Welches Mehl ergibt welches Brot?“ mit Punkten, damit man beim Einkaufen sieht, mit welchen Mehlen man die meisten Brote backen kann.',
    area: 'A',
    tryPath: '/#mehl-uebersicht',
    versions: [
      { id: 'a', label: 'Punkt ja oder nein, alle gleich groß', built: false },
      {
        id: 'b',
        label: 'Punktfläche zeigt den Anteil am Mehl, hohler Ring heißt „eins von diesen“',
        built: false,
      },
    ],
  },
  {
    number: 7,
    title: 'Soll und Ist (404)',
    summary:
      'Über dem flachen Laib der 404-Seite steht gestrichelt der Umriss des aufgegangenen Laibs, sodass sich der Witz selbst erklärt: gestrichelt heißt „später“.',
    area: 'A',
    tryPath: '/404/',
    versions: [
      { id: 'a', label: 'gestrichelter Umriss, dazu „soll“ und „ist“', built: false },
      { id: 'b', label: 'dazu die Fragen mit dem Etikett „ging schief“ als Liste', built: false },
    ],
  },
];
