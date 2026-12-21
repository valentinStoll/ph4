import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import {
  HOME,
  RECIPE,
  STARTER,
  builtVersions,
  expectAxeClean,
  lineCounts,
  settleFonts,
  sidewaysOverflow,
} from './aesthetik-b-helpers';

// Aesthetics round, builder 27: type proposal 4, figures
// (`?stil=2404a`, src/aesthetik/2404-tabular/).
// The jar is left out: its characters move, so its lines are not a fixed count.
const TEXT = 'main :is(p, li, td, th, dd, dt, span, summary, a):not(.starter-jar *)';

/** Widths of "1111" and "0000" in the body type inside a duration cell of the work plan. */
const figureWidths = (page: Page) =>
  page.evaluate(async () => {
    await document.fonts.ready;
    const host = document.querySelector('.work-plan__duration')!;
    const widths = ['1111', '0000'].map((figures) => {
      const probe = document.createElement('span');
      probe.style.cssText =
        'position:absolute;white-space:nowrap;font-family:var(--font-body);font-size:40px';
      probe.textContent = figures;
      host.append(probe);
      const width = probe.getBoundingClientRect().width;
      probe.remove();
      return width;
    });
    return { ones: widths[0], zeros: widths[1] };
  });

aesthetikTest('without ?stil= the figures of the body type differ in width', async ({ page }) => {
  await page.goto(RECIPE);
  const today = await figureWidths(page);
  expect(today.ones).toBeLessThan(today.zeros - 2);
});

for (const version of builtVersions(2404)) {
  aesthetikTest.describe(`?stil=2404${version}`, () => {
    aesthetikTest('figures are equally wide', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2404${version}`);
      const now = await figureWidths(page);
      expect(Math.abs(now.ones - now.zeros)).toBeLessThan(0.5);
    });

    for (const [name, path] of [
      ['home', HOME],
      ['recipe', RECIPE],
      ['starter', STARTER],
    ]) {
      aesthetikTest(`no line breaks differently, ${name}`, async ({ page }) => {
        const open = async () => {
          await page.evaluate(() => {
            for (const fold of document.querySelectorAll('main details')) {
              fold.setAttribute('open', '');
            }
          });
          await settleFonts(page);
        };
        await page.goto(path);
        await open();
        const before = await lineCounts(page, TEXT);
        await page.goto(`${path}?stil=2404${version}`);
        await open();
        expect(before.length).toBeGreaterThan(20);
        expect(await lineCounts(page, TEXT)).toEqual(before);
        expect(await sidewaysOverflow(page)).toBe(0);
      });
    }

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2404${version}&aesthetik-panel=aus`);
      await expectAxeClean(page);
    });
  });
}
