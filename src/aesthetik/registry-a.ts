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
      { id: 'a', label: 'Licht von einer Seite, eine Punktgröße', built: true },
      {
        id: 'b',
        label: 'Punktierstich: drei Punktgrößen, Ringe des Gärkorbs als Punktreihen',
        built: true,
      },
      {
        id: 'c',
        label: 'Raster „Teig“ der Zeichnungen, die Punktgröße trägt das Licht',
        built: true,
      },
      { id: 'd', label: 'Schnittstapel: etwa 30 Profile auf einer Standlinie', built: true },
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
        built: true,
      },
      {
        id: 'b',
        label:
          'Der Körper steht, der Schnitt wird gezogen und öffnet sich in zehn Schritten (auf 2202 a, b, c; ohne 2202 mit dem Laib von 2202b; nicht auf 2202d)',
        built: true,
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
        built: false,
      },
    ],
  },
];
