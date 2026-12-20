/**
 * The eye buttons of the bread list (src/components/flour-finder/BreadList.astro): on touch devices an
 * eye opens the photo of that bread (of that variant) in a native modal
 * `<dialog>` over the page, with the X in the corner; a bread without a
 * photo shows the "foto folgt" area there, as everywhere on the site. The
 * pattern of the crumb photos in "Welches Mehl ergibt welches Brot?"
 * (src/lib/crumbOverlay.ts): `showModal()` gives the focus trap, the inert
 * page and Esc; this adds the photo swap, closing by the X and by a tap
 * outside the frame, the scroll lock and the focus return to the eye.
 */
import type { PageInitCleanup } from './pageInit';

const SCROLL_LOCK_CLASS = 'bread-photo-open';

export function initPhotoOverlay(root: HTMLElement): PageInitCleanup | void {
  const dialog = root.querySelector<HTMLDialogElement>('[data-photo-overlay]');
  if (!dialog) return;
  const image = dialog.querySelector<HTMLImageElement>('[data-photo-overlay-img]');
  const placeholder = dialog.querySelector<HTMLElement>('[data-photo-overlay-placeholder]');
  const pendingTag = dialog.querySelector<HTMLElement>('[data-photo-overlay-pending]');
  const closeButton = dialog.querySelector<HTMLButtonElement>('[data-photo-overlay-close]');
  if (!image || !placeholder || !closeButton) return;

  const listeners = new AbortController();
  const { signal } = listeners;
  let opener: HTMLButtonElement | null = null;

  const open = (button: HTMLButtonElement) => {
    opener = button;
    const { photoSrc, photoWidth, photoHeight, photoPending, photoName } = button.dataset;
    // TODO(valentin): "Foto: …" is a draft (screen readers only).
    const label = `Foto: ${photoName ?? ''}`;
    dialog.setAttribute('aria-label', label);
    image.hidden = !photoSrc;
    placeholder.hidden = Boolean(photoSrc);
    if (pendingTag) pendingTag.hidden = photoPending === undefined;
    if (photoSrc) {
      image.src = photoSrc;
      image.alt = label;
      image.width = Number(photoWidth);
      image.height = Number(photoHeight);
    }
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

  const eyes = root.querySelectorAll<HTMLButtonElement>('[data-photo-eye]');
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
