import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { afterFrames } from './helpers';

// The bake mode (N7-01/N7-05). Valentin, 2026-12-22: "Der Backmodus wird nur
// aktiviert, wenn man das Handy quer stellt." Runs only in the "landscape"
// project (844x390, touch; see playwright.config.ts).

const PATH = `${basePath()}rezepte/br-01-weizenbrot/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const UPRIGHT = { width: 390, height: 844 };
const ON_ITS_SIDE = { width: 844, height: 390 };

const bakeMode = (page: Page) => page.locator('[data-bake-mode]');
const isOpen = (page: Page) =>
  bakeMode(page).evaluate((dialog) => (dialog as HTMLDialogElement).open);

test('lying down the recipe opens as the bake mode, one step per screen', async ({ page }) => {
  await page.goto(PATH);
  await expect(bakeMode(page)).toHaveJSProperty('open', true);
  const steps = await page.locator('.work-plan__table:not([hidden]) .work-plan__row').count();
  await expect(page.locator('.bake-mode__slide')).toHaveCount(steps);
  await expect(page.locator('[data-bake-pos]')).toHaveText(`schritt 1 von ${steps}`);
  // The open step fills the frame; the others are inert.
  const slide = page.locator('.bake-mode__slide').first();
  const box = (await slide.boundingBox())!;
  expect(box.width).toBeCloseTo(ON_ITS_SIDE.width, 0);
  expect(await page.locator('.bake-mode__slide[inert]').count()).toBe(steps - 1);
  // No page scrolls sideways.
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
  const { violations } = await new AxeBuilder({ page })
    .include('[data-bake-mode]')
    .withTags(AA_TAGS)
    .analyze();
  expect(violations.map((violation) => violation.id)).toEqual([]);
});

test('flour and amount chosen on the page come along', async ({ page }) => {
  await page.goto(`${PATH}?variante=herzhaft&menge=2`);
  await expect(bakeMode(page)).toHaveJSProperty('open', true);
  // The step where flour and water go in shows the amounts of the parts list.
  const slide = page.locator('.bake-mode__slide').nth(2);
  await page.locator('[data-bake-next]').tap();
  await page.locator('[data-bake-next]').tap();
  await expect(page.locator('[data-bake-pos]')).toHaveText(/^schritt 3 von/);
  const shown = await slide
    .locator('.bake-mode__uses tbody tr')
    .evaluateAll((rows) =>
      rows.map((row) => [
        row.querySelector('.bake-mode__amount')!.textContent,
        row.querySelector('th')!.textContent,
      ]),
    );
  const list = await page
    .locator('.recipe-aside .parts-list__table[data-variant="herzhaft"] tbody tr')
    .evaluateAll((rows) =>
      rows.map((row) => [
        (row.querySelector('.parts-list__amount .counter__value') ??
          row.querySelector('.parts-list__amount'))!.textContent!.trim(),
        // (The list keeps "S-Fit" together with a word joiner.)
        row.querySelector('.parts-list__name')!.textContent!.replaceAll('\u2060', '').trim(),
      ]),
    );
  expect(shown.length).toBeGreaterThan(1);
  for (const [amount, name] of shown) {
    expect(
      list.map(([, listName]) => listName).some((listName) => listName.startsWith(name!)),
    ).toBe(true);
    expect(list.find(([, listName]) => listName.startsWith(name!))![0]).toBe(amount);
  }
  // At 2× the water is twice the 1× amount of the recipe.
  expect(shown.find(([, name]) => name === 'Wasser')![0]).toMatch(/^\d+ g$/);
});

test('it opens at the bookmark, moves it, and upright the page stands at that step', async ({
  page,
}) => {
  await page.setViewportSize(UPRIGHT);
  await page.goto(PATH);
  expect(await isOpen(page)).toBe(false);
  await page.locator('.work-plan__table:not([hidden]) .work-plan__mark').nth(4).tap();
  await page.setViewportSize(ON_ITS_SIDE);
  await expect(bakeMode(page)).toHaveJSProperty('open', true);
  await expect(page.locator('[data-bake-pos]')).toHaveText(/^schritt 5 von/);
  await page.locator('[data-bake-next]').tap();
  await expect(page.locator('[data-bake-pos]')).toHaveText(/^schritt 6 von/);
  await expect(page.locator('.work-plan__table:not([hidden])')).toHaveAttribute(
    'data-bookmark',
    '5',
  );

  await page.setViewportSize(UPRIGHT);
  await expect(bakeMode(page)).toHaveJSProperty('open', false);
  await expect(
    page.locator('.work-plan__table:not([hidden]) .work-plan__mark').nth(5),
  ).toHaveAttribute('aria-current', 'step');
  await page.waitForTimeout(300);
  const row = await page
    .locator('.work-plan__table:not([hidden]) .work-plan__row')
    .nth(5)
    .boundingBox();
  expect(row!.y).toBeGreaterThanOrEqual(0);
  expect(row!.y).toBeLessThan(UPRIGHT.height);
});

test('"zur seite" closes it until the phone is upright and turned again', async ({ page }) => {
  await page.goto(PATH);
  await expect(bakeMode(page)).toHaveJSProperty('open', true);
  await page.locator('[data-bake-leave]').tap();
  await expect(bakeMode(page)).toHaveJSProperty('open', false);
  // Still lying: the page can be read.
  await page.setViewportSize({ width: 800, height: 380 });
  expect(await isOpen(page)).toBe(false);
  await afterFrames(page);
  await page.setViewportSize(UPRIGHT);
  // A turn takes its time; the media query is read once per frame.
  await afterFrames(page);
  await page.setViewportSize(ON_ITS_SIDE);
  await expect(bakeMode(page)).toHaveJSProperty('open', true);
});

test('swiping goes to the next step', async ({ page }) => {
  await page.goto(PATH);
  await expect(bakeMode(page)).toHaveJSProperty('open', true);
  await page
    .locator('[data-bake-track]')
    .evaluate((track) => track.scrollTo({ left: track.clientWidth, behavior: 'instant' }));
  await expect(page.locator('[data-bake-pos]')).toHaveText(/^schritt 2 von/);
});
