/** Placeholder that scripts/build-pdfs.mjs replaces with "<n> kb" in the built recipe page. */
export const PDF_SIZE_MARKER = '__PDF_SIZE__';

/**
 * Text next to the PDF link. The build keeps the marker (filled in after the
 * PDFs exist); `astro dev` has no PDF file to measure, so it shows plain "pdf"
 * and the marker never becomes visible.
 */
export function pdfMetaText(isDev: boolean): string {
  return isDev ? 'pdf' : `pdf · ${PDF_SIZE_MARKER}`;
}
