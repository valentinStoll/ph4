import AxeBuilder from '@axe-core/playwright';
import { readFileSync, readdirSync } from 'node:fs';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { CONTACT_EMAIL, IMPRINT_ADDRESS_IMAGE } from '../src/config';

// Task 4.3: 404 and Datenschutz. Round 5, block 20 had no Impressum; Valentin,
// 2026-12-22: "Bau die Impressum-Seite mit Name und Kontakthinweis per Mail ...
// die Seite mit noindex und die Adresse als Bild statt als Text."
const BASE = basePath();
const NOT_FOUND = `${BASE}404.html`;
const LEGAL = [
  {
    path: `${BASE}datenschutz/`,
    title: 'Datenschutz · pH4',
    h1: 'Datenschutz',
    minSections: 3,
    noindex: false,
  },
  {
    path: `${BASE}impressum/`,
    title: 'Impressum · pH4',
    h1: 'Impressum',
    minSections: 2,
    noindex: true,
  },
];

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

// N4-09 "Soll und Ist" (Valentin, 2026-12-22: "N4-09 umsetzen"): the still of
// the baked loaf lies flat (45 %) under the dashed outline it should have had.
test('404 loaf is flattened under its dashed outline, and static', async ({ page }) => {
  await page.goto(NOT_FOUND);
  const drawing = page.locator('.not-found__drawing');
  const transform = (await drawing.locator('image').getAttribute('transform')) ?? '';
  expect(transform).toMatch(/scale\([\d.]+ [\d.]+\)/);
  const [, x, y] = /scale\(([\d.]+) ([\d.]+)\)/.exec(transform)!;
  expect(Number(y) / Number(x)).toBeCloseTo(0.45, 3);
  await expect(drawing.locator('.drawing__hidden')).toHaveCount(1);
  await expect(drawing.locator('animate, animateTransform')).toHaveCount(0);
});

test('unknown path is answered with the 404 page', async ({ page }) => {
  const response = await page.goto(`${BASE}gibt-es-nicht/`);
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Diese Seite ist nicht aufgegangen.');
});

for (const { path, title, h1, minSections, noindex } of LEGAL) {
  test(`${path} renders structure with non-empty sections`, async ({ page }, testInfo) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('h1')).toContainText(h1);
    // N8-08 (Valentin, 2026-12-22): the Impressum is one title block, its
    // fields are the sections.
    const sections = page.locator('.legal-section, .imprint-block__field');
    expect(await sections.count()).toBeGreaterThanOrEqual(minSections);
    const bodies = await sections.locator('.legal-section__body, dd').allTextContents();
    for (const body of bodies) expect(body.trim().length).toBeGreaterThan(0);
    // Placeholders go away when Valentin fills the texts in; just report how many are left.
    const placeholders = bodies.filter((body) => body.includes('TODO(valentin)')).length;
    testInfo.annotations.push({
      type: 'placeholders',
      description: `${placeholders} of ${bodies.length} sections still TODO(valentin)`,
    });
    if (noindex) {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    } else {
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    }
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
  for (const [name, path, h1] of [
    ['impressum', `${BASE}impressum/`, 'Impressum'],
    ['datenschutz', `${BASE}datenschutz/`, 'Datenschutz'],
  ]) {
    await page.goto(BASE);
    await page
      .getByRole('navigation', { name: 'Rechtliches und Quellcode' })
      .getByRole('link', { name })
      .click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator('h1')).toContainText(h1);
  }
});

test('Datenschutz is in the sitemap; Impressum (noindex) and 404 are not', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
  const sitemap = readdirSync('dist')
    .filter((name) => /^sitemap.*\.xml$/.test(name))
    .map((name) => readFileSync(`dist/${name}`, 'utf8'))
    .join('');
  expect(sitemap).not.toContain('/impressum/');
  expect(sitemap).toContain('/datenschutz/');
  expect(sitemap).not.toContain('404');
});

test('go-live: footer names Impressum next to Datenschutz', async ({ page }) => {
  await page.goto(BASE);
  const footer = page.getByRole('navigation', { name: 'Rechtliches und Quellcode' });
  await expect(footer.getByRole('link')).toHaveText(['impressum', 'datenschutz', 'github']);
});

test('Impressum: name, mail hint or link, address only as an image', async ({ page }) => {
  const response = await page.goto(`${BASE}impressum/`);
  expect(response?.status()).toBe(200);
  // N8-08: the facts stand in a title block (.imprint-block).
  const sections = page.locator('.imprint-block');
  const text = (await sections.textContent()) ?? '';
  expect(text).not.toContain('TODO');
  expect(text).toContain('Valentin Stoll');
  const mail = sections.locator('a[href^="mailto:"]');
  if (CONTACT_EMAIL) {
    await expect(mail).toHaveAttribute('href', `mailto:${CONTACT_EMAIL}`);
  } else {
    // No address yet ("eine neue, die ich noch erstellen muss"): a neutral draft line.
    await expect(mail).toHaveCount(0);
    expect(text).toContain('E-Mail-Adresse für den Kontakt folgt');
    await expect(sections.locator('.draft-tag')).not.toHaveCount(0);
  }
  const address = sections.locator('img.imprint-address');
  if (IMPRINT_ADDRESS_IMAGE) {
    await expect(address).toHaveCount(1);
    await expect(address).toHaveAttribute('alt', /Postanschrift/);
    expect(await address.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(
      0,
    );
  } else {
    await expect(address).toHaveCount(0);
  }
});

test('Datenschutz: facts, go-live additions and the Impressum link', async ({ page }) => {
  await page.goto(`${BASE}datenschutz/`);
  const sections = page.locator('.legal-page__sections');
  const text = (await sections.textContent()) ?? '';
  // Go-live: the address sentence waits for CONTACT_EMAIL (src/config.ts); no TODO shows.
  expect(text).not.toContain('TODO');
  for (const fact of [
    'Valentin Stoll',
    'GitHub Pages',
    'IP-Adresse',
    'keine Cookies',
    'kein Tracking',
    // Additions from docs/livegang.md, part 2 (drafts).
    'GitHub B.V.',
    'Art. 6 Abs. 1',
    'USA',
    'sessionStorage',
    'Art. 15 bis 21 DSGVO',
    'Art. 77 DSGVO',
    'Stand:',
  ])
    expect(text).toContain(fact);
  // Valentin, 2026-12-23: no draft marks; the "Links" paragraph and the
  // sentences on fonts and video are struck, the browser storage stays.
  await expect(page.locator('.legal-page .draft-tag')).toHaveCount(0);
  await expect(page.locator('#links')).toHaveCount(0);
  expect(text).not.toContain('Schriften liegen');
  expect(text).not.toContain('Video');
  await expect(sections.getByRole('link', { name: 'Impressum' })).toHaveAttribute(
    'href',
    `${BASE}impressum/`,
  );
  if (!CONTACT_EMAIL) await expect(sections.locator('a[href^="mailto:"]')).toHaveCount(0);
});
