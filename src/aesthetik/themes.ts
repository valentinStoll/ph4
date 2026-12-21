/**
 * The three colour themes of the aesthetics round (`?thema=1` to `?thema=3`),
 * kept as an archive for the gallery. Valentin took theme 1 (Rohbau) over as
 * the site's own palette (src/styles/tokens.css, 2026-12-21). Themes 2 and 3
 * were not taken over; their palettes and the theme bridge laid over the
 * components no longer fit the new site (the black fridge of the schedule
 * turned white under them), so their files are gone and nothing can be
 * switched with `?thema=` any more.
 */
import type { ColourTheme } from './types';

export const THEMES: ColourTheme[] = [
  {
    id: 1,
    title: 'Rohbau',
    summary:
      'Dieselben Stoffe, weiter auseinander: dunklere Wand, helleres Blatt, tieferes Schwarz. Das Blatt liegt sichtbar auf der Wand.',
    built: true,
    status: 'übernommen',
  },
  {
    id: 2,
    title: 'Rauch',
    summary:
      'Ton in Ton aus warmem Greige und Rauchschwarz: Die Wand wirkt wie Putz, Blau bleibt die einzige Farbe.',
    built: false,
    status: 'nach Übernahme nicht mehr schaltbar',
  },
  {
    id: 3,
    title: 'Gusseisen',
    summary:
      'Die Wand ist der Topf: fast schwarz, Papier ist das Licht, und der Akzent ist ein Krustenton statt Blau.',
    built: false,
    status: 'nach Übernahme nicht mehr schaltbar',
  },
];
