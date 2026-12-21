import { aesthetikTest, expect } from './aesthetik-fixtures';
import { HOME, builtVersions, expectAxeClean } from './aesthetik-b-helpers';
import { basePath } from '../scripts/serve-dist.mjs';

// Aesthetics round, builder 27: proposal 23-11, photos at the cut, marks
// stamped (`?stil=2311a|b`, src/aesthetik/2311-photo-cut/).
const RECIPE = `${basePath()}rezepte/br-02-vollkornbrot/`;
const isReduced = (name: string) => name.endsWith('-reduced');

aesthetikTest('without ?stil= no photo and no mark waits', async ({ page }) => {
  await page.goto(RECIPE);
  await page.waitForTimeout(300);
  await expect(page.locator('[data-ae-cut], [data-ae-stamp], .ae-photo-cut-line')).toHaveCount(0);
});

for (const version of builtVersions(2311)) {
  aesthetikTest.describe(`?stil=2311${version}`, () => {
    aesthetikTest(
      'with reduced motion photos and marks simply stand',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(!isReduced(testInfo.project.name), 'reduced motion only');
        await page.goto(`${RECIPE}?stil=2311${version}`);
        await page.waitForTimeout(300);
        await expect(page.locator('[data-ae-cut], [data-ae-stamp]')).toHaveCount(0);
      },
    );

    aesthetikTest(
      'the head photo opens once at a line and then stands whole',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(isReduced(testInfo.project.name), 'no cut with reduced motion');
        await page.goto(`${RECIPE}?stil=2311${version}&aesthetik-panel=aus`);
        const photo = page.locator('.recipe-hero__photo .recipe-hero__img:visible').first();
        await expect(photo).toHaveAttribute('data-ae-cut', /wait|open/);
        await expect(photo).toHaveAttribute('data-ae-cut', 'done', { timeout: 4000 });
        const end = await photo.evaluate((element) => {
          const style = getComputedStyle(element);
          return {
            clip: style.clipPath,
            filter: style.filter,
            animations: element.getAnimations().length,
            lines: document.querySelectorAll('.ae-photo-cut-line').length,
          };
        });
        // Nothing of the cut stays on the photo.
        expect(end).toEqual({ clip: 'none', filter: 'none', animations: 0, lines: 0 });
      },
    );

    aesthetikTest('never two cuts at the same time', async ({ page }, testInfo) => {
      aesthetikTest.skip(isReduced(testInfo.project.name), 'no cut with reduced motion');
      await page.goto(`${RECIPE}?stil=2311${version}&aesthetik-panel=aus`, {
        waitUntil: 'commit',
      });
      const most = await page.evaluate(async () => {
        await new Promise((resolve) => {
          if (document.readyState === 'complete') resolve(null);
          else window.addEventListener('load', () => resolve(null), { once: true });
        });
        // Bring the detail photo into view while the head photo is still at work.
        document.querySelector('.detail-photo')?.scrollIntoView({ block: 'end' });
        let highest = 0;
        let opened = 0;
        const start = performance.now();
        while (performance.now() - start < 3500) {
          const lines = document.querySelectorAll('.ae-photo-cut-line').length;
          const opening = document.querySelectorAll('[data-ae-cut="open"]').length;
          highest = Math.max(highest, Math.max(lines, opening));
          opened = document.querySelectorAll('[data-ae-cut="done"]').length;
          await new Promise((resolve) => requestAnimationFrame(resolve));
        }
        return { highest, opened };
      });
      expect(most.highest).toBe(1);
      expect(most.opened).toBeGreaterThanOrEqual(1);
    });

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2311${version}&aesthetik-panel=aus`);
      await page.waitForTimeout(1500);
      await expectAxeClean(page);
    });
  });
}

if (builtVersions(2311).includes('b')) {
  aesthetikTest(
    '?stil=2311b: the marks in view set down after their carrier',
    async ({ page }, testInfo) => {
      aesthetikTest.skip(isReduced(testInfo.project.name), 'no stamp with reduced motion');
      await page.goto(`${HOME}?stil=2311b&aesthetik-panel=aus`);
      const mark = page.locator('main .draft-tag:not(.ae-loaf-sign *, .ae-jar__legend *)').first();
      await mark.scrollIntoViewIfNeeded();
      await expect(mark).toHaveAttribute('data-ae-stamp', 'set', { timeout: 4000 });
      await expect(mark).toBeVisible();
      const stamp = await mark.evaluate((element) => getComputedStyle(element).animationName);
      expect(stamp).toBe('ae-stamp');
      // A mark further down has not been stamped before it is seen.
      const waiting = await page.locator('main [data-ae-stamp="wait"]').count();
      const total = await page.locator('main [data-ae-stamp]').count();
      expect(total).toBeGreaterThan(1);
      expect(waiting).toBeGreaterThan(0);
    },
  );
}
