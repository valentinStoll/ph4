/**
 * Page-load wiring for vanilla component scripts.
 *
 * Astro bundles a component script once per page, so a script runs on the
 * first load only. With View Transitions (task 3.5) the DOM is swapped
 * without reloading the script; `astro:page-load` fires after every swap.
 * `onEachPageLoad` binds an init function to every matching element on the
 * first load and after each navigation, binds each element once and runs the
 * returned cleanups on `astro:before-swap`.
 */

/** Media query for users who asked for less motion. */
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
/** Mobile layout: narrow viewports and short touch viewports (phone landscape). Keep in sync with the CSS media queries (tests/media-query-sync.spec.ts). */
export const MOBILE_QUERY = '(max-width: 767px), (pointer: coarse) and (max-height: 500px)';
/** Short touch viewports in landscape (phones). Keep in sync with the CSS media queries (tests/media-query-sync.spec.ts). */
export const SHORT_TOUCH_LANDSCAPE_QUERY =
  '(pointer: coarse) and (max-height: 500px) and (orientation: landscape)';
export type PageInitCleanup = () => void;

const registeredSelectors = new Set<string>();

/**
 * Runs `init` for every element matching `selector`, now and on every
 * `astro:page-load`. Elements already bound by this call are skipped.
 * Cleanups returned by `init` run before the next page swap; the element is
 * unbound then, so a persisted element is bound again on the next page.
 * Register a selector once per page: a second call with the same selector
 * would bind its elements again (warned about in dev).
 */
export function onEachPageLoad(
  selector: string,
  init: (element: HTMLElement) => PageInitCleanup | void,
) {
  if (import.meta.env.DEV && registeredSelectors.has(selector)) {
    console.warn(`onEachPageLoad: selector "${selector}" is registered more than once`);
  }
  registeredSelectors.add(selector);

  const bound = new WeakSet<HTMLElement>();
  const cleanups: PageInitCleanup[] = [];

  const bindAll = () => {
    document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
      if (bound.has(element)) return;
      bound.add(element);
      const cleanup = init(element);
      cleanups.push(() => {
        cleanup?.();
        bound.delete(element);
      });
    });
  };

  bindAll();
  document.addEventListener('astro:page-load', bindAll);
  document.addEventListener('astro:before-swap', () => {
    cleanups.splice(0).forEach((cleanup) => cleanup());
  });
}
