import { existsSync, readFileSync } from 'node:fs';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Night round, site-wide build-in (E5, Valentin's decisions of 2026-12-22,
// progress.md): Z-01/02/03/04b/05/07/08, N9-03/07/12, N7-03b, N7-07, T-07,
// T-10, N4-08, N4-09, N8-05, N8-08.
const BASE = basePath();
const isPhone = (page: import('@playwright/test').Page) => page.viewportSize()!.width < 768;

test('Z-05: the footer is the title block of the sheet, with all sheets', async ({ page }) => {
  await page.goto(`${BASE}rezepte/br-01-weizenbrot/`);
  const footer = page.locator('.site-footer');
  await expect(footer.locator('.site-footer__field dt')).toHaveText(['blatt', 'titel', 'stand']);
  await expect(footer.locator('.site-footer__field dd').nth(0)).toHaveText('BR-01');
  await expect(footer.locator('.site-footer__field dd').nth(1)).toHaveText('Weizenbrot');
  await expect(footer.locator('.site-footer__field dd').nth(2)).toHaveText(/^\d{2}\/\d{4}$/);
  const sheets = footer.getByRole('navigation', { name: 'Alle Blätter' }).getByRole('link');
  expect(await sheets.count()).toBe(9);
  await expect(footer.locator('[aria-current="page"]')).toHaveAttribute(
    'href',
    `${BASE}rezepte/br-01-weizenbrot/`,
  );
});

test('Z-05: home and legal pages fill the fields without a sheet of their own', async ({
  page,
}) => {
  await page.goto(BASE);
  await expect(page.locator('.site-footer__field dt')).toHaveText(['blatt', 'blätter', 'stand']);
  await expect(page.locator('.site-footer__field dd').nth(0)).toHaveText('Start');
  await expect(page.locator('.site-footer__field dd').nth(1)).toHaveText('9');
  await page.goto(`${BASE}datenschutz/`);
  await expect(page.locator('.site-footer__field dd').nth(1)).toHaveText('Datenschutz');
  await expect(page.locator('.site-footer [aria-current]')).toHaveCount(0);
});

test('N9-03: fifteen ticks on the top edge of the footer, the one at pH 4 blue', async ({
  page,
}) => {
  await page.goto(BASE);
  const ticks = page.locator('.site-footer__tick');
  await expect(ticks).toHaveCount(15);
  await expect(page.locator('.site-footer__tick--mark')).toHaveCount(1);
  expect(await ticks.nth(4).getAttribute('class')).toContain('site-footer__tick--mark');
  await expect(page.locator('.site-footer__ph')).toHaveAttribute('aria-hidden', 'true');
});

test('N9-12: the source opens with a title block, the console shows it once', async ({ page }) => {
  const messages: string[] = [];
  page.on('console', (message) => messages.push(message.text()));
  await page.goto(`${BASE}starter/`);
  const html = readFileSync('dist/starter/index.html', 'utf8');
  expect(html).toMatch(/^<!DOCTYPE html><!--\n\+-+\+\n\| pH4/);
  expect(html).toContain('| blatt     | ST-00 starter');
  await expect.poll(() => messages.filter((text) => text.includes('| pH4')).length).toBe(1);
});

test('Z-01: section headings share one poster size', async ({ page }) => {
  await page.goto(BASE);
  const size = isPhone(page) ? '44px' : '72px';
  for (const selector of ['.home-recipes__heading', '.home-flour-block__heading']) {
    await expect(page.locator(selector).first()).toHaveCSS('font-size', size);
  }
  await page.goto(`${BASE}rezepte/br-01-weizenbrot/`);
  await expect(page.locator('.section-heading').first()).toHaveCSS('font-size', size);
});

test('Z-04b: cards are square, rules are ink; N9-07 selection is flour or ink', async ({
  page,
}) => {
  await page.goto(BASE);
  const card = page.locator('.menu-card').first();
  if ((await card.count()) > 0) {
    await expect(card).toHaveCSS('border-top-left-radius', '0px');
    await expect(card).toHaveCSS('border-top-color', 'rgb(10, 10, 10)');
  }
  const ruleSoft = await page.evaluate(() =>
    getComputedStyle(document.documentElement).getPropertyValue('--rule-soft').trim(),
  );
  expect(ruleSoft).toBe('#0a0a0a');
  const selection = await page.evaluate(() => {
    const style = getComputedStyle(document.querySelector('main p')!, '::selection');
    return style.backgroundColor;
  });
  expect(selection).toBe('rgb(240, 238, 233)');
});

test('Z-07: names and links of the flour page are ink, not blue', async ({ page }) => {
  await page.goto(`${BASE}mehl/`);
  await expect(page.locator('.menu-card__title').first()).toHaveCSS('color', 'rgb(10, 10, 10)');
  await expect(page.locator('.overview-bread__link').first()).toHaveCSS('color', 'rgb(10, 10, 10)');
});

test('T-07 and T-10: flour on the sheets and on the black heads', async ({ page }) => {
  await page.goto(`${BASE}rezepte/br-01-weizenbrot/`);
  const image = (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(await image('.parts-list__head')).toContain('ink-flour-dust');
  expect(await image('.site-footer')).toContain('sheet-flour');
});

test('N7-03 b: on phones the menu scrolls away with the page', async ({ page }) => {
  test.skip(!isPhone(page), 'phones only');
  await page.goto(`${BASE}rezepte/br-01-weizenbrot/`);
  await expect(page.locator('.morph-nav')).toHaveCSS('position', 'absolute');
});

test('N7-07: everything one taps is at least 44px tall on phones', async ({ page }) => {
  test.skip(!isPhone(page), 'phones only');
  for (const path of ['', 'mehl/', 'rezepte/br-01-weizenbrot/', 'starter/']) {
    await page.goto(`${BASE}${path}`);
    await page.evaluate(() => document.fonts.ready);
    const small = await page.evaluate(() =>
      [...document.querySelectorAll('a[href], button, summary')]
        .filter((element) => {
          if (element.closest('.skip-link, template, [hidden], .visually-hidden')) return false;
          const rect = element.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 && rect.height < 43.5;
        })
        .map(
          (element) =>
            `${element.className || element.tagName} ${Math.round(element.getBoundingClientRect().height)}px`,
        ),
    );
    expect(small, `/${path}`).toEqual([]);
  }
});

test('N4-08: three zeros on the privacy page', async ({ page }) => {
  await page.goto(`${BASE}datenschutz/`);
  await expect(page.locator('.privacy-zeros__zero')).toHaveText(['0', '0', '0']);
  await expect(page.locator('.privacy-zeros__word')).toContainText([
    'cookies',
    'tracking',
    'schriften von fremden servern',
  ]);
});

// N4-09 "Soll und Ist" is gone (Valentin, 2026-12-23: "Die Soll-Ist-Zeichnung auf der
// 404-Seite kommt weg. Stattdessen einfach der Laib von der Startseite, wie er nicht
// aufgegangen ist."): the drawing is the flat loaf alone, without a word.
test('the 404 shows the loaf that did not rise, no soll and ist', async ({ page }) => {
  await page.goto(`${BASE}404.html`);
  const drawing = page.locator('.not-found__drawing');
  await expect(drawing).toBeVisible();
  await expect(drawing.locator('img')).toHaveAttribute('src', `${BASE}assets/loaf-flat.webp`);
  await expect(drawing).toHaveText('');
  await expect(drawing.locator('svg, .not-found__label, .drawing__hidden')).toHaveCount(0);
});

test('N8-08: the Impressum is a title block', async ({ page }) => {
  await page.goto(`${BASE}impressum/`);
  const block = page.locator('.imprint-block');
  await expect(block.locator('dt').first()).toHaveText('verantwortlich');
  await expect(block.locator('.imprint-block__name')).toHaveText('Valentin Stoll');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});

test('N8-05: every page with a card of its own has its own link preview', async ({ page }) => {
  for (const [path, slug] of [
    ['starter/', 'starter'],
    ['mehl/', 'mehl'],
    ['rezepte/br-05-sauerteig-toast/', 'br-05-sauerteig-toast'],
  ] as const) {
    await page.goto(`${BASE}${path}`);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      new RegExp(`og/${slug}\\.jpg$`),
    );
    expect(existsSync(`dist/og/${slug}.jpg`)).toBe(true);
  }
});
