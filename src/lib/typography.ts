const NBSP = ' ';
/** Word joiner: forbids the line break the browser would allow after a dash. */
const WORD_JOINER = '⁠';

/**
 * Keeps the two flours of a blend together ("Weizen + Dinkel"), so a name
 * that needs two lines never leaves "+ Dinkel" alone on the second (review
 * HP K1, 2026-12-23). Typographic only, the wording is untouched.
 */
export function glueBlend(text: string): string {
  return text.replaceAll(' + ', `${NBSP}+${NBSP}`);
}

/**
 * Keeps a number and its unit on one line ("30 %", "250 °C", "2 h") and keeps
 * ranges together ("30–40 %"): replaces the plain space between a digit and a
 * short unit with a non-breaking space and glues "number–number" with a word
 * joiner. Sizes stay whole as well: "25 × 15" and "ø 22" (round 7, basket line).
 * A count stays with its noun in "In 2 Streifen teilen" (Valentin, 2026-12-23,
 * K4 line check: "2 Streifen soll zusammenbleiben"). Typographic only, the
 * wording is untouched.
 */
export function glueUnits(text: string): string {
  return text
    .replace(/(\d) (%|°C|°|h|g|kg|ml|l|min|cm)(?![\p{L}\d])/gu, `$1${NBSP}$2`)
    .replace(/(\d)([–-])(\d)/g, `$1$2${WORD_JOINER}$3`)
    .replace(/(\d) × (\d)/g, `$1${NBSP}×${NBSP}$2`)
    .replace(/ø (\d)/g, `ø${NBSP}$1`)
    .replace(/(\d) (streifen)(?![\p{L}\d])/giu, `$1${NBSP}$2`);
}

/**
 * Keeps a hyphenated word whole ("550 S-Fit" never breaks into "S-" / "Fit"):
 * a word joiner after a hyphen between two letters (review P-14).
 * Typographic only, the wording is untouched.
 */
export function glueHyphens(text: string): string {
  return text.replace(/(\p{L})-(\p{L})/gu, `$1-${WORD_JOINER}$2`);
}

/** Soft hyphen: a break the browser takes only where the word does not fit. */
const SOFT_HYPHEN = '\u00AD';

/**
 * Lets a long flour name break between its parts where it does not fit its
 * column ("Weizen-" / "vollkornmehl" in a narrow Stückliste, 1024 to 1100px;
 * before, the word ran past the sheet's edge). The same joint as the flour
 * bags' labels (FlourBag.astro) and the recipe titles (titleBreaks.ts): never
 * where automatic hyphenation would. Typographic only, the wording is
 * untouched; where the name fits, nothing changes.
 */
export function breakFlourCompounds(text: string): string {
  return text.replace(/(?<=\p{Ll})vollkorn/gu, `${SOFT_HYPHEN}vollkorn`);
}
