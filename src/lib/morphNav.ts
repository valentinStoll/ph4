/**
 * MorphNav behaviour (SPEC §3, reference Motion4-Navigation b / Motion6-Nav-Ausloeser c).
 *
 * Progressive enhancement of the markup rendered by MorphNav.astro: a fixed
 * pill top centre (wordmark link "pH4" + "rezepte +" button) that morphs into
 * a panel with the list of links. While open the frame is a modal dialog
 * (focus trapped, everything else inert, Esc closes and returns focus to the
 * pill). The pill hides on scroll down and returns on scroll up, never while
 * open or focused.
 *
 * Morph: the frame's width/height are animated between measured pixel sizes
 * (closed pill → open panel and back); the panel itself has a fixed width
 * and is clipped by the frame meanwhile, so its content never reflows.
 * Reduced motion: no morph, open/close and hide/show switch instantly.
 * The panel exists in the DOM only while the nav is not closed (cloned from
 * the <template> in the markup).
 */
import { REDUCED_MOTION_QUERY } from './pageInit';

/** closed → opening → open → closing → closed */
type MorphPhase = 'closed' | 'opening' | 'open' | 'closing';

interface FrameSize {
  width: number;
  height: number;
}

/** Morph duration in ms (SPEC §3 ~.5s); CSS uses the same value. */
export const MORPH_MS = 500;
/** The pill stays visible above this scroll offset (px). */
const HIDE_AFTER_PX = 120;
/** Ignore scroll jitter smaller than this (px). */
const SCROLL_DELTA_PX = 6;
/** How long the tap that dismissed the open nav stays swallowed (ms). */
export const SWALLOW_CLICK_MS = 500;

const FOCUSABLE = 'a[href], button:not([disabled])';

const prefersReducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;

function isCurrentPage(href: string): boolean {
  const normalize = (path: string) => path.replace(/\/+$/, '');
  return (
    normalize(new URL(href, window.location.href).pathname) === normalize(window.location.pathname)
  );
}

function focusableElementsIn(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE));
}

