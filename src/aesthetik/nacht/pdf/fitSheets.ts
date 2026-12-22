/**
 * Scales every A4 sheet of the test page to the width of its frame. The
 * sheets are laid out at their print size (794 × 1123 px) and are the very
 * markup the sample PDFs are printed from (make-samples.mjs).
 */
const SHEET_WIDTH = 794;

export function startSheets(): void {
  const frames = document.querySelectorAll<HTMLElement>('[data-sheet-frame]');
  if (frames.length === 0) return;
  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const frame = entry.target as HTMLElement;
      frame.style.setProperty('--fit', String(entry.contentRect.width / SHEET_WIDTH));
    }
  });
  frames.forEach((frame) => observer.observe(frame));
}
