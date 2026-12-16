/**
 * Mobile parts-list sheet (task 3.3): opens/closes the native modal
 * `<dialog>` from the fixed bottom bar. `showModal()` provides the focus trap,
 * the inert background and Esc; this adds the slide (`data-state`), backdrop
 * click, scroll lock and focus return to the bar. Under reduced motion the
 * sheet opens and closes instantly. The sheet closes when the viewport grows
 * past the mobile breakpoint.
 */
import { REDUCED_MOTION_QUERY, type PageInitCleanup } from './pageInit';

const MOBILE_QUERY = '(max-width: 767px)';
const SCROLL_LOCK_CLASS = 'parts-sheet-open';
/** Fallback if `transitionend` never fires (slide is .45s). */
const CLOSE_FALLBACK_MS = 600;

export function initPartsSheet(root: HTMLElement): PageInitCleanup | void {
  const bar = root.querySelector<HTMLButtonElement>('[data-parts-bar]');
  const dialog = root.querySelector<HTMLDialogElement>('[data-parts-sheet-dialog]');
  if (!bar || !dialog) return;

  const closeButton = dialog.querySelector<HTMLButtonElement>('[data-parts-close]');
  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
  const mobile = window.matchMedia(MOBILE_QUERY);
  let closing = false;
  let fallbackTimer: number | undefined;

  const open = () => {
    if (dialog.open) return;
    dialog.showModal();
    document.documentElement.classList.add(SCROLL_LOCK_CLASS);
    bar.setAttribute('aria-expanded', 'true');
    // Next frame: the closed transform must be painted once to slide in.
    requestAnimationFrame(() => {
      dialog.dataset.state = 'open';
    });
    closeButton?.focus();
  };

  /** Ends a close: runs once from `transitionend` or the fallback timer. */
  const finishClose = () => {
    window.clearTimeout(fallbackTimer);
    dialog.removeEventListener('transitionend', onTransitionEnd);
    closing = false;
    if (!dialog.open) return;
    dialog.close();
    delete dialog.dataset.state;
    document.documentElement.classList.remove(SCROLL_LOCK_CLASS);
    bar.setAttribute('aria-expanded', 'false');
    bar.focus();
  };

  // Transitions of children bubble up: only the sheet's own slide counts.
  function onTransitionEnd(event: TransitionEvent) {
    if (event.target === dialog) finishClose();
  }

  const close = () => {
    if (!dialog.open || closing) return;
    if (reducedMotion.matches) {
      finishClose();
      return;
    }
    closing = true;
    dialog.dataset.state = 'closing';
    dialog.addEventListener('transitionend', onTransitionEnd);
    fallbackTimer = window.setTimeout(finishClose, CLOSE_FALLBACK_MS);
  };

  const onBarClick = () => open();
  const onDialogClick = (event: MouseEvent) => {
    // A click on the backdrop is dispatched on the dialog element itself.
    if (event.target === dialog) close();
  };
  const onCancel = (event: Event) => {
    event.preventDefault();
    close();
  };
  const onViewportChange = () => {
    if (!mobile.matches && dialog.open) finishClose();
  };

  bar.addEventListener('click', onBarClick);
  closeButton?.addEventListener('click', close);
  dialog.addEventListener('click', onDialogClick);
  dialog.addEventListener('cancel', onCancel);
  mobile.addEventListener('change', onViewportChange);

  return () => {
    bar.removeEventListener('click', onBarClick);
    closeButton?.removeEventListener('click', close);
    dialog.removeEventListener('click', onDialogClick);
    dialog.removeEventListener('cancel', onCancel);
    mobile.removeEventListener('change', onViewportChange);
    window.clearTimeout(fallbackTimer);
    dialog.removeEventListener('transitionend', onTransitionEnd);
    document.documentElement.classList.remove(SCROLL_LOCK_CLASS);
  };
}
