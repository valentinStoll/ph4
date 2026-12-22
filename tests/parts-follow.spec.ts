import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { afterFrames, settleAnimations } from './helpers';
import { basePath } from '../scripts/serve-dist.mjs';

// The Stückliste reads along (ideas round I-12; src/components/PartsFollow.astro,
// src/lib/partsFollow.ts, table src/lib/stepUses.ts): on phones the black bar
// names the ingredient of the step being read, on the laptop a step and its
// rows mark each other.
const recipeUrl = (slug: string, query = '') => `${basePath()}rezepte/${slug}/${query}`;
const WHEAT = 'br-01-weizenbrot';
const ACCENT = 'rgb(21, 45, 176)';
const isReduced = (projectName: string) => projectName.endsWith('-reduced');
const isMobile = (projectName: string) => projectName.startsWith('mobile');

async function openPage(page: Page, url: string) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
}

test.describe('the Stückliste reads along', () => {
  const bar = (page: Page) => page.locator('[data-parts-bar]');
  /** What the eye reads at the right of the bar (without the arrow). */
  const barLine = (page: Page) =>
    bar(page).evaluate((element) => {
      const visible = (selector: string) =>
        [...element.querySelectorAll<HTMLElement>(selector)]
          .filter((part) => part.getBoundingClientRect().width > 1)
          .map((part) => part.textContent ?? '');
      const line = visible('.parts-follow__text:not(.parts-follow__text--leaving)');
      const today = visible('[data-parts-factor], [data-parts-count]');
      // Mono labels are shown in lower case (text-transform of the bar).
      return [...today, ...line].join('  ').replace(/\s+/g, ' ').trim().toLowerCase();
    });
  /** Brings a step of the visible plan to the middle of the window. */
  async function readStep(page: Page, number: string) {
    await page.evaluate((wanted) => {
      const row = [
        ...document.querySelectorAll<HTMLElement>(
          '.work-plan__table:not([hidden]) .work-plan__row',
        ),
      ].find((candidate) => candidate.querySelector('.work-plan__number')?.textContent === wanted)!;
      const box = row.getBoundingClientRect();
      window.scrollTo(0, window.scrollY + box.top + box.height / 2 - window.innerHeight / 2);
    }, number);
    await afterFrames(page, 4);
    await settleAnimations(page);
  }

  test('phone: the bar names the ingredient of the step being read', async ({ page }, testInfo) => {
    test.skip(!isMobile(testInfo.project.name), 'the bar is a phone element');
    await openPage(page, recipeUrl(WHEAT));
    const height = (await bar(page).boundingBox())!.height;
    // At the top of the page no step is read: today's text.
    expect(await barLine(page)).toBe('5 zutaten');
    await readStep(page, '040');
    expect(await barLine(page)).toBe('04 120 g starter');
    await readStep(page, '030');
    expect(await barLine(page)).toBe('01–03 3 zutaten');
    await readStep(page, '050');
    expect(await barLine(page)).toBe('05 11 g salz');
    // A step that adds nothing: today's text again.
    await readStep(page, '060');
    expect(await barLine(page)).toBe('5 zutaten');
    // The bar keeps its height, the line is no blue, and the button keeps its name.
    await readStep(page, '040');
    expect((await bar(page).boundingBox())!.height).toBe(height);
    expect(
      await bar(page)
        .locator('.parts-follow__text')
        .evaluate((element) => getComputedStyle(element).color),
    ).not.toBe(ACCENT);
    await expect(bar(page)).toHaveAccessibleName(/Stückliste\s+5 zutaten/);
    await expect(bar(page).locator('[aria-live]')).toHaveCount(0);
    // The sheet still opens from the bar.
    await bar(page).click();
    await expect(page.locator('[data-parts-sheet-dialog]')).toBeVisible();
  });

  test('phone: the line carries the chosen amount and flour', async ({ page }, testInfo) => {
    test.skip(!isMobile(testInfo.project.name), 'the bar is a phone element');
    await openPage(page, recipeUrl(WHEAT, '?menge=2'));
    expect(await barLine(page)).toBe('2× 5 zutaten');
    await readStep(page, '040');
    expect(await barLine(page)).toBe('04 240 g starter');
    // Weißbrot has one flour: the rows move up by one.
    await openPage(page, recipeUrl(WHEAT, '?variante=mild'));
    await readStep(page, '030');
    expect(await barLine(page)).toBe('01–02 2 zutaten');
    await readStep(page, '040');
    expect(await barLine(page)).toBe('03 120 g starter');
    // Valentin's text pass (2026-12-22): "An einem Tag" starts with the
    // evening feed too, the starter is step 040 in both plans.
    await openPage(page, recipeUrl(WHEAT, '?plan=tag'));
    await readStep(page, '040');
    expect(await barLine(page)).toBe('04 120 g starter');
  });

  test('phone: rows that do not follow each other are listed (Ciabatta)', async ({
    page,
  }, testInfo) => {
    test.skip(!isMobile(testInfo.project.name), 'the bar is a phone element');
    await openPage(page, recipeUrl('br-07-ciabatta', '?plan=nacht'));
    await readStep(page, '050');
    expect(await barLine(page)).toBe('03, 05 2 zutaten');
    await readStep(page, '030');
    expect(await barLine(page)).toBe('01–02 2 zutaten');
  });

  test('phone: a recipe without an entry keeps the plain bar', async ({ page }, testInfo) => {
    test.skip(!isMobile(testInfo.project.name), 'the bar is a phone element');
    await openPage(page, recipeUrl('br-02-halbvollkornbrot'));
    await expect(page.locator('[data-parts-follow]')).toHaveCount(0);
    await readStep(page, '040');
    await expect(bar(page)).not.toHaveAttribute('data-follow');
    await expect(bar(page).locator('[data-parts-count]')).toBeVisible();
  });

  test('phone: the line changes in 0.35 s, at once under reduced motion', async ({
    page,
  }, testInfo) => {
    test.skip(!isMobile(testInfo.project.name), 'the bar is a phone element');
    await openPage(page, recipeUrl(WHEAT));
    // Records every state of the line from now on.
    await page.evaluate(() => {
      const line = document.querySelector('[data-parts-follow-line]')!;
      const seen: { texts: number; durations: number[] }[] = [];
      (window as unknown as { followSeen: typeof seen }).followSeen = seen;
      new MutationObserver(() =>
        seen.push({
          texts: line.querySelectorAll('.parts-follow__text').length,
          durations: line
            .getAnimations({ subtree: true })
            .map((animation) => Number(animation.effect?.getTiming().duration)),
        }),
      ).observe(line, { childList: true });
    });
    await readStep(page, '040');
    const seen = await page.evaluate(
      () =>
        (window as unknown as { followSeen: { texts: number; durations: number[] }[] }).followSeen,
    );
    if (isReduced(testInfo.project.name)) {
      expect(seen.every((state) => state.texts === 1 && state.durations.length === 0)).toBe(true);
    } else {
      // Old and new line together, both moving for 350 ms; then only the new one.
      expect(seen.some((state) => state.texts === 2)).toBe(true);
      expect(seen.flatMap((state) => state.durations).every((ms) => ms === 350)).toBe(true);
      expect(seen.flatMap((state) => state.durations).length).toBeGreaterThan(0);
    }
    await expect(bar(page).locator('.parts-follow__text')).toHaveCount(1);
    expect(await barLine(page)).toBe('04 120 g starter');
  });

  test.describe('marks', () => {
    const marks = (page: Page) =>
      page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('[data-follow-mark]')]
          .filter((row) => row.getClientRects().length > 0)
          .map((row) =>
            (row.querySelector('.work-plan__number, .parts-list__pos')?.textContent ?? '').trim(),
          ),
      );
    const rowSizes = (page: Page) =>
      page.evaluate(() =>
        [...document.querySelectorAll('.work-plan__row, .parts-list__table tr')].map((row) => {
          const box = row.getBoundingClientRect();
          return [Math.round(box.width * 100) / 100, Math.round(box.height * 100) / 100];
        }),
      );
    const stepText = (page: Page, index: number) =>
      page.locator('.work-plan__table:not([hidden]) .work-plan__row .work-plan__text').nth(index);
    const partRow = (page: Page, index: number) =>
      page
        .locator(
          '.parts-list:not(.parts-sheet .parts-list) .parts-list__table:not([hidden]) tbody tr',
        )
        .nth(index);

    test('laptop: a step and its rows mark each other on the laptop', async ({
      page,
    }, testInfo) => {
      test.skip(isMobile(testInfo.project.name), 'laptop only');
      await openPage(page, recipeUrl(WHEAT));
      const plain = await rowSizes(page);
      expect(await marks(page)).toEqual([]);

      // Step 030 (flour and water): rows 01 to 03.
      await stepText(page, 2).hover();
      expect(await marks(page)).toEqual(['01', '02', '03', '030']);
      await settleAnimations(page);
      expect(await rowSizes(page)).toEqual(plain);
      const look = await page.evaluate(() => {
        const number = document.querySelector<HTMLElement>(
          '.work-plan__table:not([hidden]) [data-follow-mark] .work-plan__number',
        )!;
        const pos = document.querySelector<HTMLElement>(
          '.parts-list__table:not([hidden]) [data-follow-mark] .parts-list__pos',
        )!;
        const line = getComputedStyle(number, '::after');
        return {
          numberColour: getComputedStyle(number).color,
          numberGround: getComputedStyle(number, '::before').backgroundColor,
          line: [line.width, line.backgroundColor],
          posColour: getComputedStyle(pos).color,
          posGround: getComputedStyle(pos, '::before').backgroundColor,
          posLine: [
            getComputedStyle(pos, '::after').width,
            getComputedStyle(pos, '::after').backgroundColor,
          ],
        };
      });
      // 2px ink at the row, the number in paper on ink. No blue.
      expect(look.numberGround).toBe('rgb(10, 10, 10)');
      expect(look.line).toEqual(['2px', 'rgb(10, 10, 10)']);
      expect(look.posGround).toBe('rgb(10, 10, 10)');
      expect(look.posLine).toEqual(['2px', 'rgb(10, 10, 10)']);
      expect(look.numberColour).toBe(look.posColour);
      expect(look.numberColour).not.toBe('rgb(10, 10, 10)');

      // A step that adds nothing marks nothing.
      await stepText(page, 0).hover();
      expect(await marks(page)).toEqual([]);
      // The other way round: the starter row marks step 040.
      await partRow(page, 3).hover();
      expect(await marks(page)).toEqual(['04', '040']);
      // Leaving the recipe takes the marks away.
      await page.mouse.move(2, 2);
      expect(await marks(page)).toEqual([]);
    });

    test('phone: the bar line and no marks', async ({ page }, testInfo) => {
      test.skip(!isMobile(testInfo.project.name), 'phone only');
      await openPage(page, recipeUrl(WHEAT));
      await readStep(page, '040');
      expect(await barLine(page)).toBe('04 120 g starter');
      await expect(page.locator('[data-recipe]')).not.toHaveAttribute('data-follow-marks');
    });
  });
});
