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
        built: false,
      },
    ],
  },
];
