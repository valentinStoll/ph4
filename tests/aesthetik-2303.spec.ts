import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';
import { STEP_CAROUSEL_INTERVAL_MS } from '../src/lib/stepCarousel';

// Aesthetics round, proposal 2303 (docs/aesthetik/25-auswahl.md): the box of
// pictures steps hard, the last frame stands twice as long, and in b the
// first picture draws itself once. Runs against dist-aesthetik/.
const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
const builtVersions = (STYLES_A.find((proposal) => proposal.number === 2303)?.versions ?? [])
  .filter((version) => version.built)
  .map((version) => version.id);
const BEAT = STEP_CAROUSEL_INTERVAL_MS;
const DRAW_MS = 1400;

type Page = import('@playwright/test').Page;

/** The first carousel of the visible plan, in view, the pointer away from it. */
async function firstCarousel(page: Page) {
  // From here on only the test moves the clock.
  await page.clock.pauseAt(new Date(Date.now() + 60_000));
  const carousel = page.locator('[data-step-carousel]:visible').first();
  await carousel.evaluate((element) => element.scrollIntoView({ block: 'center' }));
  await page.mouse.move(1, 1);
  // The page's observers report the box in real time; the page's timers stand still.
  await page.waitForTimeout(200);
  return carousel;
}

const facts = (carousel: import('@playwright/test').Locator) =>
  carousel.evaluate((root) => {
    const frames = [...root.querySelectorAll<HTMLElement>('.step-graphic__frame')];
    return {
      index: Number((root as HTMLElement).dataset.index),
      count: frames.length,
      shown: frames.filter((frame) => getComputedStyle(frame).opacity === '1').length,
      between: frames.filter((frame) => !['0', '1'].includes(getComputedStyle(frame).opacity))
        .length,
      position: root.querySelector('[data-carousel-position]')?.textContent?.trim(),
      transition: getComputedStyle(frames[0]).transitionDuration,
      waiting: frames[0].classList.contains('ae-draw-wait'),
      drawing: frames[0].classList.contains('ae-draw'),
      inlineStyles: root.querySelectorAll('svg [style]').length,
    };
  });

aesthetikTest.describe('2303: the box of pictures steps hard', () => {
  for (const version of builtVersions) {
    aesthetikTest(
      `2303${version}: hard step, the last frame stands twice as long`,
      async ({ page }, testInfo) => {
        const reduced = testInfo.project.name.endsWith('-reduced');
        await page.clock.install();
        await page.goto(`${RECIPE}?stil=2303${version}`);
        const carousel = await firstCarousel(page);
        const start = await facts(carousel);
        // Reduced motion: the site's own rule leaves 0.00001 s.
        expect(parseFloat(start.transition)).toBeLessThan(0.001);
        expect(start.index).toBe(0);
        if (reduced) {
          // No run, no drawing: the first picture stands, the arrows step.
          expect(start.waiting || start.drawing).toBe(false);
          await page.clock.runFor(4 * BEAT);
          expect((await facts(carousel)).index).toBe(0);
          await carousel.locator('[data-carousel-arrow="next"]').click();
          expect((await facts(carousel)).index).toBe(1);
          return;
        }
        if (version === 'b') {
          // The first picture is being drawn; the run waits for it.
          expect(start.drawing).toBe(true);
          expect(start.inlineStyles).toBeGreaterThan(0);
          await page.clock.runFor(DRAW_MS - 100);
          expect(await facts(carousel)).toMatchObject({ index: 0, drawing: true });
          await page.clock.runFor(100);
          // Drawn: nothing of the drawing is left on the markup.
          expect(await facts(carousel)).toMatchObject({
            index: 0,
            drawing: false,
            waiting: false,
            inlineStyles: 0,
          });
        }
        // Step to the frame before the last with the arrows, then let the clock run.
        const next = carousel.locator('[data-carousel-arrow="next"]');
        for (let step = start.index; step < start.count - 2; step += 1) await next.click();
        await page.mouse.move(1, 1);
        const beforeLast = await facts(carousel);
        expect(beforeLast).toMatchObject({ index: start.count - 2, shown: 1, between: 0 });
        expect(beforeLast.position).toBe(`${start.count - 1} / ${start.count}`);
        // After a click the frame stands 5 s; the next beat after that shows the last frame.
        await page.clock.runFor(5000 + BEAT);
        const last = await facts(carousel);
        expect(last).toMatchObject({ index: start.count - 1, shown: 1, between: 0 });
        expect(last.position).toBe(`${start.count} / ${start.count}`);
        // One beat later it still stands, the beat after that the series starts again.
        await page.clock.runFor(BEAT);
        expect((await facts(carousel)).index).toBe(start.count - 1);
        await page.clock.runFor(BEAT);
        expect(await facts(carousel)).toMatchObject({ index: 0, shown: 1, between: 0 });
        // And on: the other frames stand one beat.
        await page.clock.runFor(BEAT);
        expect((await facts(carousel)).index).toBe(1);
      },
    );
  }

  if (builtVersions.includes('b')) {
    aesthetikTest('2303b: an arrow ends the drawing at once', async ({ page }, testInfo) => {
      aesthetikTest.skip(testInfo.project.name.endsWith('-reduced'), 'no drawing');
      await page.clock.install();
      await page.goto(`${RECIPE}?stil=2303b`);
      const carousel = await firstCarousel(page);
      expect((await facts(carousel)).drawing).toBe(true);
      // A box further down waits, undrawn, until it comes into view.
      const later = page.locator('[data-step-carousel]:visible').nth(2);
      expect((await facts(later)).waiting).toBe(true);
      await page.clock.runFor(300);
      await carousel.locator('[data-carousel-arrow="next"]').click();
      expect(await facts(carousel)).toMatchObject({
        index: 1,
        drawing: false,
        waiting: false,
        inlineStyles: 0,
        shown: 1,
      });
      // It is not drawn a second time.
      await carousel.locator('[data-carousel-arrow="previous"]').click();
      expect(await facts(carousel)).toMatchObject({ index: 0, drawing: false, waiting: false });
    });
  }
});
