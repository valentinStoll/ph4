import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import {
  RECIPE,
  STARTER,
  builtVersions,
  expectAxeClean,
  lineCounts,
  sidewaysOverflow,
} from './aesthetik-b-helpers';

// Aesthetics round, builder 27b: type proposal 8, reading text
// (`?stil=2408a`, src/aesthetik/2408-reading-text/): step text on the
// concrete in weight 500, text on paper stays 400.
const STEP_TEXT = '.work-plan__step-text, .starter-work__text p';
const PAPER_TEXT = '.parts-list__table td, .title-block';

const weights = (page: Page, selector: string) =>
  page.evaluate(
    (query) => [
      ...new Set(
        [...document.querySelectorAll<HTMLElement>(query)]
          .filter((element) => element.offsetParent !== null)
          .map((element) => getComputedStyle(element).fontWeight),
      ),
    ],
    selector,
  );

/** Line counts of the step texts once the fonts stand. */
async function stepLines(page: Page, path: string): Promise<number[]> {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  return lineCounts(page, STEP_TEXT);
}

aesthetikTest('without ?stil= the step text stands in 400', async ({ page }) => {
  await page.goto(RECIPE);
  expect(await weights(page, STEP_TEXT)).toEqual(['400']);
});

for (const version of builtVersions(2408)) {
  aesthetikTest.describe(`?stil=2408${version}`, () => {
    for (const [name, path] of [
      ['recipe', RECIPE],
      ['starter', STARTER],
    ]) {
      aesthetikTest(
        `step text 500, paper 400, at most one line more, ${name}`,
        async ({ page }) => {
          const before = await stepLines(page, path);
          const after = await stepLines(page, `${path}?stil=2408${version}`);
          expect(after.length).toBe(before.length);
          expect(after.length).toBeGreaterThan(0);
          after.forEach((lines, index) => expect(lines).toBeLessThanOrEqual(before[index] + 1));
          expect(await weights(page, STEP_TEXT)).toEqual(['500']);
          const paper = await weights(page, PAPER_TEXT);
          if (paper.length > 0) expect(paper).toEqual(['400']);
          expect(await sidewaysOverflow(page)).toBe(0);
        },
      );
    }

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2408${version}&aesthetik-panel=aus`);
      await expectAxeClean(page);
    });
  });
}