/** Binds one `.morph-nav` element; returns the cleanup for the page swap. */
export function initMorphNav(root: HTMLElement): () => void {
  const frame = root.querySelector<HTMLElement>('.morph-nav__frame');
  const toggle = root.querySelector<HTMLButtonElement>('[data-morph-nav-toggle]');
  const toggleLabel = root.querySelector<HTMLElement>('[data-morph-nav-label]');
  const toggleIcon = root.querySelector<HTMLElement>('[data-morph-nav-icon]');
  const template = root.querySelector<HTMLTemplateElement>('template[data-morph-nav-panel]');
  const bar = frame?.querySelector<HTMLElement>('.morph-nav__bar');
  if (!frame || !bar || !toggle || !toggleLabel || !toggleIcon || !template) return () => {};

  /** Every listener below registers with this signal; cleanup aborts it once. */
  const listeners = new AbortController();
  const { signal } = listeners;

  let phase: MorphPhase = 'closed';
  let scrolledAway = false;
  let focusInside = false;
  let panel: HTMLElement | null = null;
  let closedSize: FrameSize | null = null;
  /** Size the opening morph starts from (the pill, or mid-close size). */
  let morphStart: FrameSize | null = null;
  let cancelMorph: (() => void) | null = null;
  let cancelModal: (() => void) | null = null;
  /** Removes the pending outside-tap click swallow (and its timer), if any. */
  let stopSwallowing: (() => void) | null = null;

  const isOpen = () => phase === 'opening' || phase === 'open';

  /** Reflects scroll/focus state on the pill. */
  const renderPill = () => {
    const hidden = scrolledAway && phase === 'closed' && !focusInside;
    root.classList.toggle('morph-nav--hidden', hidden);
  };

  /** Animates the frame from its current size to `target`, then calls `done`. */
  const morphTo = (target: FrameSize, done: () => void) => {
    cancelMorph?.();
    const from = frame.getBoundingClientRect();
    frame.classList.add('morph-nav__frame--morphing');
    frame.style.width = `${from.width}px`;
    frame.style.height = `${from.height}px`;
    // Commit the start size before setting the target so the transition runs.
    void frame.offsetWidth;
    frame.style.width = `${target.width}px`;
    frame.style.height = `${target.height}px`;
    let fallbackTimer: number | undefined;
    const cancel = () => {
      frame.removeEventListener('transitionend', onEnd);
      window.clearTimeout(fallbackTimer);
      cancelMorph = null;
    };
    const finish = () => {
      cancel();
      frame.classList.remove('morph-nav__frame--morphing');
      frame.style.width = '';
      frame.style.height = '';
      done();
    };
    const onEnd = (event: TransitionEvent) => {
      if (event.target === frame && event.propertyName === 'height') finish();
    };
    frame.addEventListener('transitionend', onEnd);
    // Fallback if no transition runs (same size, tab in background).
    fallbackTimer = window.setTimeout(finish, MORPH_MS + 100);
    cancelMorph = cancel;
  };

  /** Modal behaviour while open: Esc / outside tap close, the page behind is inert. */
  const startModal = () => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close(true);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (frame.contains(event.target as Node)) return;
      close(false);
      // The dismissing tap must only close the nav: close() lifts `inert`, so
      // this tap's click would otherwise land on the page below (B-060).
      stopSwallowing?.();
      const swallow = (clickEvent: MouseEvent) => {
        clickEvent.preventDefault();
        clickEvent.stopPropagation();
        stopSwallowing?.();
      };
      const timer = window.setTimeout(() => stopSwallowing?.(), SWALLOW_CLICK_MS);
      stopSwallowing = () => {
        document.removeEventListener('click', swallow, true);
        window.clearTimeout(timer);
        stopSwallowing = null;
      };
      document.addEventListener('click', swallow, true);
    };
    document.addEventListener('keydown', onKeyDown, { signal });
    document.addEventListener('pointerdown', onPointerDown, { signal });

    // Everything else in <body> is inert, so neither Tab nor a screen reader
    // reaches the page behind. Restored on close and on unmount.
    const background = Array.from(document.body.children).filter(
      (element): element is HTMLElement =>
        element instanceof HTMLElement && !element.contains(frame),
    );
    const alreadyInert = background.filter((element) => element.inert);
    for (const element of background) element.inert = true;

    cancelModal = () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      for (const element of background) element.inert = alreadyInert.includes(element);
      cancelModal = null;
    };
  };

  /** Moves to `next` and applies everything that depends on the phase. */
  const setPhase = (next: MorphPhase) => {
    const wasOpen = isOpen();
    frame.classList.remove(`morph-nav__frame--${phase}`);
    phase = next;
    frame.classList.add(`morph-nav__frame--${phase}`);

    if (isOpen()) {
      frame.setAttribute('role', 'dialog');
      frame.setAttribute('aria-modal', 'true');
      frame.setAttribute('aria-label', 'Rezepte');
    } else {
      frame.removeAttribute('role');
      frame.removeAttribute('aria-modal');
      frame.removeAttribute('aria-label');
    }
    toggle.setAttribute('aria-expanded', String(isOpen()));
    toggleLabel.textContent = isOpen() ? 'schließen' : 'rezepte';
    toggleIcon.textContent = isOpen() ? '×' : '+';

    if (phase === 'closed') {
      panel?.remove();
      panel = null;
    } else if (!panel) {
      panel = template.content.firstElementChild!.cloneNode(true) as HTMLElement;
      for (const link of panel.querySelectorAll<HTMLAnchorElement>('.morph-nav__link')) {
        if (isCurrentPage(link.getAttribute('href') ?? ''))
          link.setAttribute('aria-current', 'page');
      }
      frame.append(panel);
    }
    panel?.toggleAttribute('inert', phase === 'closing');

    if (isOpen() && !wasOpen) startModal();
    else if (!isOpen() && wasOpen) cancelModal?.();
    renderPill();

    if (phase === 'opening') runOpening();
  };

  /** Opening: the panel is mounted now; focus it, measure it and morph (or snap) open. */
  const runOpening = () => {
    if (!panel) return;
    focusableElementsIn(panel)[0]?.focus({ preventScroll: true });
    if (prefersReducedMotion()) {
      setPhase('open');
      return;
    }
    const style = getComputedStyle(frame);
    const borders = parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
    const target = {
      width: panel.offsetWidth + parseFloat(style.borderLeftWidth) * 2,
      height: bar.offsetHeight + panel.offsetHeight + borders,
    };
    // Start from the size measured in open(), before the panel was mounted.
    if (morphStart) {
      frame.style.width = `${morphStart.width}px`;
      frame.style.height = `${morphStart.height}px`;
    }
    morphTo(target, () => setPhase('open'));
  };

  const open = () => {
    const rect = frame.getBoundingClientRect();
    const size = { width: rect.width, height: rect.height };
    morphStart = size;
    // Re-opening mid-close keeps the pill size measured before.
    if (phase === 'closed') closedSize = size;
    scrolledAway = false;
    setPhase('opening');
  };

  const close = (returnFocus: boolean) => {
    if (phase === 'closed' || phase === 'closing') return;
    if (returnFocus) toggle.focus({ preventScroll: true });
    if (prefersReducedMotion() || !closedSize) {
      setPhase('closed');
      return;
    }
    setPhase('closing');
    morphTo(closedSize, () => setPhase('closed'));
  };

  toggle.addEventListener('click', () => (isOpen() ? close(true) : open()), { signal });

  // Focus trap: Tab / Shift+Tab cycle between the pill and the panel links.
  frame.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Tab' || !isOpen()) return;
      const focusable = focusableElementsIn(frame);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !frame.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !frame.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    },
    { signal },
  );

  frame.addEventListener(
    'focusin',
    () => {
      focusInside = true;
      renderPill();
    },
    { signal },
  );
  frame.addEventListener(
    'focusout',
    (event) => {
      if (!frame.contains(event.relatedTarget as Node | null)) {
        focusInside = false;
        renderPill();
      }
    },
    { signal },
  );

  // Hide on scroll down, show on scroll up (rAF-throttled, passive).
  let lastY = window.scrollY;
  let frameRequested = false;
  const updateOnScroll = () => {
    frameRequested = false;
    const y = window.scrollY;
    if (y < HIDE_AFTER_PX) {
      scrolledAway = false;
      lastY = y;
    } else {
      const delta = y - lastY;
      if (Math.abs(delta) < SCROLL_DELTA_PX) return;
      scrolledAway = delta > 0;
      lastY = y;
    }
    renderPill();
  };
  const onScroll = () => {
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(updateOnScroll);
  };
  window.addEventListener('scroll', onScroll, { passive: true, signal });

  root.setAttribute('data-morph-nav-ready', '');

  return () => {
    cancelMorph?.();
    cancelModal?.();
    stopSwallowing?.();
    listeners.abort();
  };
}
