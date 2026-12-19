/**
 * Counter in the Stückliste (ideas round I-11 b): when the amount or the
 * flour changes, only the characters that change roll in the amount column,
 * like on a scale. One window per changed character, the old one leaves
 * upwards, the new one comes from below (0.35 s, --ease), staggered by
 * 0.05 s from the right. Unchanged characters stand still.
 *
 * Every character has its fixed place (src/lib/amountCell.ts): old and new
 * value are laid on the same grid of whole number and rest, so nothing but
 * the changed characters moves and the cell keeps its box.
 *
 * The new text stands in the cell at once (transparent, read by screen
 * readers); the movement is `aria-hidden` and removed when it ends, leaving
 * the plain amount. Reduced motion: the amounts change at once.
 * Styles: PartsList.astro.
 */
import { amountParts, splitAmount, writeAmountCell } from './amountCell';
import { REDUCED_MOTION_QUERY, type PageInitCleanup } from './pageInit';

const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);

/** The value a cell stands for: its new value while a change is shown. */
const shownText = (cell: Element) =>
  cell.querySelector('.counter__value')?.textContent ?? cell.textContent ?? '';

function span(className: string, text = '') {
  const element = document.createElement('span');
  if (className) element.className = className;
  element.textContent = text;
  return element;
}

/** Lays the change from `from` to `to` over the cell and puts the plain amount back at the end. */
function showChange(cell: HTMLElement, from: string, to: string) {
  const style = getComputedStyle(cell);
  const wholeWidth = Number(style.getPropertyValue('--amount-whole')) || 0;
  const restWidth = Number(style.getPropertyValue('--amount-rest')) || 0;
  /** A value on the grid of the cell: whole number right-aligned, rest left-aligned. */
  const onGrid = (text: string) => {
    const { whole, rest } = splitAmount(text);
    return whole.padStart(wholeWidth) + rest.padEnd(restWidth);
  };
  const before = onGrid(from);
  const after = onGrid(to);
  if (before.length !== after.length) return writeAmountCell(cell, to);

  const wrap = span('counter');
  const value = span('counter__value');
  value.append(...amountParts(to));
  const reel = span('counter__reel');
  reel.setAttribute('aria-hidden', 'true');
  const pairs: HTMLElement[] = [];
  reel.append(
    ...[...after].map((character, index) => {
      if (before[index] === character) return span('counter__slot', character);
      const slot = span('counter__slot');
      const pair = span('counter__pair');
      pair.append(span('', before[index]), span('', character));
      slot.append(pair);
      pairs.push(pair);
      return slot;
    }),
  );
  // From the right: the last place rolls first.
  pairs
    .reverse()
    .forEach((pair, order) => pair.style.setProperty('--counter-order', String(order)));
  wrap.append(value, reel);
  cell.replaceChildren(wrap);
  // A newer change replaces the wrapper; then there is nothing to put back.
  const done = () => {
    if (wrap.isConnected) writeAmountCell(cell, to);
  };
  const finished = pairs.flatMap((pair) =>
    pair.getAnimations().map((animation) => animation.finished),
  );
  Promise.all(finished).then(done, done);
}

interface AmountRow {
  cell: HTMLElement;
  /** Ingredient name of the row. */
  name: string;
  text: string;
}

const visibleTable = (list: HTMLElement) =>
  list.querySelector<HTMLElement>('.parts-list__table[data-variant]:not([hidden])');

const amountRows = (table: HTMLElement | null): AmountRow[] =>
  [...(table?.querySelectorAll<HTMLElement>('.parts-list__amount[data-amount]') ?? [])].map(
    (cell) => ({
      cell,
      name: cell.nextElementSibling?.firstChild?.textContent?.trim() ?? '',
      text: shownText(cell),
    }),
  );

/**
 * Watches the amount cells of every Stückliste of one recipe page (the page
 * script, recipeControls, writes the new amounts) and shows each change.
 * Old value: the cell's last text, or after a flour change the row of the
 * same ingredient (else the same position) in the list shown before, so
 * starter and salt stand still.
 */
export function initAmountCounter(root: HTMLElement): PageInitCleanup {
  const lists = [...root.querySelectorAll<HTMLElement>('.parts-list')].map((list) => ({
    list,
    table: null as HTMLElement | null,
    rows: [] as AmountRow[],
  }));

  // Only a change that answers a click moves (a button of the page, by mouse,
  // finger or keyboard); the amounts set from the address at page load do not.
  let answersClick = false;
  const onClick = () => {
    answersClick = true;
  };

  const observer = new MutationObserver(() => {
    const moves = answersClick && !reducedMotion.matches;
    answersClick = false;
    for (const entry of lists) {
      const table = visibleTable(entry.list);
      const rows = amountRows(table);
      const sameTable = table === entry.table;
      // A list that is not on screen (closed sheet, hidden aside) only keeps its values.
      if (moves && entry.list.getClientRects().length > 0) {
        rows.forEach((row, index) => {
          const before = sameTable
            ? entry.rows[index]
            : (entry.rows.find((old) => old.name === row.name) ?? entry.rows[index]);
          if (before && before.text !== row.text) showChange(row.cell, before.text, row.text);
        });
      }
      entry.table = table;
      entry.rows = rows;
    }
  });

  for (const entry of lists) {
    entry.table = visibleTable(entry.list);
    entry.rows = amountRows(entry.table);
    observer.observe(entry.list, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['hidden'],
    });
  }
  root.addEventListener('click', onClick, true);

  return () => {
    root.removeEventListener('click', onClick, true);
    observer.disconnect();
  };
}
