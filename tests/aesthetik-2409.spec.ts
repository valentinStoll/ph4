import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { RECIPE, builtVersions, expectAxeClean, sidewaysOverflow } from './aesthetik-b-helpers';

// Aesthetics round, builder 27b: type proposal 9, mass and line
// (`?stil=2409a|b`, src/aesthetik/2409-mass-and-line/): a: small display
// lines in 800; b: the flour line of the toggles in display 400.
// "detail" is a mono label since the takeover of 2407a (2026-12-21).
const SMALL_DISPLAY = '.recipe-toggles__button, .plan-toggle__button';
const FAMILY = 'Big Shoulders Display Masse';

/** The weights of every shown element that matches. */
const weights = (page: Page, selector: string) =>
  page.evaluate(
    (query) => [
      ...new Set(
        [...document.querySelectorAll<HTMLElement>(query)]
          .filter((element) => element.getClientRects().length > 0)
          .map((element) => getComputedStyle(element).fontWeight),
      ),
    ],
    selector,
  );

/** The cuts of the own family that the page loaded. */
const loadedCuts = (page: Page) =>
  page.evaluate(async (family) => {
    await document.fonts.ready;
    return [...document.fonts]
      .filter((face) => face.family.replace(/"/g, '') === family && face.status === 'loaded')
      .map((face) => face.weight)
      .sort();
  }, FAMILY);

/** Buttons of the toggles whose content does not fit. */
const crampedButtons = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.recipe-toggles__button, .plan-toggle__button')]
      .filter((button) => button.getClientRects().length > 0)
      .filter((button) => button.scrollWidth > button.clientWidth + 1)
      .map((button) => button.textContent?.trim()),
  );

aesthetikTest(
  'without ?stil= the display lines stand in 900 and no cut loads',
  async ({ page }) => {
    await page.goto(RECIPE);
    expect(await weights(page, SMALL_DISPLAY)).toEqual(['900']);
    await expect(page.locator('.recipe-toggles__flours').first()).toHaveCSS(
      'font-family',
      /Martian Mono/,
    );
    expect(await loadedCuts(page)).toEqual([]);
  },
);

for (const version of builtVersions(2409)) {
  aesthetikTest.describe(`?stil=2409${version}`, () => {
    aesthetikTest('the right cut stands where it should, nothing else moves', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2409${version}`);
      const flours = page.locator('.recipe-toggles__flours').first();
      if (version === 'a') {
        expect(await weights(page, SMALL_DISPLAY)).toEqual(['800']);
        await expect(flours).toHaveCSS('font-family', /Martian Mono/);
        expect(await loadedCuts(page)).toContain('800');
      } else {
        expect(await weights(page, SMALL_DISPLAY)).toEqual(['900']);
        await expect(flours).toHaveCSS('font-family', new RegExp(FAMILY));
        await expect(flours).toHaveCSS('font-weight', '400');
        await expect(flours).toHaveCSS('font-size', '14px');
        expect(await loadedCuts(page)).toContain('400');
      }
      // Names and headings keep their mass.
      expect(await weights(page, 'h1, h2, .work-plan__phase')).toEqual(['900']);
      expect(await crampedButtons(page)).toEqual([]);
      expect(await sidewaysOverflow(page)).toBe(0);
    });

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2409${version}&aesthetik-panel=aus`);
      await expectAxeClean(page);
    });
  });
}
