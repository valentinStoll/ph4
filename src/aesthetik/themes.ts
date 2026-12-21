/**
 * The three colour themes of the aesthetics round (`?thema=1` to `?thema=3`).
 * Owner: whoever builds the palettes (agent 24 proposes, a builder implements).
 * A theme overrides only CSS custom properties, in
 * src/aesthetik/themes/thema-<id>.css under `html[data-thema='<id>']`.
 * Set `built: true`, a title and a sentence once the file holds the palette.
 */
import type { ColourTheme } from './types';

export const THEMES: ColourTheme[] = [
  {
    id: 1,
    title: 'Rohbau',
    summary:
      'Dieselben Stoffe, weiter auseinander: dunklere Wand, helleres Blatt, tieferes Schwarz. Das Blatt liegt sichtbar auf der Wand.',
    built: true,
  },
  {
    id: 2,
    title: 'Rauch',
    summary:
      'Ton in Ton aus warmem Greige und Rauchschwarz: Die Wand wirkt wie Putz, Blau bleibt die einzige Farbe.',
    built: true,
  },
  {
    id: 3,
    title: 'Gusseisen',
    summary:
      'Die Wand ist der Topf: fast schwarz, Papier ist das Licht, und der Akzent ist ein Krustenton statt Blau.',
    built: true,
  },
];
