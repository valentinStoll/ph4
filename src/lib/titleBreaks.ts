/**
 * Where a long recipe name breaks in the page title (Valentin's text pass,
 * 2026-12-22: the new names are longer). Automatic hyphenation picks
 * "Weizenrog-genbrot"; the name breaks between its words instead. The page
 * title and the hang tag set `hyphens: manual` (PageHero, ObjectTag), so only these places
 * break. Everywhere else (meta, link preview, list) the plain name stands.
 */
const BREAKS: Record<string, string> = {
  Halbvollkornbrot: 'Halbvoll\u00ADkornbrot',
  Weizenroggenbrot: 'Weizen\u00ADroggenbrot',
};

/** The name with soft hyphens at its breaks, or the name itself. */
export function titleWithBreaks(title: string): string {
  return BREAKS[title] ?? title;
}
