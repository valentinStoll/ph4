/**
 * MorphNav (SPEC §3, reference Motion4-Navigation b / Motion6-Nav-Ausloeser c).
 *
 * A fixed pill top centre (wordmark link "pH4" to home + "rezepte +" button) that morphs into a panel with
 * the list of links. While open the frame is a modal dialog
 * (focus trapped, Esc closes and returns focus to the pill). The pill hides on
 * scroll down and returns on scroll up, never while open or focused.
 *
 * Morph: the frame's width/height are animated between measured pixel sizes
 * (closed pill → open panel and back); the panel itself has a fixed width
 * and is clipped by the frame meanwhile, so its content never reflows.
 * Reduced motion: no morph, open/close and hide/show switch instantly.
 */
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from 'react';
import { REDUCED_MOTION_QUERY } from '../lib/pageInit';

export interface NavEntry {
  code: string;
  title: string;
  href: string;
}

interface MorphNavProps {
  entries: NavEntry[];
  /** Target of the "pH4" wordmark link (home page). */
  homeHref: string;
}

/** closed → opening → open → closing → closed */
type MorphPhase = 'closed' | 'opening' | 'open' | 'closing';

interface FrameSize {
  width: number;
  height: number;
}

/** Morph duration in ms (SPEC §3 ~.5s); CSS uses the same value. */
const MORPH_MS = 500;
/** The pill stays visible above this scroll offset (px). */
const HIDE_AFTER_PX = 120;
/** Ignore scroll jitter smaller than this (px). */
const SCROLL_DELTA_PX = 6;

function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function isCurrentPage(href: string): boolean {
  const normalize = (path: string) => path.replace(/\/+$/, '');
  return normalize(href) === normalize(window.location.pathname);
}

function focusableElementsIn(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
}

