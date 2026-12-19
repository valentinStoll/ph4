/**
 * I-12 "Die Stückliste liest mit" (see PartsFollow.astro).
 *
 * Phone (a and b): an IntersectionObserver with a zero-height band at the
 * middle of the window tells which step of the work plan is being read; the
 * bar shows position, amount and name of its ingredient, taken from the parts
 * list (so the chosen amount and flour are in it). No scroll handler.
 *
 * Laptop (b): pointing at, tapping or focusing a step marks its rows in the
 * parts list, and a row marks its steps.
 */
import { MOBILE_QUERY, REDUCED_MOTION_QUERY, type PageInitCleanup } from '../../lib/pageInit';
import type { ResolvedStepUses } from '../data/stepUses';

const SWAP_MS = 350;
const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
const mobile = window.matchMedia(MOBILE_QUERY);

const followVersion = () => document.documentElement.getAttribute('data-idee-12');
const position = (index: number) => String(index + 1).padStart(2, '0');
/** Text of a cell; while the counter of I-11 runs, the value it runs to. */
const shownText = (cell: Element | null | undefined) =>
  (cell?.querySelector('.counter__value') ?? cell)?.textContent?.trim() ?? '';

export function initPartsFollow(marker: HTMLElement): PageInitCleanup | void {
  const root = marker.closest<HTMLElement>('[data-recipe]');
  if (!root) return;
  const uses = JSON.parse(marker.dataset.uses ?? 'null') as ResolvedStepUses | null;
  if (!uses) return;

  const stepRows = [...root.querySelectorAll<HTMLElement>('.work-plan__row')];
  const stepOf = (row: HTMLElement) => ({
    plan: row.closest<HTMLElement>('[data-plan]')?.dataset.plan ?? '',
    number: row.querySelector('.work-plan__number')?.textContent?.trim() ?? '',
  });
  /** Rows of the parts list a step adds, for one variant. */
  const rowsOf = (row: HTMLElement, variant: string): number[] => {
    const { plan, number } = stepOf(row);
    return uses.steps[plan]?.[number]?.[variant] ?? [];
  };
  const listeners = new AbortController();
  const { signal } = listeners;

  // ---- Phone: the line in the bar ----
  const bar = root.querySelector<HTMLElement>('[data-parts-bar]');
  const line = bar?.querySelector<HTMLElement>('[data-parts-follow-line]');
  const factor = bar?.querySelector<HTMLElement>('[data-parts-factor]');
  const count = bar?.querySelector<HTMLElement>('[data-parts-count]');
  const sheetList = root.querySelector<HTMLElement>('[data-parts-sheet-dialog] .parts-list');
  let readStep: HTMLElement | null = null;
  let shown = '';

  const lineText = () => {
    const today = [factor && !factor.hidden ? shownText(factor) : '', shownText(count)]
      .filter(Boolean)
      .join('  ');
    const table = sheetList?.querySelector<HTMLElement>('.parts-list__table:not([hidden])');
    const variant = table?.dataset.variant ?? '';
    const rows = readStep ? rowsOf(readStep, variant) : [];
    if (!table || rows.length === 0) return today;
    if (rows.length === 1) {
      const amount = shownText(table.querySelectorAll('tbody .parts-list__amount')[rows[0]]);
      return `${position(rows[0])}  ${amount} ${uses.names[variant]?.[rows[0]] ?? ''}`;
    }
    const first = rows[0];
    const last = rows[rows.length - 1];
    const positions =
      last - first === rows.length - 1
        ? `${position(first)}–${position(last)}`
        : rows.map(position).join(', ');
    return `${positions}  ${rows.length} zutaten`;
  };

  const showLine = (slide: boolean) => {
    if (!bar || !line) return;
    const on = followVersion() !== null && mobile.matches;
    bar.toggleAttribute('data-follow', on);
    const text = on ? lineText() : '';
    if (text === shown) return;
    const old = line.querySelector<HTMLElement>('.parts-follow__text:not([class*="leaving"])');
    line.querySelectorAll('.parts-follow__text--leaving').forEach((element) => element.remove());
    shown = text;
    const next = document.createElement('span');
    next.className = 'parts-follow__text';
    next.textContent = text;
    if (!on) {
      line.replaceChildren();
      return;
    }
    if (!old || !slide || reducedMotion.matches) {
      line.replaceChildren(next);
      return;
    }
    // The old line is cut away upwards, the new one comes from below.
    const easing = getComputedStyle(line).getPropertyValue('--ease').trim() || 'ease';
    old.classList.add('parts-follow__text--leaving');
    line.append(next);
    old
      .animate({ transform: ['translateY(0)', 'translateY(-100%)'] }, { duration: SWAP_MS, easing })
      .finished.then(
        () => old.remove(),
        () => undefined,
      );
    next.animate(
      { transform: ['translateY(100%)', 'translateY(0)'] },
      { duration: SWAP_MS, easing },
    );
  };

  // The step in the middle of the window (a band of no height at 50 %).
  const reader = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const row = entry.target as HTMLElement;
        if (entry.isIntersecting) readStep = row;
        else if (readStep === row) readStep = null;
      }
      showLine(true);
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );
  stepRows.forEach((row) => reader.observe(row));

  // Another amount or flour: the line follows at once.
  const follower = new MutationObserver(() => showLine(false));
  const watch = { subtree: true, childList: true, characterData: true, attributes: true };
  if (sheetList) follower.observe(sheetList, { ...watch, attributeFilter: ['hidden'] });
  [factor, count].forEach((element) => {
    if (element) follower.observe(element, { ...watch, attributeFilter: ['hidden'] });
  });

  // ---- Laptop (b): step and rows mark each other ----
  const asideList = [...root.querySelectorAll<HTMLElement>('.parts-list')].find(
    (list) => list !== sheetList,
  );
  const partRows = (variant: HTMLElement) => [...variant.querySelectorAll('tbody tr')];
  const variantTables = [
    ...(asideList?.querySelectorAll<HTMLElement>('.parts-list__table[data-variant]') ?? []),
  ];
  let marked: Element[] = [];

  const mark = (source: Element | null) => {
    const on = followVersion() === 'b' && !mobile.matches;
    root.toggleAttribute('data-follow-marks', on);
    let next: Element[] = [];
    const stepRow = on ? source?.closest<HTMLElement>('.work-plan__row') : null;
    const partRow = on ? source?.closest<HTMLElement>('.parts-list__table[data-variant] tr') : null;
    if (stepRow && root.contains(stepRow)) {
      const rows = variantTables.flatMap((table) =>
        rowsOf(stepRow, table.dataset.variant ?? '').map((index) => partRows(table)[index]),
      );
      if (rows.length > 0) next = [stepRow, ...rows];
    } else if (partRow && asideList?.contains(partRow)) {
      const table = partRow.closest<HTMLElement>('[data-variant]')!;
      const index = partRows(table).indexOf(partRow);
      const steps = stepRows.filter((row) =>
        rowsOf(row, table.dataset.variant ?? '').includes(index),
      );
      if (steps.length > 0) next = [partRow, ...steps];
    }
    marked.forEach(
      (element) => !next.includes(element) && delete (element as HTMLElement).dataset.followMark,
    );
    next.forEach((element) => element.setAttribute('data-follow-mark', ''));
    marked = next;
  };
  const onPoint = (event: Event) => mark(event.target as Element | null);
  const onLeave = () => mark(null);
  root.addEventListener('pointerover', onPoint, { signal });
  root.addEventListener('pointerleave', onLeave, { signal });
  root.addEventListener('focusin', onPoint, { signal });
  root.addEventListener('focusout', onLeave, { signal });

  // Switched in the ideas panel, or the window crosses the phone width.
  const sync = () => {
    showLine(false);
    mark(null);
  };
  document.addEventListener('ph4:ideen', sync, { signal });
  mobile.addEventListener('change', sync, { signal });
  sync();

  return () => {
    listeners.abort();
    reader.disconnect();
    follower.disconnect();
    marked = [];
    bar?.removeAttribute('data-follow');
    line?.replaceChildren();
  };
}
