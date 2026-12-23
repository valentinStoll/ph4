/**
 * Where a long recipe name breaks in the page title (Valentin's text pass,
 * 2026-12-22: the new names are longer). Automatic hyphenation picks
 * "Weizenrog-genbrot"; the name breaks between its words instead. Valentin,
 * 2026-12-23: "Der Umbruch 'HALBVOLL-/KORNBROT' liest sich unglücklich. Wenn
 * getrennt werden muss, dann 'HALB-/VOLLKORNBROT'." The page title sets
 * `hyphens: manual` (PageHero), so only these places break. Everywhere else
 * (hang tag, meta, link preview, list) the plain name stands on one line.
 */
const BREAKS: Record<string, string> = {
  Halbvollkornbrot: 'Halb\u00ADvollkornbrot',
  Weizenroggenbrot: 'Weizen\u00ADroggenbrot',
};

/** The name with soft hyphens at its breaks, or the name itself. */
export function titleWithBreaks(title: string): string {
  return BREAKS[title] ?? title;
}

/**
 * Widths of a title that breaks at one place only, in em of its type (Big Shoulders Display 900,
 * uppercase, the wider of the desktop type with −0.01em tracking and the
 * phone type without): the whole name on one line and its longest line when
 * it breaks. PageHero sizes the title from them, so the name never breaks
 * anywhere else. tests/texte-u.spec.ts measures them.
 */
export interface TitleFit {
  whole: number;
  longest: number;
}

const FITS: Record<string, TitleFit> = {
  Halbvollkornbrot: { whole: 7.45, longest: 5.63 },
  Weizenroggenbrot: { whole: 7.58, longest: 4.77 },
  // Breaks at its own hyphen ("Sauerteig-" / "Toast"). In a narrow column
  // (large windows, tablets) automatic hyphenation made three lines of it
  // ("Sauer-" / "teig-" / "Toast").
  'Sauerteig-Toast': { whole: 6.53, longest: 4.32 },
};

export function titleFit(title: string): TitleFit | undefined {
  return FITS[title];
}
