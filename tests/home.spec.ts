import AxeBuilder from '@axe-core/playwright';
import { readdirSync } from 'node:fs';
import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Home page (task 3.1).
const PAGE = basePath();
const ROW = '[data-recipe-row]';
const SECTION_ORDER = ['wordmark', 'intro', 'starter', 'recipes', 'lessons'];
/** Collection ids = recipe file names (glob loader), in the same folder the build reads. */
const RECIPE_IDS = readdirSync('src/content/recipes')
  .filter((file) => file.endsWith('.md'))
  .map((file) => file.replace(/\.md$/, ''));

async function accentColor(page: Page): Promise<string> {
  return page.evaluate(() => {
    const probe = document.createElement('span');
    probe.style.color = 'var(--accent)';
    document.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
}

const photoOf = (row: Locator) => row.locator('.recipe-row__photo');
const nameOf = (row: Locator) => row.locator('.recipe-row__name');

test.beforeEach(async ({ page }) => {
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
});

test('sections appear in SPEC order, followed by the footer', async ({ page }) => {
  const order = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('[data-home-section]')].map(
      (element) => element.dataset.homeSection,
    ),
  );
  expect(order).toEqual(SECTION_ORDER);
  await expect(page.locator('h1')).toHaveText('pH4');
  const footerBelowLessons = await page.evaluate(() => {
    const lessons = document.querySelector('[data-home-section="lessons"]')!;
    const footer = document.querySelector('.site-footer')!;
    return !!(lessons.compareDocumentPosition(footer) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(footerBelowLessons).toBe(true);
  await expect(page.locator('a', { hasText: 'Zuerst: Starter füttern' })).toHaveAttribute(
    'href',
    `${PAGE}starter/`,
  );
});

test('one row per recipe, each linking to its recipe page', async ({ page }) => {
  const rows = page.locator(ROW);
  await expect(rows).toHaveCount(RECIPE_IDS.length);
  const hrefs = await rows.evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  expect(hrefs.sort()).toEqual(RECIPE_IDS.map((id) => `${PAGE}rezepte/${id}/`).sort());
  // Photos are lazy, AVIF/WebP, with explicit size.
  const image = page.locator(`${ROW} img`).first();
  await expect(image).toHaveAttribute('loading', 'lazy');
  await expect(image).toHaveAttribute('width', /\d+/);
  await expect(image).toHaveAttribute('height', /\d+/);
  await expect(page.locator(`${ROW} source[type="image/avif"]`)).toHaveCount(RECIPE_IDS.length);
});

test('desktop: hover and focus show the photo and the accent name', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop and laptop only');
  const accent = await accentColor(page);
  const [first, second] = [page.locator(ROW).nth(0), page.locator(ROW).nth(1)];
  await expect(photoOf(first)).toHaveCSS('opacity', '0');

  await first.hover();
  await expect(nameOf(first)).toHaveCSS('color', accent);
  await expect(photoOf(first)).toHaveCSS('opacity', '1');

  await page.mouse.move(0, 0);
  await expect(photoOf(first)).toHaveCSS('opacity', '0');
  await second.focus();
  await expect(second).toBeFocused();
  await expect(nameOf(second)).toHaveCSS('color', accent);
  await expect(photoOf(second)).toHaveCSS('opacity', '1');
  // Corners around the name, not around the whole row.
  await expect(nameOf(second)).toHaveJSProperty('nodeName', 'SPAN');
  const cornerOpacity = await nameOf(second).evaluate(
    (element) => getComputedStyle(element, '::after').opacity,
  );
  expect(cornerOpacity).toBe('1');
  // No mobile active state on desktop.
  await expect(page.locator(`${ROW}[data-active]`)).toHaveCount(0);
});

test('mobile: the row at the viewport centre is active and shows its photo', async ({
  page,
}, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('mobile'), 'mobile only');
  const accent = await accentColor(page);
  const rows = page.locator(ROW);
  for (const index of [1, 0]) {
    const row = rows.nth(index);
    await row.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      window.scrollBy(0, rect.top + rect.height / 2 - window.innerHeight / 2);
    });
    await expect(row).toHaveAttribute('data-active', '');
    await expect(page.locator(`${ROW}[data-active]`)).toHaveCount(1);
    await expect(nameOf(row)).toHaveCSS('color', accent);
    await expect(photoOf(row)).toHaveCSS('opacity', '1');
    await expect
      .poll(() => photoOf(row).evaluate((element) => element.getBoundingClientRect().height))
      .toBeGreaterThan(200);
  }
  // Scrolled away from the list: nothing active.
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator(`${ROW}[data-active]`)).toHaveCount(0);
});

test('axe: no violations', async ({ page }) => {
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('no horizontal overflow', async ({ page }) => {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);
});
