import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// B-017/B-018/B-019: a phone turned sideways (844x390, touch) gets the mobile
// layout. Runs only in the "landscape" project (see playwright.config.ts).
const BR01 = `${basePath()}rezepte/br-01-weizenbrot/`;
const MIN_TAP = 44;

async function openPage(page: import('@playwright/test').Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await page.locator('[data-recipe][data-active-factor]').waitFor({ state: 'attached' });
}

test('landscape: parts bar is visible and the step text column is wide enough', async ({
  page,
}) => {
  await openPage(page, BR01);
  await expect(page.locator('[data-parts-bar]')).toBeVisible();
  const columns = await page
    .locator('.work-plan__text')
    .evaluateAll((els) =>
      els
        .filter((el) => el.getBoundingClientRect().width > 0)
        .map((el) => el.getBoundingClientRect().width),
    );
  expect(columns.length).toBeGreaterThan(0);
  for (const width of columns) expect(width).toBeGreaterThanOrEqual(280);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(
    true,
  );
});

test('landscape: tap targets are at least 44px tall', async ({ page }) => {
  await openPage(page, BR01);
  for (const selector of ['.site-footer a', '.recipe-toggles__button', '.recipe-pdf__action a']) {
    const heights = await page
      .locator(selector)
      .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
    expect(heights.length, selector).toBeGreaterThan(0);
    for (const height of heights) expect(height, selector).toBeGreaterThanOrEqual(MIN_TAP);
  }
});

test('landscape: the sheet opens, scrolls inside, and closes via the reachable close control', async ({
  page,
}) => {
  await openPage(page, BR01);
  await page.locator('[data-parts-bar]').tap();
  const dialog = page.locator('#parts-sheet');
  await expect(dialog).toBeVisible();
  await page.waitForTimeout(600);
  const close = page.locator('#parts-sheet [data-parts-close]');
  const box = (await close.boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(390);
  const body = page.locator('#parts-sheet .parts-sheet__body');
  const scrolls = await body.evaluate((el) => el.scrollHeight > el.clientHeight);
  expect(scrolls).toBe(true);
  await close.tap();
  await expect(dialog).toBeHidden();
});

test('landscape: the nav panel opens within the viewport and links are 44px tall', async ({
  page,
}) => {
  await openPage(page, BR01);
  await page.locator('astro-island:not([ssr])').first().waitFor({ state: 'attached' });
  await page.locator('[data-morph-nav-toggle]').tap();
  await page.waitForTimeout(700);
  const links = await page
    .locator('.morph-nav__link')
    .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
  expect(links.length).toBeGreaterThan(0);
  for (const height of links) expect(height).toBeGreaterThanOrEqual(MIN_TAP);
  const panel = (await page.locator('.morph-nav__panel').boundingBox())!;
  expect(panel.y + panel.height).toBeLessThanOrEqual(390);
});

// B-037/B-038: hero visuals respect the short viewport; note and loaf do not overlap.
test('landscape: home loaf is capped by height and the note text clears the loaf', async ({
  page,
}) => {
  await page.goto(basePath());
  await page.evaluate(() => document.fonts.ready);
  const geometry = await page.evaluate(() => {
    const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
    const loaf = rect('.home-intro__loaf-art .oven-spring-loaf');
    const note = rect('.home-intro__note .margin-note__text');
    const cta = rect('.home-intro__text');
    const label = rect('[data-dimension-label]');
    return {
      loaf: { top: loaf.top + scrollY, bottom: loaf.bottom + scrollY, left: loaf.left, right: loaf.right, height: loaf.height },
      note: { top: note.top + scrollY, bottom: note.bottom + scrollY, left: note.left, right: note.right },
      cta: { right: cta.right },
      label: { top: label.top + scrollY },
    };
  });
  expect(geometry.loaf.height).toBeLessThanOrEqual(0.6 * 390);
  const overlapsLoaf =
    geometry.note.bottom > geometry.loaf.top + 4 &&
    geometry.note.top < geometry.loaf.bottom &&
    geometry.note.right > geometry.loaf.left &&
    geometry.note.left < geometry.loaf.right;
  expect(overlapsLoaf).toBe(false);
  expect(geometry.cta.right).toBeLessThanOrEqual(geometry.loaf.left + 1);
  expect(geometry.label.top).toBeGreaterThan(geometry.loaf.bottom);
});

test('landscape: recipe hero photo is at most 52vh tall', async ({ page }) => {
  await page.goto(BR01);
  await page.evaluate(() => document.fonts.ready);
  const height = await page.locator('.recipe-hero__img').first().evaluate((el) => el.getBoundingClientRect().height);
  expect(height).toBeLessThanOrEqual(0.52 * 390 + 1);
});
