/**
 * Page-load wiring for vanilla component scripts.
 *
 * Astro bundles a component script once per page, so a script runs on the
 * first load only. With View Transitions (task 3.5) the DOM is swapped
 * without reloading the script; `astro:page-load` fires after every swap.
 * `onEachPageLoad` binds an init function to every matching element on the
 * first load and after each navigation, binds each element once (marked by
 * PAGE_INIT_ATTRIBUTE) and runs the returned cleanups on `astro:before-swap`.
 */

/** Media query for users who asked for less motion. */
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Marks an element as bound. The value lists the selectors (one per line)
 * (or names) whose init already ran on it, so several inits can share one element.
 */
export const PAGE_INIT_ATTRIBUTE = 'data-page-init';

export type PageInitCleanup = () => void;

function boundSelectors(element: HTMLElement): string[] {
  return (element.getAttribute(PAGE_INIT_ATTRIBUTE) ?? '').split('\n').filter(Boolean);
}

function setBoundSelectors(element: HTMLElement, selectors: string[]) {
  if (selectors.length > 0) element.setAttribute(PAGE_INIT_ATTRIBUTE, selectors.join('\n'));
  else element.removeAttribute(PAGE_INIT_ATTRIBUTE);
}

/**
 * Runs `init` for every element matching `selector`, now and on every
 * `astro:page-load`. Elements already bound for this `name` (defaults to the
 * selector; pass one when two inits share a selector) are skipped.
 * Cleanups returned by `init` run before the next page swap; the element is
 * unmarked then, so a persisted element is bound again on the next page.
 */
export function onEachPageLoad(
  selector: string,
  init: (element: HTMLElement) => PageInitCleanup | void,
  name: string = selector,
) {
  const cleanups: PageInitCleanup[] = [];

  const bindAll = () => {
    document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
      const bound = boundSelectors(element);
      if (bound.includes(name)) return;
      setBoundSelectors(element, [...bound, name]);
      const cleanup = init(element);
      cleanups.push(() => {
        cleanup?.();
        setBoundSelectors(
          element,
          boundSelectors(element).filter((entry) => entry !== name),
        );
      });
    });
  };

  bindAll();
  document.addEventListener('astro:page-load', bindAll);
  document.addEventListener('astro:before-swap', () => {
    cleanups.splice(0).forEach((cleanup) => cleanup());
  });
}
