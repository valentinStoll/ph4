/** Placeholder that scripts/build-pdfs.mjs replaces with "<n> kb" in the built recipe page. */
export const PDF_SIZE_MARKER = '__PDF_SIZE__';

/**
 * Mono meta line of the PDF section. The build keeps the marker (filled in
 * after the PDFs exist, see scripts/build-pdfs.mjs); `astro dev` has no PDF
 * file to measure, so it omits the size and the marker never becomes visible.
 */
export function pdfMetaText(isDev: boolean): string {
  return isDev ? 'a4 · 1 seite' : `a4 · 1 seite · ${PDF_SIZE_MARKER}`;
}