export default function MorphNav({ entries, homeHref }: MorphNavProps) {
  const panelId = useId();
  const frameRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closedSizeRef = useRef<FrameSize | null>(null);
  /** Size the opening morph starts from (the pill, or mid-close size). */
  const morphStartRef = useRef<FrameSize | null>(null);
  /** Cancels a running morph (listener + fallback timer). */
  const cancelMorphRef = useRef<(() => void) | null>(null);
  /** Move focus into the panel once it is mounted (set by open()). */
  const focusPanelRef = useRef(false);

  const [phase, setPhase] = useState<MorphPhase>('closed');
  const [scrolledAway, setScrolledAway] = useState(false);
  const [focusInside, setFocusInside] = useState(false);

  const isOpen = phase === 'opening' || phase === 'open';
  const panelMounted = phase !== 'closed';
  const pillHidden = scrolledAway && phase === 'closed' && !focusInside;

  /** Animates the frame from its current size to `target`, then calls `done`. */
  const morphTo = useCallback((target: FrameSize, done: () => void) => {
    const frame = frameRef.current;
    if (!frame) return;
    cancelMorphRef.current?.();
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
      cancelMorphRef.current = null;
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
    cancelMorphRef.current = cancel;
  }, []);

  const open = useCallback(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    const size = { width: rect.width, height: rect.height };
    morphStartRef.current = size;
    // Re-opening mid-close keeps the pill size measured before.
    if (phase === 'closed') closedSizeRef.current = size;
    focusPanelRef.current = true;
    setScrolledAway(false);
    setPhase('opening');
  }, [phase]);

  const close = useCallback(
    (returnFocus: boolean) => {
      if (phase === 'closed' || phase === 'closing') return;
      if (returnFocus) toggleRef.current?.focus({ preventScroll: true });
      if (prefersReducedMotion() || !closedSizeRef.current) {
        setPhase('closed');
        return;
      }
      setPhase('closing');
      morphTo(closedSizeRef.current, () => setPhase('closed'));
    },
    [phase, morphTo],
  );

  // Opening: the panel is mounted now; measure it and morph (or snap) open.
  useLayoutEffect(() => {
    if (phase !== 'opening') return;
    const frame = frameRef.current;
    const panel = panelRef.current;
    const bar = barRef.current;
    if (!frame || !panel || !bar) return;
    if (focusPanelRef.current) {
      focusPanelRef.current = false;
      focusableElementsIn(panel)[0]?.focus({ preventScroll: true });
    }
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
    const start = morphStartRef.current;
    if (start) {
      frame.style.width = `${start.width}px`;
      frame.style.height = `${start.height}px`;
    }
    morphTo(target, () => setPhase('open'));
  }, [phase, morphTo]);

  useEffect(() => () => cancelMorphRef.current?.(), []);

  // Esc and click outside close the panel.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close(true);
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (frameRef.current?.contains(event.target as Node)) return;
      close(false);
      // The dismissing tap must only close the nav: close() lifts `inert`, so
      // this tap's click would otherwise land on the page below (B-060).
      const swallow = (clickEvent: MouseEvent) => {
        clickEvent.preventDefault();
        clickEvent.stopPropagation();
        cleanup();
      };
      const cleanup = () => {
        document.removeEventListener('click', swallow, true);
        window.clearTimeout(timer);
      };
      const timer = window.setTimeout(cleanup, 500);
      document.addEventListener('click', swallow, true);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [isOpen, close]);

  // While open the nav is modal: everything else in <body> is inert, so
  // neither Tab nor a screen reader can reach the page behind it. Removed on
  // close and on unmount (View Transition swap).
  useEffect(() => {
    if (!isOpen) return;
    const frame = frameRef.current;
    const background = Array.from(document.body.children).filter(
      (element): element is HTMLElement =>
        element instanceof HTMLElement && !element.contains(frame),
    );
    const alreadyInert = background.filter((element) => element.inert);
    for (const element of background) element.inert = true;
    return () => {
      for (const element of background) element.inert = alreadyInert.includes(element);
    };
  }, [isOpen]);

  // Hide on scroll down, show on scroll up (rAF-throttled, passive).
  useEffect(() => {
    let lastY = window.scrollY;
    let frameRequested = false;
    const update = () => {
      frameRequested = false;
      const y = window.scrollY;
      if (y < HIDE_AFTER_PX) {
        setScrolledAway(false);
        lastY = y;
        return;
      }
      const delta = y - lastY;
      if (Math.abs(delta) < SCROLL_DELTA_PX) return;
      setScrolledAway(delta > 0);
      lastY = y;
    };
    const onScroll = () => {
      if (frameRequested) return;
      frameRequested = true;
      window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Focus trap: Tab / Shift+Tab cycle between the pill and the panel links.
  const onFrameKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab' || !isOpen || !frameRef.current) return;
    const focusable = focusableElementsIn(frameRef.current);
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || !frameRef.current.contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !frameRef.current.contains(active))) {
      event.preventDefault();
      first.focus();
    }
  };

  const onFrameFocus = () => setFocusInside(true);
  const onFrameBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusInside(false);
    }
  };

  return (
    <div className={`morph-nav${pillHidden ? ' morph-nav--hidden' : ''}`}>
      <div
        ref={frameRef}
        className={`morph-nav__frame morph-nav__frame--${phase}`}
        role={isOpen ? 'dialog' : undefined}
        aria-modal={isOpen ? true : undefined}
        aria-label={isOpen ? 'Rezepte' : undefined}
        onKeyDown={onFrameKeyDown}
        onFocus={onFrameFocus}
        onBlur={onFrameBlur}
      >
        <div ref={barRef} className="morph-nav__bar">
          <a
            className="morph-nav__wordmark t-stencil"
            href={homeHref}
            aria-label="pH4, zur Startseite"
          >
            pH4
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="morph-nav__toggle t-mono"
            aria-expanded={isOpen}
            aria-controls={panelId}
            data-morph-nav-toggle
            onClick={() => (isOpen ? close(true) : open())}
          >
            {isOpen ? 'schließen' : 'rezepte'} <span aria-hidden="true">{isOpen ? '×' : '+'}</span>
          </button>
        </div>
        {panelMounted && (
          <div ref={panelRef} id={panelId} className="morph-nav__panel" inert={phase === 'closing'}>
            <ul className="morph-nav__list">
              {entries.map((entry) => (
                <li key={entry.code}>
                  <a
                    className="morph-nav__link t-display"
                    href={entry.href}
                    aria-current={isCurrentPage(entry.href) ? 'page' : undefined}
                  >
                    {entry.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
