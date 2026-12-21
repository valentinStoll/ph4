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
  { id: 2, title: 'Thema 2', summary: 'Palette folgt.', built: false },
  { id: 3, title: 'Thema 3', summary: 'Palette folgt.', built: false },
];
