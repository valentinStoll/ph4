/**
 * The eye button of the bread table (breads-table.astro): on touch devices it
 * opens the real photo of the bread in a native modal `<dialog>` over the
 * page, with the X in the corner. The pattern of the crumb photos in "Welches
 * Mehl ergibt welches Brot?" (src/lib/crumbOverlay.ts, round 12, block 72),
 * with the words of a loaf photo: `showModal()` gives the focus trap, the
 * inert page and Esc; this adds the photo swap, closing by the X and by a tap
 * outside the photo, the scroll lock and the focus return to the eye button.
 */
import type { PageInitCleanup } from '../../../lib/pageInit';

const SCROLL_LOCK_CLASS = 'bread-overlay-open';

export function initBreadOverlay(root: HTMLElement): PageInitCleanup | void {
  const dialog = root.querySelector<HTMLDialogElement>('[data-bread-overlay]');
  if (!dialog) return;
  const image = dialog.querySelector<HTMLImageElement>('[data-bread-overlay-img]');
  const closeButton = dialog.querySelector<HTMLButtonElement>('[data-bread-overlay-close]');
  if (!image || !closeButton) return;

  const listeners = new AbortController();
  const { signal } = listeners;
  let opener: HTMLButtonElement | null = null;

  const open = (button: HTMLButtonElement) => {
    opener = button;
    const { photoSrc, photoWidth, photoHeight, bread } = button.dataset;
    if (!photoSrc) return;
    // TODO(valentin): "Foto: …" is a draft (screen readers only).
    dialog.setAttribute('aria-label', `Foto: ${bread ?? ''}`);
    image.src = photoSrc;
    image.alt = `Foto: ${bread ?? ''}`;
    image.width = Number(photoWidth);
    image.height = Number(photoHeight);
    button.setAttribute('aria-expanded', 'true');
    dialog.showModal();
    document.documentElement.classList.add(SCROLL_LOCK_CLASS);
    closeButton.focus();
  };

  const onClose = () => {
    document.documentElement.classList.remove(SCROLL_LOCK_CLASS);
    opener?.setAttribute('aria-expanded', 'false');
    opener?.focus();
    opener = null;
  };

  const eyes = root.querySelectorAll<HTMLButtonElement>('[data-bread-eye]');
  eyes.forEach((button) => {
    // Rendered hidden: shown only once it works; CSS limits it to touch.
    button.hidden = false;
    button.addEventListener('click', () => open(button), { signal });
  });
  closeButton.addEventListener('click', () => dialog.close(), { signal });
  // A tap outside the photo frame lands on the dialog element (its backdrop).
  dialog.addEventListener(
    'click',
    (event) => {
      if (event.target === dialog) dialog.close();
    },
    { signal },
  );
  dialog.addEventListener('close', onClose, { signal });

  return () => {
    listeners.abort();
    eyes.forEach((button) => (button.hidden = true));
    if (dialog.open) dialog.close();
    document.documentElement.classList.remove(SCROLL_LOCK_CLASS);
  };
}
