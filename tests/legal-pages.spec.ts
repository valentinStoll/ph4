import AxeBuilder from '@axe-core/playwright';
import { readFileSync, readdirSync } from 'node:fs';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Task 4.3: 404 and Datenschutz (round 5, block 20: no Impressum).
const BASE = basePath();
const NOT_FOUND = `${BASE}404.html`;
const LEGAL = [{ path: `${BASE}datenschutz/`, title: 'Datenschutz · pH4', h1: 'Datenschutz' }];

test('404 shows heading, text and a button to the recipes, and is noindex', async ({ page }) => {
  await page.goto(NOT_FOUND);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('h1')).toHaveText('Diese Seite ist nicht aufgegangen.');
  await expect(page.locator('.not-found__code')).toHaveText('404');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  const button = page.getByRole('link', { name: 'Zu allen Rezepten' });
  await expect(button).toHaveAttribute('href', `${BASE}#rezepte`);
  await button.click();
  await expect(page).toHaveURL(new RegExp(`${BASE}#rezepte$`));
  await expect(page.locator('h1')).not.toHaveText('Diese Seite ist nicht aufgegangen.');
});

test('404 loaf is flattened, faded and static', async ({ page }) => {
  await page.goto(NOT_FOUND);
  const loaf = page.locator('.not-found__loaf');
  await expect(loaf).toHaveCSS('animation-name', 'none');
  await expect(loaf).toHaveCSS('opacity', '0.5');
  const transform = await loaf.evaluate((el) => getComputedStyle(el).transform);
  expect(transform).toBe('matrix(1, 0, 0, 0.45, 0, 0)');
});

test('unknown path is answered with the 404 page', async ({ page }) => {
  const response = await page.goto(`${BASE}gibt-es-nicht/`);
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Diese Seite ist nicht aufgegangen.');
});

for (const { path, title, h1 } of LEGAL) {
  test(`${path} renders structure with non-empty sections`, async ({ page }, testInfo) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('h1')).toContainText(h1);
    const sections = page.locator('.legal-section');
    expect(await sections.count()).toBeGreaterThanOrEqual(3);
    const bodies = await sections.locator('.legal-section__body').allTextContents();
    for (const body of bodies) expect(body.trim().length).toBeGreaterThan(0);
    // Placeholders go away when Valentin fills the texts in; just report how many are left.
    const placeholders = bodies.filter((body) => body.includes('TODO(valentin)')).length;
    testInfo.annotations.push({
      type: 'placeholders',
      description: `${placeholders} of ${bodies.length} sections still TODO(valentin)`,
    });
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  });

  test(`${path} has no accessibility violations`, async ({ page }) => {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}

test('404 has no accessibility violations', async ({ page }) => {
  await page.goto(NOT_FOUND);
  await page.evaluate(() => document.fonts.ready);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('footer links resolve to the legal pages', async ({ page }) => {
  await page.goto(BASE);
  for (const [name, path, h1] of [['datenschutz', `${BASE}datenschutz/`, 'Datenschutz']]) {
    await page.goto(BASE);
    await page
      .getByRole('navigation', { name: 'Rechtliches und Quellcode' })
      .getByRole('link', { name })
      .click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator('h1')).toContainText(h1);
  }
});

test('legal pages are in the sitemap source, 404 is not', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
  const sitemap = readdirSync('dist')
    .filter((name) => /^sitemap.*\.xml$/.test(name))
    .map((name) => readFileSync(`dist/${name}`, 'utf8'))
    .join('');
  expect(sitemap).not.toContain('/impressum/');
  expect(sitemap).toContain('/datenschutz/');
  expect(sitemap).not.toContain('404');
});

test('round 5, block 20: no Impressum, Datenschutz in a few sentences', async ({ page }) => {
  await page.goto(BASE);
  const footer = page.getByRole('navigation', { name: 'Rechtliches und Quellcode' });
  await expect(footer.getByRole('link')).toHaveText(['datenschutz', 'github']);
  const response = await page.goto(`${BASE}impressum/`);
  expect(response?.status()).toBe(404);
  await page.goto(`${BASE}datenschutz/`);
  const text = (await page.locator('.legal-page__sections').textContent()) ?? '';
  // Go-live: the address sentence waits for CONTACT_EMAIL (src/config.ts); no TODO shows.
  expect(text).not.toContain('TODO');
  for (const fact of [
    'Valentin Stoll',
    'GitHub Pages',
    'IP-Adresse',
    'keine Cookies',
    'kein Tracking',
    'Schriften',
  ])
    expect(text).toContain(fact);
});
