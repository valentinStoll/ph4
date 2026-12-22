/**
 * Bookmark in the Arbeitsplan (night round N5-03c, Valentin 2026-12-22:
 * "N5-03c übernehmen"). One blue bar (4 px, the accent: blue marks a
 * selection) stands beside the step at hand. The AG number of a step is the
 * button: a tap sends the bar there, a tap on the step at hand sends it one
 * step on, a tap on an earlier step sends it back. The bar travels along the
 * plan at 1.2 px per ms, linear, between 0.2 and 0.5 s, and every step it
 * passes gets its pencil tick as it passes (back: the ticks behind it go).
 * Reduced motion: bar and ticks stand in one step.
 *
 * The buttons, ticks and bars are made here (without the script there is
 * nothing to tap), so the number cell keeps its text ("010") for everything
 * that reads it. One bar per plan (`data-plan`: the recipe controls hide the
 * other one with its table).
 *
 * The place is kept per recipe and plan in sessionStorage (the tab's own
 * memory, gone when the tab is closed), like the recipe line of the
 * navigation: between two steps lie hours, and a reload must not lose it.
 *
 * The bake mode (src/lib/bakeMode.ts) reads the place from the table
 * (`data-bookmark`) and sets it with the event `BOOKMARK_SET_EVENT`.
 */
import { REDUCED_MOTION_QUERY, type PageInitCleanup } from './pageInit';

/** The bar travels this fast, but never shorter or longer than MARK_MIN_MS / MARK_MAX_MS. */
export const MARK_PX_PER_MS = 1.2;
export const MARK_MIN_MS = 200;
export const MARK_MAX_MS = 500;
/** The tick is drawn in this time, linear: a pulled line. */
export const TICK_MS = 250;
/** The bar stands this far left of the AG number (px): clear of a long phase name ("NACHMITTAGS"). */
const BAR_INSET_PX = 9;
/** Event on a work-plan table: `detail` is the index of the step at hand. */
export const BOOKMARK_SET_EVENT = 'ph4:bookmark-set';
export const BOOKMARK_STORAGE_PREFIX = 'ph4-lesezeichen:';

const SVG_NS = 'http://www.w3.org/2000/svg';
const TICK_PATH = 'M2.5 22 C5 23.6 7.6 26.8 9.4 30.6 C12.6 20.4 18.6 10.4 27.6 3';

const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);

function makeTick(): SVGSVGElement {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', 'work-plan__tick');
  svg.setAttribute('viewBox', '0 0 30 34');
  svg.setAttribute('width', '30');
  svg.setAttribute('height', '34');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', TICK_PATH);
  path.setAttribute('pathLength', '1');
  svg.append(path);
  return svg;
}

function readStored(key: string): number | null {
  try {
    const value = sessionStorage.getItem(key);
    return value === null ? null : Number(value);
  } catch {
    return null;
  }
}

function store(key: string, value: number) {
  try {
    if (value === 0) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, String(value));
  } catch {
    // Storage refused (private mode): the bookmark lives as long as the page.
  }
}

