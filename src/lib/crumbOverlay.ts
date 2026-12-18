/**
 * Round 12, block 72: on touch devices each bread name in "Welches Mehl ergibt
 * welches Brot?" has a small eye button. Tapping it opens the crumb photo in a
 * native modal `<dialog>` over the page; without a photo the dialog shows
 * "foto folgt". `showModal()` gives the focus trap, the inert page and Esc;
 * this adds the photo swap, closing by the X and by a tap outside the photo,
 * the scroll lock and the focus return to the eye button.
 */
import type { PageInitCleanup } from './pageInit';

const SCROLL_LOCK_CLASS = 'crumb-overlay-open';

export function initCrumbOverlay(root: HTMLElement): PageInitCleanup | void {
  const dialog = root.querySelector<HTMLDialogElement>('[data-crumb-overlay]');
  if (!dialog) return;
  const image = dialog.querySelector<HTMLImageElement>('[data-crumb-overlay-img]');
  const placeholder = dialog.querySelector<HTMLElement>('[data-crumb-overlay-placeholder]');
  const title = dialog.querySelector<HTMLElement>('[data-crumb-overlay-title]');
  const closeButton = dialog.querySelector<HTMLButtonElement>('[data-crumb-overlay-close]');
  if (!image || !placeholder || !title || !closeButton) return;

  const listeners = new AbortController();
  const { signal } = listeners;
  let opener: HTMLButtonElement | null = null;

  const open = (button: HTMLButtonElement) => {
    opener = button;
    const { photoSrc, photoWidth, photoHeight, bread } = button.dataset;
    title.textContent = `Krume: ${bread ?? ''}`;
    if (photoSrc) {
      image.src = photoSrc;
      image.alt = `Anschnitt von ${bread ?? ''}`;
      image.width = Number(photoWidth);
      image.height = Number(photoHeight);
      image.hidden = false;
      placeholder.hidden = true;
    } else {
      image.removeAttribute('src');
      image.removeAttribute('width');
      image.removeAttribute('height');
      image.hidden = true;
      placeholder.hidden = false;
    }
    dialog.showModal();
    document.documentElement.classList.add(SCROLL_LOCK_CLASS);
    closeButton.focus();
  };

  const onClose = () => {
    document.documentElement.classList.remove(SCROLL_LOCK_CLASS);
    opener?.focus();
    opener = null;
  };

  const eyes = root.querySelectorAll<HTMLButtonElement>('[data-crumb-eye]');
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
