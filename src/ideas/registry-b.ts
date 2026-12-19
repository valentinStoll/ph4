/**
 * Ideas of area B (recipe pages, starter page): I-08 to I-14 from
 * docs/ideen/17-auswahl.md. Created by agent 18 with every version open;
 * from then on the file belongs to agent 19.
 * Set `built: true` in the commit that implements a version (see
 * docs/ideen/koordination.md, "Eine Idee anmelden").
 */
import type { IdeaEntry } from './types';

export const IDEAS_B: IdeaEntry[] = [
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
        built: true,
      },
      { id: 'b', label: 'ein Papierblatt ersetzt die drei Zeilen', built: true },
      {
        id: 'c',
        label: 'dazu läuft ein Strich im Takt des Glases über die Zeitachse',
        built: true,
      },
    ],
  },
];
