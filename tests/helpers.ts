import { expect, type Page } from '@playwright/test';
import { SWALLOW_CLICK_MS } from '../src/lib/morphNav';

/** Smallest touch target (WCAG 2.5.5 / SPEC accessibility): 44 x 44 px. */
export const MIN_TAP_TARGET = 44;

/** Safety margin added to fixed waits that mirror a timer in the app (ms). */
export const TIMER_MARGIN_MS = 100;

/** The click swallow after an outside tap has expired (src/lib/morphNav.ts) plus a margin. */
export const SWALLOW_EXPIRED_MS = SWALLOW_CLICK_MS + TIMER_MARGIN_MS;

/** Height of the current viewport in px (phone landscape is 390). */
export const viewportHeight = (page: Page) => page.viewportSize()!.height;

/** Waits until the nav frame has reached its open state and the morph is over. */
export async function expectNavOpen(page: Page) {
  const frame = page.locator('.morph-nav__frame');
  await expect(frame).toHaveClass(/morph-nav__frame--open/);
  await expect(frame).not.toHaveClass(/morph-nav__frame--morphing/);
}

/**
 * Waits until every finite CSS transition/animation on the page has finished
 * (focus corners, sheet slide, row photo rise). Style is flushed first so a
 * transition started by the previous statement is already listed.
 */
export async function settleAnimations(page: Page) {
  await page.evaluate(async () => {
    void document.body.offsetHeight;
    const finite = document
      .getAnimations()
      // A paused one waits for its moment (the schedule that draws itself when it comes into view).
      .filter(
        (animation) =>
          animation.playState !== 'paused' &&
          Number.isFinite(animation.effect?.getComputedTiming().endTime ?? 0),
      );
    await Promise.all(finite.map((animation) => animation.finished.catch(() => undefined)));
  });
}

/** Waits until the scroll position has not changed for a few frames. */
export async function waitForScrollEnd(page: Page) {
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        const STABLE_FRAMES = 4;
        let last = Number.NaN;
        let stable = 0;
        const tick = () => {
          stable = window.scrollY === last ? stable + 1 : 0;
          last = window.scrollY;
          if (stable >= STABLE_FRAMES) resolve();
          else requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }),
  );
}

/** Lets the page run a few frames (observers fire), for "nothing happens" checks. */
export async function afterFrames(page: Page, frames = 3) {
  await page.evaluate(
    (count) =>
      new Promise<void>((resolve) => {
        const step = (left: number) =>
          requestAnimationFrame(() => (left <= 1 ? resolve() : step(left - 1)));
        step(count);
      }),
    frames,
  );
}
