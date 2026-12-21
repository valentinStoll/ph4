import { test, expect } from './fixtures';
import { MIN_TAP_TARGET, expectNavOpen } from './helpers';
import { basePath } from '../scripts/serve-dist.mjs';

// Regression tests from the usability audit (task 5.0, docs/usability-audit.md).
const BR05 = `${basePath()}rezepte/br-05-sauerteig-toast/`;

const isMobileProject = (name: string) => name.startsWith('mobile');

async function openPage(page: import('@playwright/test').Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

test('mobile: footer links, wordmark, toggles and buttons are at least 44px tall', async ({
  page,
}, testInfo) => {
  test.skip(!isMobileProject(testInfo.project.name), 'tap targets only matter on touch');
  await openPage(page, BR05);
  const selectors = ['.site-footer a', '.recipe-toggles__button', '.recipe-pdf__action a'];
  for (const selector of selectors) {
    const heights = await page
      .locator(selector)
      .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
    expect(heights.length, selector).toBeGreaterThan(0);
    for (const height of heights) expect(height, selector).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
  }
  // Scale factors live in the sheet copy of the parts list.
  await page.locator('[data-recipe][data-active-factor]').waitFor({ state: 'attached' });
  await page.locator('[data-parts-bar]').tap();
  await page.locator('#parts-sheet [data-scale-toggle]').tap();
  const factorHeights = await page
    .locator('#parts-sheet [data-recipe-option="factor"]')
    .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
  expect(factorHeights.length).toBeGreaterThan(0);
  for (const height of factorHeights) expect(height).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
  // The "andere menge" toggle and every other control in the sheet.
  const sheetTargets = await page
    .locator('#parts-sheet :is(button, a):visible')
    .evaluateAll((els) =>
      els.map((el) => ({
        label: el.textContent?.trim().slice(0, 20),
        height: Math.round(el.getBoundingClientRect().height),
      })),
    );
  expect(sheetTargets.length).toBeGreaterThan(2);
  for (const target of sheetTargets)
    expect(target.height, target.label).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
});

test('mobile: a footer link focused by keyboard is not hidden behind the parts bar', async ({
  page,
}, testInfo) => {
  test.skip(!isMobileProject(testInfo.project.name), 'the parts bar is mobile only');
  await openPage(page, BR05);
  for (const link of await page.locator('.site-footer a').all()) {
    // Start state: the link is inside the viewport but behind the parts bar.
    await link.evaluate((el) => {
      window.scrollTo(0, 0);
      const rect = el.getBoundingClientRect();
      window.scrollBy(0, rect.bottom - window.innerHeight + 20);
    });
    await link.focus(); // already visible: only scroll-padding can lift it
    await expect
      .poll(
        () =>
          link.evaluate((el) => {
            const bar = document.querySelector('.parts-bar')!.getBoundingClientRect();
            const rect = el.getBoundingClientRect();
            return rect.bottom > bar.top;
          }),
        { message: (await link.textContent()) ?? '' },
      )
      .toBe(false);
  }
});

test('MorphNav makes the page behind inert while open and sets aria-current', async ({ page }) => {
  await openPage(page, BR05);
  await page.locator('.morph-nav[data-morph-nav-ready]').first().waitFor({ state: 'attached' });
  const inertCount = () => page.evaluate(() => document.querySelectorAll('body > [inert]').length);
  expect(await inertCount()).toBe(0);
  await page.locator('[data-morph-nav-toggle]').click();
  await expect(page.locator('[role="dialog"][aria-modal="true"]')).toHaveCount(1);
  // skip link, main, footer (and the parts bar / sheet on recipe pages) are inert.
  await expect.poll(inertCount).toBeGreaterThanOrEqual(3);
  expect(await page.evaluate(() => document.querySelector('main')!.inert)).toBe(true);
  expect(
    await page.evaluate(() => (document.querySelector('header.site-header') as HTMLElement).inert),
  ).toBe(false);
  // Tab never reaches the page behind.
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    expect(
      await page.evaluate(() => !!document.activeElement?.closest('main, footer, .skip-link')),
    ).toBe(false);
  }
  await expect(page.locator('[role="dialog"] [aria-current="page"]')).toHaveAccessibleName(
    'Sauerteig-Toast',
  );
  await expect(page.locator('[role="dialog"] [aria-current="page"]')).toHaveCount(1);
  // Closed again: nothing inert.
  await page.keyboard.press('Escape');
  await expect(page.locator('[role="dialog"]')).toHaveCount(0);
  expect(await inertCount()).toBe(0);
  // Open, navigate client-side: the new page is not inert.
  await page.locator('[data-morph-nav-toggle]').click();
  await page.locator('[role="dialog"] .morph-nav__link', { hasText: 'Weizenbrot' }).click();
  await expect(page).toHaveURL(/br-01-weizenbrot/);
  await expect(page.locator('[role="dialog"]')).toHaveCount(0);
  expect(await inertCount()).toBe(0);
  await page.locator('[data-morph-nav-toggle]').click();
  await expect(page.locator('[role="dialog"] [aria-current="page"]')).toHaveAccessibleName(
    'Weizenbrot',
  );
});

test('mobile: sheet scale factors are 44px wide and nav panel links 44px tall (B-022, B-025)', async ({
  page,
}, testInfo) => {
  test.skip(!isMobileProject(testInfo.project.name), 'tap targets only matter on touch');
  await openPage(page, BR05);
  await page.locator('[data-recipe][data-active-factor]').waitFor({ state: 'attached' });
  await page.locator('[data-parts-bar]').tap();
  await page.locator('#parts-sheet [data-scale-toggle]').tap();
  const widths = await page
    .locator('#parts-sheet [data-recipe-option="factor"]')
    .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().width)));
  expect(widths.length).toBeGreaterThan(0);
  for (const width of widths) expect(width).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
  await page.locator('#parts-sheet [data-parts-close]').tap();
  await page.locator('.morph-nav[data-morph-nav-ready]').first().waitFor({ state: 'attached' });
  await page.locator('[data-morph-nav-toggle]').tap();
  await expectNavOpen(page);
  const links = await page
    .locator('.morph-nav__link')
    .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
  expect(links.length).toBeGreaterThan(0);
  for (const height of links) expect(height).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
});
