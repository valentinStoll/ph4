/**
 * Mobile parts-list sheet (task 3.3): opens/closes the native modal
 * `<dialog>` from the fixed bottom bar. `showModal()` provides the focus trap,
 * the inert background and Esc; this adds the slide (`data-state`), backdrop
 * click, scroll lock and focus return to the bar. Under reduced motion the
 * sheet opens and closes instantly. The sheet closes when the viewport grows
 * past the mobile breakpoint.
 *
 * N5-04b "Das Blatt am Finger" (Valentin, 2026-12-22: "übernehmen"): the
 * black bar can also be pulled up, and the open sheet pulled down at its own
 * bar. The sheet follows the finger one to one (its bar lies on the bar of
 * the page at the start), the dimming follows the opening. Let go: it goes on
 * in the direction of the finger when that was faster than 0.4 px per ms,
 * else to the nearer end, at the speed of the finger but at least 1.2 px per
 * ms, straight, 0.08 to 0.25 s, and stops hard. A movement of less than 6 px
 * is a tap and the buttons work as before. Both bars take no page scroll
 * (`touch-action: none`), so a pull never scrolls the page. Reduced motion:
 * the sheet still follows the finger (that is the finger, not an animation)
 * and stands at its end at once on release.
 */
import { MOBILE_QUERY, REDUCED_MOTION_QUERY, type PageInitCleanup } from './pageInit';

const SCROLL_LOCK_CLASS = 'parts-sheet-open';
/** Fallback if `transitionend` never fires (the closing slide is --dur-half, 0.35s). */
const CLOSE_FALLBACK_MS = 600;
/** A release faster than this goes on in its direction (px per ms). */
export const FLICK_PX_PER_MS = 0.4;
/** Slowest travel after a release (px per ms). */
export const RELEASE_PX_PER_MS = 1.2;
/** The travel after a release takes between these (ms). */
export const RELEASE_MIN_MS = 80;
export const RELEASE_MAX_MS = 250;
/** A pointer that moved less than this was a tap (px). */
const TAP_PX = 6;
/** The click that follows a pull (at most this long after it) is not a tap. */
const SWALLOW_CLICK_MS = 400;

