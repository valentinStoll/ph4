/**
 * Chips on the horizontal schedule bar (B-102). The server render puts each
 * chip at the right end of its segment (Zeit-Runde5, chipInset in
 * src/lib/schedule.ts). How much room a segment has depends on the bar width,
 * so this pass, run whenever the bar changes size, moves every chip to the
 * rightmost free stretch of its own segment: inside the segment and clear of
 * the hand-step ticks. A chip that fits nowhere is hidden; its label and
 * duration stay in the screen-reader list of ScheduleBar and in the work plan.
 */
import type { PageInitCleanup } from './pageInit';

/** Least distance between a chip and its segment's ends (Zeit-Runde5). */
const CHIP_INSET_PX = 6;
/** Least distance between a chip and a hand-step tick. */
const TICK_CLEARANCE_PX = 2;

type Interval = [number, number];

/** `free` minus the `blocked` intervals (all in the same coordinates). */
function subtractIntervals(free: Interval, blocked: Interval[]): Interval[] {
  let pieces: Interval[] = [free];
  for (const [from, to] of blocked) {
    pieces = pieces.flatMap(([start, end]): Interval[] => {
      if (to <= start || from >= end) return [[start, end]];
      return [
        [start, from],
        [to, end],
      ].filter(([a, b]) => b > a) as Interval[];
    });
  }
  return pieces;
}

/** Places (or hides) every chip of one horizontal bar; no-op while the bar is hidden. */
export function layoutScheduleChips(bar: HTMLElement) {
  if (bar.getClientRects().length === 0) return;
  const anchors = [...bar.querySelectorAll<HTMLElement>('.sh__chip-anchor')];
  // Measure with every chip shown (a chip hidden at another width may fit now).
  anchors.forEach((anchor) => (anchor.hidden = false));
  const ticks: Interval[] = [...bar.querySelectorAll<HTMLElement>('.sh__tick')].map((tick) => {
    const rect = tick.getBoundingClientRect();
    return [rect.left - TICK_CLEARANCE_PX, rect.right + TICK_CLEARANCE_PX];
  });
  const placements = anchors.map((anchor) => {
    const segment = anchor.parentElement!;
    const segmentRect = segment.getBoundingClientRect();
    // `right` of the absolutely positioned anchor counts from the padding edge.
    const paddingLeft = segmentRect.left + segment.clientLeft;
    const paddingRight = paddingLeft + segment.clientWidth;
    const chipWidth = anchor.getBoundingClientRect().width;
    const free = subtractIntervals(
      [paddingLeft + CHIP_INSET_PX, paddingRight - CHIP_INSET_PX],
      ticks,
    );
    const fitting = free.filter(([start, end]) => end - start >= chipWidth).at(-1);
    return { anchor, right: fitting ? paddingRight - fitting[1] : undefined };
  });
  placements.forEach(({ anchor, right }) => {
    anchor.hidden = right === undefined;
    if (right !== undefined) anchor.style.right = `${right.toFixed(2)}px`;
  });
}

/** Lays out the chips of one horizontal schedule now and on every resize. */
export function initScheduleChips(horizontal: HTMLElement): PageInitCleanup {
  const bar = horizontal.querySelector<HTMLElement>('.sh__bar');
  if (!bar) return () => {};
  const layout = () => layoutScheduleChips(bar);
  // Fires when the bar first becomes visible (plan toggle, desktop layout)
  // and on every width change.
  const observer = new ResizeObserver(layout);
  observer.observe(bar);
  // The chip width depends on the mono web font.
  let active = true;
  document.fonts.ready.then(() => active && layout());
  return () => {
    active = false;
    observer.disconnect();
  };
}
