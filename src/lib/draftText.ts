/**
 * Draft marking of texts (B-107). Some content texts start with "Entwurf: "
 * so the TEXTE export shows what Valentin still has to approve. The marker
 * stays in the data but is never rendered: every page and the PDF sheets
 * pass such texts through stripDraftMarker.
 */
/** Marker of text that Valentin still has to write. */
export const TODO_MARKER = 'TODO(valentin)';

const LEADING_TODO_MARKER = /^TODO\(valentin\):\s*/;

const DRAFT_MARKER = /^Entwurf:\s*/;

/** The text without a leading "Entwurf: " marker. */
export function stripDraftMarker(text: string): string {
  return text.replace(DRAFT_MARKER, '');
}

/**
 * The text without a leading "TODO(valentin): " marker (go-live: no TODO text
 * visible to readers). For texts that are complete but not yet confirmed by
 * Valentin, such as the bake-time hints (already labelled "schätzung"); the
 * marker stays in the data.
 */
export function stripTodoMarker(text: string): string {
  return text.replace(LEADING_TODO_MARKER, '');
}
