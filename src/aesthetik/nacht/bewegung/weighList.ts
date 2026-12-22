/**
 * N5-01 "Nachwiegen" (night round): three ways to show a new amount in the
 * Stückliste. The list is the real component; this script stands in for the
 * recipe page script (it writes amounts, yield and basket for the factor).
 *
 * - `roll` (today): the amounts are written at once and the counter of the
 *   site (src/lib/amountCounter.ts, unchanged) rolls the changed characters.
 * - `scale`: every amount runs through six readings from the old value to
 *   the new one, each reading a real value of the scale (whole grams, half
 *   grams below 20 g). The readings come slower and closer, like a scale that
 *   settles. The rows follow each other from the top: one weighs one
 *   ingredient after the other.
 * - `rule`: the amounts change in one step, and a line on the rule under each
 *   row grows or shrinks to the new weight. Its length is the weight: the
 *   list also shows the proportions of the dough, and scaling shows that
 *   they stay.
 *
 * Without motion (system setting or the switch of the page) every amount and
 * every line stands in one step.
 */
import { initAmountCounter } from '../../../lib/amountCounter';
import { writeAmountCell } from '../../../lib/amountCell';
import type { PageInitCleanup } from '../../../lib/pageInit';
import { formatAmount, formatBasket, formatYield, scaleAmount } from '../../../lib/scaling';
import { bindDemo, isStill, onStillChange, tokenMs } from './demo';

/** Share of the way from the old to the new value at each reading ... */
export const SCALE_READINGS = [0.3, 0.55, 0.74, 0.87, 0.95, 1];
/** ... and when it shows, in ms after the row starts: 60, 70, 80, 90, 100 ms apart. */
export const SCALE_READING_MS = [0, 60, 130, 210, 300, 400];
/** A row starts this much after the row above it. */
export const SCALE_ROW_MS = 60;
/** The longest line is this share of the sheet at 1×, so 2× just fits. */
const RULE_FULL_SHARE = 0.5;

interface Row {
  cell: HTMLElement;
  amount: number;
  unit: string;
  /** The value the cell shows right now. */
  shown: number;
  measure?: HTMLElement;
}

export function initWeighList(root: HTMLElement): PageInitCleanup {
  const mode = root.dataset.n5Weigh;
  const list = root.querySelector<HTMLElement>('.parts-list');
  const panel = root.querySelector<HTMLElement>('[data-scale-panel]');
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-recipe-option="factor"]')];
  const yieldLabel = root.querySelector<HTMLElement>('[data-yield]');
  const basket = root.querySelector<HTMLElement>('[data-basket]');
  if (!list || !panel) return () => undefined;
  // The amount buttons stand open; "andere menge" stays hidden.
  panel.hidden = false;

  const rows: Row[] = [...root.querySelectorAll<HTMLElement>('[data-amount]')].map((cell) => ({
    cell,
    amount: Number(cell.dataset.amount),
    unit: cell.dataset.unit ?? 'g',
    shown: Number(cell.dataset.amount),
  }));
  const largest = Math.max(...rows.map((row) => row.amount));
  let factor = 1;
  let timers: number[] = [];
  const cleanups: PageInitCleanup[] = [];

  // Mode "roll": the counter of the site, off while nothing may move.
  let stopCounter: PageInitCleanup | undefined;
  const syncCounter = () => {
    if (mode !== 'roll') return;
    if (isStill()) {
      stopCounter?.();
      stopCounter = undefined;
    } else if (!stopCounter) {
      stopCounter = initAmountCounter(root);
    }
  };
  syncCounter();
  cleanups.push(onStillChange(syncCounter), () => stopCounter?.());

  // Mode "rule": one line per row, on the rule under it.
  const placeMeasures = () => {
    const box = root.getBoundingClientRect();
    for (const row of rows) {
      const tableRow = row.cell.closest('tr');
      if (!row.measure || !tableRow) continue;
      const rect = tableRow.getBoundingClientRect();
      row.measure.style.top = `${rect.bottom - box.top}px`;
      row.measure.style.width = `${(list.clientWidth * RULE_FULL_SHARE * row.amount) / largest}px`;
    }
  };
  if (mode === 'rule') {
    for (const row of rows) {
      row.measure = document.createElement('span');
      row.measure.className = 'n5-weigh__measure';
      row.measure.setAttribute('aria-hidden', 'true');
      root.append(row.measure);
    }
    placeMeasures();
    const resize = new ResizeObserver(placeMeasures);
    resize.observe(list);
    cleanups.push(() => {
      resize.disconnect();
      rows.forEach((row) => row.measure?.remove());
    });
  }

  const write = (row: Row, value: number) => {
    row.shown = value;
    writeAmountCell(row.cell, formatAmount(value, row.unit));
  };

  const stop = () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers = [];
  };

  const setFactor = (next: number) => {
    stop();
    factor = next;
    buttons.forEach((button) =>
      button.setAttribute('aria-pressed', String(Number(button.dataset.value) === next)),
    );
    if (yieldLabel) yieldLabel.textContent = formatYield(next, yieldLabel.dataset.yieldLabel);
    if (basket) basket.textContent = formatBasket(next, basket.dataset.basket ?? '');
    const moves = !isStill();

    rows.forEach((row, index) => {
      const target = scaleAmount(row.amount, row.unit, next);
      if (mode === 'scale' && moves && target !== row.shown) {
        const from = row.shown;
        SCALE_READINGS.forEach((share, step) => {
          const reading =
            share === 1 ? target : scaleAmount(from + (target - from) * share, row.unit, 1);
          timers.push(
            window.setTimeout(
              () => write(row, reading),
              index * SCALE_ROW_MS + SCALE_READING_MS[step],
            ),
          );
        });
      } else {
        write(row, target);
      }
      if (row.measure) {
        // The line is laid out at 1× and scaled: only transform moves.
        row.measure
          .animate(
            { transform: [getComputedStyle(row.measure).transform, `scaleX(${next})`] },
            { duration: moves ? tokenMs('--dur-panel') : 0, easing: 'linear', fill: 'forwards' },
          )
          .finished.then((animation) => {
            animation.commitStyles();
            animation.cancel();
          })
          .catch(() => undefined);
      }
    });
  };

  const onClick = (event: MouseEvent) => {
    const button = (event.target as HTMLElement).closest<HTMLButtonElement>(
      '[data-recipe-option="factor"]',
    );
    if (button) setFactor(Number(button.dataset.value));
  };
  root.addEventListener('click', onClick);

  // The demo: once to 2×, on the next run back to 1×, as clicks on the real buttons.
  const show = () => {
    const next = factor === 1 ? 2 : 1;
    buttons.find((button) => Number(button.dataset.value) === next)?.click();
  };
  cleanups.push(bindDemo(root, show));

  return () => {
    stop();
    root.removeEventListener('click', onClick);
    cleanups.forEach((cleanup) => cleanup());
  };
}
