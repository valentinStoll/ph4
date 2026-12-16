/**
 * File names of the recipe PDFs (SPEC §8, Valentin round 3 C2): one PDF per
 * plan × amount factor, pre-generated at build time. Shared by the print page
 * route, the recipe page (server render and client script), the build and
 * dev scripts and the tests, so all of them agree on the names.
 *
 * The default plan at 1× keeps the plain recipe name (`br-01-weizenbrot.pdf`);
 * every other combination appends plan id and factor
 * (`br-01-weizenbrot-nacht-2x.pdf`, `br-01-weizenbrot-tag-1-5x.pdf`). A
 * decimal point is written as "-" so the names stay plain URL path segments.
 */

/** Factor as a file-name token: 2 → "2x", 1.5 → "1-5x", 0.5 → "0-5x". */
export function factorToken(factor: number): string {
  return `${String(factor).replace('.', '-')}x`;
}

/**
 * Base name (without ".pdf") of the sheet for one plan × factor. It is also
 * the print page path: /pdf/<name>/ renders /pdf/<name>.pdf.
 */
export function pdfSheetName(
  slug: string,
  planId: string,
  factor: number,
  defaultPlanId: string,
): string {
  if (planId === defaultPlanId && factor === 1) return slug;
  return `${slug}-${planId}-${factorToken(factor)}`;
}

/** Preview image of the default sheet (default plan, 1×); one per recipe. */
export function pdfPreviewName(slug: string): string {
  return `${slug}-preview.webp`;
}