function bindTable(
  workPlan: HTMLElement,
  table: HTMLTableElement,
  signal: AbortSignal,
): () => void {
  const plan = table.dataset.plan ?? '';
  const key = `${BOOKMARK_STORAGE_PREFIX}${window.location.pathname}:${plan}`;
  const cells = [...table.querySelectorAll<HTMLElement>('.work-plan__row > .work-plan__number')];
  const numbers = cells.map((cell) => cell.textContent?.trim() ?? '');
  // TODO(valentin): draft wording, heard by screen readers only.
  const labelOf = (index: number, done: boolean) =>
    `lesezeichen: schritt ${numbers[index]}${done ? ', erledigt' : ''}`;
  const buttons = cells.map((cell, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'work-plan__mark focus-outline';
    button.setAttribute('aria-label', labelOf(index, false));
    button.append(makeTick());
    cell.append(button);
    return button;
  });
  const bar = document.createElement('span');
  bar.className = 'work-plan__bookmark';
  bar.dataset.plan = plan;
  bar.setAttribute('aria-hidden', 'true');
  bar.hidden = table.hidden;
  workPlan.append(bar);

  let current = 0;
  let timers: number[] = [];
  let animations: Animation[] = [];
  const settle = () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers = [];
    animations.forEach((animation) => animation.cancel());
    animations = [];
  };

  const setDone = (index: number, done: boolean, draws: boolean) => {
    const cell = cells[index];
    if (cell.hasAttribute('data-done') === done) return;
    cell.toggleAttribute('data-done', done);
    buttons[index].setAttribute('aria-label', labelOf(index, done));
    const path = cell.querySelector<SVGPathElement>('.work-plan__tick path');
    if (done && draws && path && !reducedMotion.matches) {
      animations.push(
        path.animate({ strokeDashoffset: [1, 0] }, { duration: TICK_MS, easing: 'linear' }),
      );
    }
  };

  /** Where the bar stands for a step: beside its number cell (all its lines). */
  const placeOf = (index: number) => {
    const box = workPlan.getBoundingClientRect();
    const cell = cells[Math.min(index, cells.length - 1)];
    const rect = cell.getBoundingClientRect();
    if (index >= cells.length) {
      return { top: rect.bottom - box.top, height: 0, left: rect.left - box.left };
    }
    return { top: rect.top - box.top, height: rect.height, left: rect.left - box.left };
  };

  const placeBar = () => {
    if (table.hidden || cells.length === 0) return;
    const { top, height, left } = placeOf(current);
    bar.style.top = `${top}px`;
    bar.style.height = `${height}px`;
    bar.style.left = `${left - BAR_INSET_PX}px`;
  };

  const markCurrent = () => {
    table.dataset.bookmark = String(current);
    buttons.forEach((button, index) => {
      if (index === current) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  };

  const moveTo = (target: number, animate: boolean) => {
    const to = Math.max(0, Math.min(cells.length, target));
    if (to === current) return;
    settle();
    const from = current;
    // A travel that was cut short: everything above the bar is done, nothing below.
    cells.forEach((_, index) => setDone(index, index < from, false));
    current = to;
    store(key, current);
    markCurrent();
    const passed: number[] = [];
    for (let index = Math.min(from, to); index < Math.max(from, to); index += 1) {
      passed.push(index);
    }
    if (!animate || reducedMotion.matches || table.hidden) {
      passed.forEach((index) => setDone(index, to > from, false));
      placeBar();
      return;
    }
    const start = placeOf(from);
    const end = placeOf(to);
    placeBar();
    const distance = Math.abs(end.top - start.top);
    const duration = Math.min(MARK_MAX_MS, Math.max(MARK_MIN_MS, distance / MARK_PX_PER_MS));
    animations.push(
      bar.animate(
        {
          top: [`${start.top}px`, `${end.top}px`],
          height: [`${start.height}px`, `${end.height}px`],
        },
        { duration, easing: 'linear' },
      ),
    );
    // A step gets (or loses) its tick when the bar has left it.
    passed.forEach((index) => {
      const leaves = to > from ? placeOf(index + 1).top : placeOf(index).top;
      const share = distance > 0 ? Math.abs(leaves - start.top) / distance : 1;
      timers.push(window.setTimeout(() => setDone(index, to > from, true), share * duration));
    });
  };

  table.addEventListener(
    'click',
    (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>('.work-plan__mark');
      const index = button ? buttons.indexOf(button) : -1;
      if (index < 0) return;
      moveTo(index === current ? index + 1 : index, true);
    },
    { signal },
  );
  table.addEventListener(
    BOOKMARK_SET_EVENT,
    (event) => moveTo(Number((event as CustomEvent<number>).detail), false),
    { signal },
  );

  const stored = readStored(key);
  if (stored !== null && Number.isInteger(stored)) {
    current = Math.max(0, Math.min(cells.length, stored));
    cells.forEach((_, index) => setDone(index, index < current, false));
  }
  markCurrent();
  placeBar();

  // Fonts, pictures, another plan or another width: the bar finds its step again.
  const resize = new ResizeObserver(() => {
    bar.hidden = table.hidden;
    placeBar();
  });
  resize.observe(workPlan);
  resize.observe(table);

  return () => {
    settle();
    resize.disconnect();
    buttons.forEach((button) => button.remove());
    cells.forEach((cell) => cell.removeAttribute('data-done'));
    bar.remove();
    delete table.dataset.bookmark;
  };
}

/** Binds the bookmark of every plan of one work plan; returns the cleanup. */
export function initWorkPlanBookmarks(workPlan: HTMLElement): PageInitCleanup {
  const listeners = new AbortController();
  const unbind = [...workPlan.querySelectorAll<HTMLTableElement>('.work-plan__table')].map(
    (table) => bindTable(workPlan, table, listeners.signal),
  );
  return () => {
    listeners.abort();
    unbind.forEach((cleanup) => cleanup());
  };
}
