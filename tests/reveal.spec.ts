import { mkdirSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { afterFrames } from './helpers';
import { basePath } from '../scripts/serve-dist.mjs';

// Fade & Sweep reveal (task 2.5): src/lib/reveal.ts, src/styles/reveal.css.
// On the home page: the check page /test/reveal/ is gone (Valentin, 2026-12-22:
// "Testseiten unter /test/ vor dem Livegang ausbauen"). The giant pH4 is the
// wordmark, the first heading below the fold "Erst der Starter".
const PAGE = basePath();
const GIANT = '.home-wordmark[data-reveal="load"]';
const FIRST_HEADING = '.home-starter__heading[data-reveal="enter"]';
const SWEEP_MS = 1000;
const FRAMES_DIR = '.shots/tests/reveal-frames';

const isReduced = (projectName: string) => projectName.endsWith('-reduced');

/**
 * Number of running or pending reveal animations inside `selector` (incl.
 * ::before). Only the reveal's own box: the home wordmark also carries the
 * hole of the baking loaf.
 */
function animationCount(page: Page, selector: string): Promise<number> {
  return page
    .locator(`${selector} .reveal__box`)
    .evaluate(
      (element) =>
        element
          .getAnimations({ subtree: true })
          .filter((animation) => animation.playState !== 'finished').length,
    );
}

test('giant pH4 sweeps in on load and settles', async ({ page }, testInfo) => {
  test.skip(isReduced(testInfo.project.name), 'motion only');
  await page.goto(PAGE);
  const giant = page.locator(GIANT);
  await expect(giant).toHaveAttribute('data-revealed', '');
  await expect(giant).toHaveAttribute('data-reveal-done', '', { timeout: SWEEP_MS + 2000 });
  expect(await animationCount(page, GIANT)).toBe(0);
  // Done state: no mask, no ghost, no band left behind.
  const styles = await giant.evaluate((element) => ({
    mask: getComputedStyle(element.querySelector('.reveal__window')!).maskImage,
    ghost: getComputedStyle(element.querySelector('.reveal__text')!, '::before').content,
    band: getComputedStyle(element.querySelector('.reveal__band')!).display,
  }));
  expect(styles).toEqual({ mask: 'none', ghost: 'none', band: 'none' });
});

test('section heading reveals once after entering the viewport', async ({ page }, testInfo) => {
  test.skip(isReduced(testInfo.project.name), 'motion only');
  await page.goto(PAGE);
  const heading = page.locator(FIRST_HEADING);
  await expect(page.locator(GIANT)).toHaveAttribute('data-revealed', '');
  // Below the fold: bound but hidden (sharp text transparent, window slid out).
  await expect(heading).not.toHaveAttribute('data-revealed');
  expect(
    await heading.locator('.reveal__sharp').evaluate((el) => getComputedStyle(el).opacity),
  ).toBe('0');

  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveAttribute('data-revealed', '');
  await expect(heading).toHaveAttribute('data-reveal-done', '', { timeout: SWEEP_MS + 2000 });

  // Leave and come back: no second sweep.
  await page.evaluate(() => window.scrollTo(0, 0));
  await afterFrames(page);
  await heading.scrollIntoViewIfNeeded();
  // A second sweep would start within a few frames (observer callback).
  await afterFrames(page);
  expect(await animationCount(page, FIRST_HEADING)).toBe(0);
  await expect(heading).toHaveAttribute('data-reveal-done', '');
});

test('reduced motion shows headings at once without animation or blur', async ({
  page,
}, testInfo) => {
  test.skip(!isReduced(testInfo.project.name), 'reduced motion only');
  await page.goto(PAGE);
  await expect(page.locator('html')).not.toHaveClass(/reveal-armed/);
  for (const selector of [GIANT, FIRST_HEADING]) {
    const element = page.locator(selector);
    await expect(element).toHaveAttribute('data-reveal-done', '');
    const styles = await element.evaluate((root) => {
      const text = root.querySelector('.reveal__text')!;
      return {
        sharpOpacity: getComputedStyle(root.querySelector('.reveal__sharp')!).opacity,
        transform: getComputedStyle(root.querySelector('.reveal__window')!).transform,
        mask: getComputedStyle(root.querySelector('.reveal__window')!).maskImage,
        filter: getComputedStyle(text).filter,
        ghost: getComputedStyle(text, '::before').content,
        band: getComputedStyle(root.querySelector('.reveal__band')!).display,
      };
    });
    expect(styles).toEqual({
      sharpOpacity: '1',
      transform: 'none',
      mask: 'none',
      filter: 'none',
      ghost: 'none',
      band: 'none',
    });
  }
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every heading is visible and static', async ({ page }, testInfo) => {
    test.skip(isReduced(testInfo.project.name), 'same as the motion projects');
    await page.goto(PAGE);
    await expect(page.locator('html')).not.toHaveClass(/reveal-armed/);
    for (const selector of [GIANT, FIRST_HEADING]) {
      const sharp = page.locator(`${selector} .reveal__sharp`);
      await expect(sharp).toBeVisible();
      expect(await sharp.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
      expect(
        await page
          .locator(`${selector} .reveal__band`)
          .evaluate((el) => getComputedStyle(el).display),
      ).toBe('none');
    }
  });
});

