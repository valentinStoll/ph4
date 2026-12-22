import { aesthetikTest, expect } from './aesthetik-fixtures';
import { RECIPE, builtVersions, expectAxeClean } from './aesthetik-b-helpers';
import { basePath } from '../scripts/serve-dist.mjs';

// Aesthetics round, builder 27: proposal 23-10, at the plotter
// (`?stil=2310a`, src/aesthetik/2310-plotter/).
const isReduced = (name: string) => name.endsWith('-reduced');
const TOAST = `${basePath()}rezepte/br-05-sauerteig-toast/`;

aesthetikTest('without ?stil= the dimension line simply stands', async ({ page }) => {
  await page.goto(RECIPE);
  await page.waitForTimeout(300);
  await expect(page.locator('[data-ae-dimension], [data-ae-plotter]')).toHaveCount(0);
});

for (const version of builtVersions(2310)) {
  aesthetikTest.describe(`?stil=2310${version}`, () => {
    aesthetikTest('with reduced motion line and plan stand', async ({ page }, testInfo) => {
      aesthetikTest.skip(!isReduced(testInfo.project.name), 'reduced motion only');
      await page.goto(`${RECIPE}?stil=2310${version}`);
      await page.waitForTimeout(300);
      await expect(page.locator('[data-ae-dimension], [data-ae-plotter]')).toHaveCount(0);
    });

    aesthetikTest(
      'the dimension line draws itself once, then the number stands',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(isReduced(testInfo.project.name), 'no drawing with reduced motion');
        // BR-01 shows the dimension sheet instead of the photo with its line
        // since N4-02 (Valentin 2026-12-22); the toast keeps the line.
        await page.goto(`${TOAST}?stil=2310${version}&aesthetik-panel=aus`);
        const line = page.locator('[data-dimension-line]:visible').first();
        await line.scrollIntoViewIfNeeded();
        await expect(line).toHaveAttribute('data-ae-dimension', 'done', { timeout: 4000 });
        await expect(line.locator('[data-dimension-label]')).toBeVisible();
        const end = await line.evaluate((element) => ({
          clip: getComputedStyle(element).clipPath,
          animations: element.getAnimations().length,
        }));
        expect(end).toEqual({ clip: 'none', animations: 0 });
      },
    );

    aesthetikTest(
      'the texts of the schedule take 1.4s at most, notes come word by word',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(isReduced(testInfo.project.name), 'no drawing with reduced motion');
        await page.goto(`${RECIPE}?stil=2310${version}&aesthetik-panel=aus`);
        // Covered while it waits below the fold: the animations stand paused.
        const bars = page.locator('[data-schedule-drawing]');
        await expect(bars).toHaveAttribute('data-ae-plotter', /\d+/);
        const plan = await bars.evaluate((element) => {
          const figure = element.querySelector('.schedule:not([hidden])')!;
          const timings = figure
            .getAnimations({ subtree: true })
            .map((animation) => animation.effect!.getComputedTiming());
          const note = figure
            .getAnimations({ subtree: true })
            .find((animation) =>
              ((animation.effect as KeyframeEffect).target as Element).matches(
                '.sh__note, .sv__note',
              ),
            )!;
          const target = (note.effect as KeyframeEffect).target as HTMLElement;
          const shapes = (note.effect as KeyframeEffect)
            .getKeyframes()
            .map((frame) => String(frame.clipPath));
          return {
            end: Math.max(
              ...timings.map((timing) => Number(timing.delay) + Number(timing.duration)),
            ),
            steps: shapes.length,
            letters: target.textContent!.trim().length,
            words: target.textContent!.trim().split(/\s+/).length,
          };
        });
        // Pen 1.4s, then the texts.
        expect(plan.end).toBeLessThanOrEqual(1400 + 1400 + 1);
        // One step per word (a word broken over two lines counts twice), not one per letter.
        expect(plan.steps).toBeGreaterThanOrEqual(3);
        expect(plan.steps).toBeLessThanOrEqual(plan.words * 2 + 2);
        expect(plan.steps).toBeLessThan(plan.letters);
        // The plan still draws to its end when it comes into view.
        await page.evaluate(() =>
          document.querySelector('.recipe-schedule')!.scrollIntoView({ block: 'start' }),
        );
        await expect(page.locator('[data-schedule-drawing]')).toHaveCount(0, { timeout: 6000 });
        // Another plan: since N5-02b (Valentin, 2026-12-22: "N5-02b nehmen") it
        // no longer draws itself again; its stretches travel to their new places.
        await page.locator('.plan-toggle__button[aria-pressed="false"]').first().click();
        await expect(page.locator('[data-schedule-drawing]')).toHaveCount(0);
        // The click scrolls up to the toggle; a travel that starts after the
        // plan has left the view waits until it is seen again (it plays in
        // view, like every film), so bring the plan back before waiting.
        await page.evaluate(() =>
          document.querySelector('.recipe-schedule')!.scrollIntoView({ block: 'start' }),
        );
        await expect(page.locator('[data-schedule-travelling]')).toHaveCount(0, { timeout: 3000 });
      },
    );

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2310${version}&aesthetik-panel=aus`);
      await page.waitForTimeout(1200);
      await expectAxeClean(page);
    });
  });
}
