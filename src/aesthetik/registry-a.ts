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
        built: false,
      },
      {
        id: 'c',
        label: 'Raster „Teig“ der Zeichnungen, die Punktgröße trägt das Licht',
        built: false,
      },
      { id: 'd', label: 'Schnittstapel: etwa 30 Profile auf einer Standlinie', built: false },
    ],
  },
];