test('sweep has no long tasks and smooth frames (desktop)', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'performance sample on desktop only');
  // Collect long tasks and rAF intervals from before the reveal starts.
  await page.addInitScript(() => {
    const perf = { longTasks: [] as number[], frames: [] as number[], start: 0 };
    (window as unknown as { __revealPerf: typeof perf }).__revealPerf = perf;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) perf.longTasks.push(entry.duration);
    }).observe({ type: 'longtask', buffered: false });
    let last = 0;
    const tick = (now: number) => {
      if (last && perf.start) perf.frames.push(now - last);
      last = now;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    new MutationObserver((_, observer) => {
      const giant = document.querySelector('.home-wordmark[data-revealed]');
      if (!giant) return;
      perf.start = performance.now();
      observer.disconnect();
    }).observe(document, { subtree: true, attributes: true, attributeFilter: ['data-revealed'] });
  });
  await page.goto(PAGE);
  await expect(page.locator(GIANT)).toHaveAttribute('data-reveal-done', '', {
    timeout: SWEEP_MS + 2000,
  });
  const perf = await page.evaluate(
    () =>
      (window as unknown as { __revealPerf: { longTasks: number[]; frames: number[] } })
        .__revealPerf,
  );
  const average = perf.frames.reduce((sum, value) => sum + value, 0) / perf.frames.length;
  const worst = Math.max(...perf.frames);
  // Headless single-process Chromium timing is indicative only.
  console.log(
    `reveal sweep: ${perf.frames.length} frames, avg ${average.toFixed(1)} ms, worst ${worst.toFixed(1)} ms, long tasks ${perf.longTasks.length}`,
  );
  testInfo.annotations.push({
    type: 'perf',
    description: `avg frame ${average.toFixed(1)} ms, worst ${worst.toFixed(1)} ms`,
  });
  expect(perf.longTasks.filter((duration) => duration > 50)).toEqual([]);
  expect(perf.frames.length).toBeGreaterThan(0);
});

test('mid-sweep frames of the giant pH4', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'frames from desktop only');
  mkdirSync(FRAMES_DIR, { recursive: true });
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
  const giant = page.locator(GIANT);
  await expect(giant).toHaveAttribute('data-revealed', '');
  for (const percent of [0, 25, 50, 75]) {
    await giant.evaluate(
      (element, time) => {
        for (const animation of element.getAnimations({ subtree: true })) {
          animation.pause();
          animation.currentTime = time;
        }
      },
      (SWEEP_MS * percent) / 100,
    );
    await giant.screenshot({ path: `${FRAMES_DIR}/giant-${percent}.png` });
  }
});