export function initPartsSheet(root: HTMLElement): PageInitCleanup | void {
  const bar = root.querySelector<HTMLButtonElement>('[data-parts-bar]');
  const dialog = root.querySelector<HTMLDialogElement>('[data-parts-sheet-dialog]');
  if (!bar || !dialog) return;

  const closeButton = dialog.querySelector<HTMLButtonElement>('[data-parts-close]');
  const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
  const mobile = window.matchMedia(MOBILE_QUERY);
  let closing = false;
  let fallbackTimer: number | undefined;
  /** All listeners register with this signal; cleanup aborts it. */
  const listeners = new AbortController();
  const { signal } = listeners;

  /** A pull just ended: the click it may cause is no tap (until the next press). */
  let swallowUntil = 0;

  /** Opens the modal sheet; a pull opens it without the slide (the finger moves it). */
  const open = (pulled = false) => {
    if (dialog.open) return;
    if (pulled) dialog.dataset.state = 'dragging';
    dialog.showModal();
    document.documentElement.classList.add(SCROLL_LOCK_CLASS);
    bar.setAttribute('aria-expanded', 'true');
    // Next frame: the closed transform must be painted once to slide in.
    if (pulled) {
      // The dialog's autofocus would ring the bar under the finger; the
      // focus comes when the sheet stands (settlePull).
      (document.activeElement as HTMLElement | null)?.blur();
      return;
    }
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

  // ---- N5-04b: the sheet on the finger ----
  let pull: {
    id: number;
    startY: number;
    from: 'bar' | 'sheet';
    moved: number;
    /** The sheet follows (the pull has passed TAP_PX in its direction). */
    started: boolean;
    /** translateY of the sheet when the pull started (px). */
    base: number;
    /** Last places of the finger: [time, y]. */
    track: [number, number][];
  } | null = null;
  let release: number | undefined;
  let sheetY = 0;

  /** The sheet's bar lies on the page's bar: the sheet is open by this much less than its height. */
  const closedY = () =>
    Math.max(1, dialog.offsetHeight - Math.round(bar.getBoundingClientRect().height));
  const setSheetY = (y: number) => {
    sheetY = y;
    dialog.style.transform = `translateY(${y}px)`;
    dialog.style.setProperty('--parts-sheet-open', String(1 - y / closedY()));
  };
  const clearPullStyles = () => {
    dialog.style.removeProperty('transform');
    dialog.style.removeProperty('--parts-sheet-open');
  };

  /** The sheet stands at its end: open (in place) or closed (gone at once). */
  const settlePull = (isOpen: boolean) => {
    release = undefined;
    clearPullStyles();
    if (isOpen) {
      dialog.dataset.state = 'open';
      closeButton?.focus();
    } else {
      finishClose();
    }
  };

  const onPullStart = (event: PointerEvent) => {
    if (!mobile.matches || !event.isPrimary || event.button !== 0) return;
    const from = event.currentTarget === bar ? 'bar' : 'sheet';
    if (from === 'sheet' && (!dialog.open || closing)) return;
    if (release !== undefined) {
      cancelAnimationFrame(release);
      release = undefined;
    }
    swallowUntil = 0;
    pull = {
      id: event.pointerId,
      startY: event.clientY,
      from,
      moved: 0,
      started: false,
      base: 0,
      track: [],
    };
  };

  const onPullMove = (event: PointerEvent) => {
    if (!pull || event.pointerId !== pull.id) return;
    const dy = event.clientY - pull.startY;
    pull.moved = Math.max(pull.moved, Math.abs(dy));
    if (!pull.started) {
      if (pull.moved < TAP_PX) return;
      // The bar is pulled up, the open sheet down; the other way is no pull.
      if ((pull.from === 'bar' && dy > 0) || (pull.from === 'sheet' && dy < 0)) {
        pull = null;
        return;
      }
      pull.started = true;
      if (pull.from === 'bar') {
        open(true);
        pull.base = closedY();
      } else {
        dialog.dataset.state = 'dragging';
        pull.base = 0;
      }
    }
    setSheetY(Math.min(closedY(), Math.max(0, pull.base + dy)));
    pull.track.push([event.timeStamp, event.clientY]);
    if (pull.track.length > 6) pull.track.shift();
  };

  const onPullEnd = (event: PointerEvent) => {
    if (!pull || event.pointerId !== pull.id) return;
    const { started, track } = pull;
    pull = null;
    if (!started) return; // a tap: the click does the rest
    swallowUntil = event.timeStamp + SWALLOW_CLICK_MS;
    // Speed of the finger over its last samples, downwards positive (px per ms).
    const first = track[0];
    const last = track[track.length - 1];
    const speed =
      event.type === 'pointerup' && first && last && last[0] > first[0]
        ? (last[1] - first[1]) / (last[0] - first[0])
        : 0;
    const end = closedY();
    const toOpen = Math.abs(speed) > FLICK_PX_PER_MS ? speed < 0 : sheetY <= end / 2;
    const target = toOpen ? 0 : end;
    const distance = Math.abs(target - sheetY);
    if (reducedMotion.matches || distance < 1) {
      settlePull(toOpen);
      return;
    }
    const duration = Math.min(
      RELEASE_MAX_MS,
      Math.max(RELEASE_MIN_MS, distance / Math.max(Math.abs(speed), RELEASE_PX_PER_MS)),
    );
    const startY = sheetY;
    const startTime = performance.now();
    // Linear, at the speed of the finger: a hard stop at the end.
    const step = (now: number) => {
      const share = Math.min(1, (now - startTime) / duration);
      setSheetY(startY + (target - startY) * share);
      if (share < 1) release = requestAnimationFrame(step);
      else settlePull(toOpen);
    };
    release = requestAnimationFrame(step);
  };

  const onBarClick = () => {
    if (performance.now() < swallowUntil) return;
    open();
  };
  const onCloseClick = () => {
    if (performance.now() < swallowUntil) return;
    close();
  };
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

  bar.addEventListener('click', onBarClick, { signal });
  closeButton?.addEventListener('click', onCloseClick, { signal });
  bar.addEventListener('pointerdown', onPullStart, { signal });
  closeButton?.addEventListener('pointerdown', onPullStart, { signal });
  // The bar turns inert once the sheet is open: follow the finger on the window.
  window.addEventListener('pointermove', onPullMove, { signal, capture: true });
  window.addEventListener('pointerup', onPullEnd, { signal, capture: true });
  window.addEventListener('pointercancel', onPullEnd, { signal, capture: true });
  dialog.addEventListener('click', onDialogClick, { signal });
  dialog.addEventListener('cancel', onCancel, { signal });
  mobile.addEventListener('change', onViewportChange, { signal });

  return () => {
    listeners.abort();
    if (release !== undefined) cancelAnimationFrame(release);
    window.clearTimeout(fallbackTimer);
    dialog.removeEventListener('transitionend', onTransitionEnd);
    document.documentElement.classList.remove(SCROLL_LOCK_CLASS);
  };
}
