import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Mobile parts list bar + sheet (task 3.3, SPEC §5). BR-05 has two flour
// variants (different ingredient counts are not required, amounts differ).
const BR01 = `${basePath()}rezepte/br-01-weizenbrot/`;
const BR05 = `${basePath()}rezepte/br-05-sauerteig-toast/`;
const BAR = '[data-parts-bar]';
const SHEET = '#parts-sheet';

const isMobileProject = (name: string) => name.startsWith('mobile');

async function openPage(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  // The bar only works once the page script bound it.
  await page.locator('[data-recipe][data-active-factor]').waitFor({ state: 'attached' });
}

const sheetOpen = (page: Page) =>
  page.evaluate(() => (document.querySelector('#parts-sheet') as HTMLDialogElement).open);

/** Waits until the sheet has slid in and no transition is running. */
const sheetSettled = (page: Page) =>
  page.waitForFunction(() => {
    const dialog = document.querySelector('#parts-sheet') as HTMLDialogElement;
    return dialog.open && dialog.dataset.state === 'open' && dialog.getAnimations().length === 0;
  });

const sheetAmounts = (page: Page) =>
  page.locator(`${SHEET} .parts-list__table:not([hidden]) .parts-list__amount`).allTextContents();

test.describe('mobile bar and sheet', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(!isMobileProject(testInfo.project.name), 'mobile only');
  });

  test('bar is shown with the ingredient count and never covers the footer', async ({ page }) => {
    await openPage(page, BR01);
    const bar = page.locator(BAR);
    await expect(bar).toBeVisible();
    await expect(bar).toContainText('Stückliste');
    const rows = await page
      .locator('.recipe-aside .parts-list__table:not([hidden]) tbody tr')
      .count();
    await expect(bar).toContainText(rows === 1 ? '1 zutat ' : `${rows} zutaten`);
    await expect(page.locator('.recipe-aside .parts-list')).toBeHidden();

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    const barBox = (await bar.boundingBox())!;
    const footerBox = (await page.locator('.site-footer').boundingBox())!;
    expect(barBox.y + barBox.height).toBeCloseTo(page.viewportSize()!.height, 0);
    // 1px tolerance: the page height is fractional, the scroll end is rounded.
    expect(footerBox.y + footerBox.height).toBeLessThanOrEqual(barBox.y + 1);
  });

  test('cold first load: bar visible and stacked list hidden before any script ran', async ({
    page,
  }) => {
    // Bundled scripts never load: the closed bar must be pure CSS.
    await page.route('**/*.js', (route) => route.abort());
    await page.goto(BR01, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator('[data-recipe][data-active-factor]')).toHaveCount(0);
    await expect(page.locator(BAR)).toBeVisible();
    await expect(page.locator('.recipe-aside .parts-list')).toBeHidden();
    const barBox = (await page.locator(BAR).boundingBox())!;
    expect(barBox.y + barBox.height).toBeCloseTo(page.viewportSize()!.height, 0);
  });

  test('keyboard: Enter opens, focus moves into the sheet, Esc closes and returns focus', async ({
    page,
  }) => {
    await openPage(page, BR01);
    const bar = page.locator(BAR);
    await expect(bar).toHaveAttribute('aria-expanded', 'false');
    await expect(bar).toHaveAttribute('aria-controls', 'parts-sheet');
    await bar.focus();
    await page.keyboard.press('Enter');
    await expect(bar).toHaveAttribute('aria-expanded', 'true');
    expect(await sheetOpen(page)).toBe(true);
    await expect(page.locator(`${SHEET} [data-parts-close]`)).toBeFocused();
    await expect(page.locator(SHEET)).toHaveAttribute('data-state', 'open');
    expect(
      await page.evaluate(() => document.documentElement.classList.contains('parts-sheet-open')),
    ).toBe(true);

    // Tab stays inside the modal dialog.
    for (let i = 0; i < 6; i++) await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('#parts-sheet'))).toBe(true);

    await page.keyboard.press('Escape');
    await expect.poll(() => sheetOpen(page)).toBe(false);
    await expect(bar).toBeFocused();
    await expect(bar).toHaveAttribute('aria-expanded', 'false');
    expect(
      await page.evaluate(() => document.documentElement.classList.contains('parts-sheet-open')),
    ).toBe(false);
  });

  test('touch: tap opens, close button and backdrop tap close', async ({ page }) => {
    await openPage(page, BR01);
    const bar = page.locator(BAR);
    await bar.tap();
    expect(await sheetOpen(page)).toBe(true);
    await expect(page.locator(SHEET)).toHaveAttribute('data-state', 'open');
    await sheetSettled(page);
    const sheetBox = (await page.locator(SHEET).boundingBox())!;
    expect(sheetBox.y + sheetBox.height).toBeCloseTo(page.viewportSize()!.height, 0);

    await page.locator(`${SHEET} [data-parts-close]`).tap();
    await expect.poll(() => sheetOpen(page)).toBe(false);
    await expect(bar).toBeFocused();

    await bar.tap();
    await sheetSettled(page);
    // The backdrop is the area above the sheet.
    await page.touchscreen.tap(page.viewportSize()!.width / 2, 20);
    await expect.poll(() => sheetOpen(page)).toBe(false);
  });

  test('reopening right after a close is not closed by a stale timer', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name.endsWith('reduced'), 'needs the slide transition');
    await openPage(page, BR01);
    const bar = page.locator(BAR);
    await bar.tap();
    await sheetSettled(page);
    await page.locator(`${SHEET} [data-parts-close]`).tap();
    await expect.poll(() => sheetOpen(page)).toBe(false);
    // Reopen at once; the close fallback timer (600 ms) would fire during this open sheet.
    await bar.tap();
    await sheetSettled(page);
    const stillOpen = await page.evaluate(
      () =>
        new Promise<boolean>((resolve) => {
          const dialog = document.querySelector('#parts-sheet') as HTMLDialogElement;
          setTimeout(() => resolve(dialog.open), 800);
        }),
    );
    expect(stillOpen).toBe(true);
    await expect(bar).toHaveAttribute('aria-expanded', 'true');
  });

  test('sheet follows the Mehl toggle, the scale factor and the count', async ({ page }) => {
    await openPage(page, BR05);
    const variantButtons = page.locator('.recipe-toggles [data-recipe-option="variant"]');
    expect(await variantButtons.count()).toBeGreaterThan(1);
    const bar = page.locator(BAR);

    for (let i = 0; i < (await variantButtons.count()); i++) {
      await variantButtons.nth(i).click();
      const rows = await page.locator(`${SHEET} .parts-list__table:not([hidden]) tbody tr`).count();
      await expect(bar).toContainText(rows === 1 ? '1 zutat ' : `${rows} zutaten`);
      await bar.tap();
      await sheetSettled(page);
      const aside = await page
        .locator('.recipe-aside .parts-list__table:not([hidden]) .parts-list__amount')
        .allTextContents();
      expect(await sheetAmounts(page)).toEqual(aside);
      await page.locator(`${SHEET} [data-parts-close]`).tap();
      await expect.poll(() => sheetOpen(page)).toBe(false);
    }

    // Back to the first variant (the last one may hold placeholder amounts of 0).
    await variantButtons.first().click();
    await bar.tap();
    await sheetSettled(page);
    const before = await sheetAmounts(page);
    await page.locator(`${SHEET} [data-scale-toggle]`).tap();
    await page.locator(`${SHEET} [data-value="2"]`).tap();
    const doubled = await page
      .locator(`${SHEET} .parts-list__table:not([hidden]) .parts-list__amount`)
      .evaluateAll((cells) =>
        cells.map((cell) => ({
          // While the counter rolls, the cell stands for its new value.
          shown: (cell.querySelector('.counter__value') ?? cell).textContent,
          base: Number((cell as HTMLElement).dataset.amount),
          unit: (cell as HTMLElement).dataset.unit,
        })),
      );
    expect(doubled.map((cell) => cell.shown)).not.toEqual(before);
    for (const cell of doubled.filter((cell) => cell.unit === 'g')) {
      expect(cell.shown).toBe(`${Math.round(cell.base * 2)} g`);
    }
    // The page copy (hidden behind the sheet) is scaled too.
    expect(
      await page
        .locator('.recipe-aside .parts-list__table:not([hidden]) .parts-list__amount')
        .allTextContents(),
    ).toEqual(doubled.map((cell) => cell.shown));
  });

  test('B-007/B-008/B-011: one sheet title, factor in the closed bar, no stray dot', async ({
    page,
  }) => {
    await openPage(page, BR01);
    const bar = page.locator(BAR);
    // No leading separator in the right-hand group, no factor at 1×.
    const count = bar.locator('.parts-bar__count');
    expect((await count.innerText()).trim()).toMatch(/^\d+ zutat(en)?/);
    await bar.tap();
    await sheetSettled(page);
    // The title is shown once: the sheet bar; the list's own h2 is visually hidden.
    const visibleTitles = await page
      .locator(`${SHEET} :text-is("Stückliste")`)
      .evaluateAll(
        (nodes) =>
          nodes.filter(
            (node) =>
              (node as HTMLElement).offsetParent !== null &&
              node.getBoundingClientRect().width > 2 &&
              !node.closest('.visually-hidden') &&
              !node.classList.contains('visually-hidden'),
          ).length,
      );
    expect(visibleTitles).toBe(1);
    await expect(page.locator(`${SHEET} [data-yield]`)).toHaveText('1 laib');
    await page.locator(`${SHEET} [data-scale-toggle]`).tap();
    await page.locator(`${SHEET} [data-value="2"]`).tap();
    // Round 6, block 37: loaf breads name the size.
    await expect(page.locator(`${SHEET} [data-yield]`)).toHaveText('2 laibe');
    await expect(page.locator(`${SHEET} .parts-list__foot span`).first()).toHaveText('2 gärkörbe');
    await page.locator(`${SHEET} [data-parts-close]`).tap();
    await expect.poll(() => sheetOpen(page)).toBe(false);
    // Round 12 ("·" list, 3): a gap instead of the middle dot.
    expect((await count.innerText()).trim()).toMatch(/^2×\s+\d+ zutat(en)?/);
  });

  test('axe: no violations with the sheet open', async ({ page }) => {
    await openPage(page, BR01);
    await page.locator(BAR).tap();
    await expect(page.locator(SHEET)).toHaveAttribute('data-state', 'open');
    await sheetSettled(page);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations.map((violation) => violation.id)).toEqual([]);
  });

  test('reduced motion: sheet opens and closes without a transition', async ({
    page,
  }, testInfo) => {
    test.skip(!testInfo.project.name.endsWith('reduced'), 'reduced motion only');
    await openPage(page, BR01);
    await page.locator(BAR).tap();
    const duration = await page.evaluate(() =>
      parseFloat(getComputedStyle(document.querySelector('#parts-sheet')!).transitionDuration),
    );
    expect(duration).toBeLessThan(0.001);
    await page.keyboard.press('Escape');
    // No waiting for a slide: closed right away.
    expect(await sheetOpen(page)).toBe(false);
  });
});

test('desktop and laptop: no bar and the parts list stays in the aside', async ({
  page,
}, testInfo) => {
  test.skip(isMobileProject(testInfo.project.name), 'desktop and laptop only');
  await openPage(page, BR01);
  await expect(page.locator(BAR)).toBeHidden();
  await expect(page.locator('.recipe-aside .parts-list')).toBeVisible();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the stacked parts list stays visible and no bar shows', async ({ page }, testInfo) => {
    test.skip(!isMobileProject(testInfo.project.name), 'mobile only');
    await page.goto(BR01);
    await expect(page.locator('.recipe-aside .parts-list')).toBeVisible();
    await expect(page.locator(BAR)).toBeHidden();
  });
});
