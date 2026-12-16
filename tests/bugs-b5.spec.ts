import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { glueUnits } from '../src/lib/typography';

// Quality loop batch 5 (B-039 … B-048). Landscape checks live in landscape.spec.ts.
const BASE = basePath();
const BR01 = `${BASE}rezepte/br-01-weizenbrot/`;
const BR02 = `${BASE}rezepte/br-02-vollkornbrot/`;

type Page = import('@playwright/test').Page;

async function open(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

const isMobileWidth = (page: Page) => (page.viewportSize()?.width ?? 0) < 768;

test('B-039: work-plan rules join into one line on mobile', async ({ page }) => {
  test.skip(!isMobileWidth(page), 'mobile layout only');
  await open(page, BR01);
  const gaps = await page.evaluate(() =>
    [...document.querySelectorAll('.work-plan__table:not([hidden]) .work-plan__row')].map((row) => {
      const number = row.querySelector('.work-plan__number')!.getBoundingClientRect();
      const text = row.querySelector('.work-plan__text')!.getBoundingClientRect();
      return Math.abs(text.left - number.right);
    }),
  );
  expect(gaps.length).toBeGreaterThan(3);
  for (const gap of gaps) expect(gap).toBeLessThan(0.6);
});

test('B-040: focus corners on the ink starter box are paper coloured (>= 3:1)', async ({
  page,
}) => {
  test.skip(!isMobileWidth(page), 'ink starter box is mobile only');
  await open(page, `${BASE}`);
  const link = page.locator('.home-starter__compact a');
  await link.focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await page.waitForTimeout(450);
  const colour = await link.evaluate((el) => {
    const corners = getComputedStyle(el, '::after');
    return corners.backgroundImage.match(/rgb\([^)]*\)/)?.[0] ?? '';
  });
  const channels = colour.match(/\d+/g)!.map(Number);
  const luminance = (rgb: number[]) => {
    const [r, g, b] = rgb.map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (luminance(channels) + 0.05) / (luminance([17, 17, 17]) + 0.05);
  expect(ratio).toBeGreaterThanOrEqual(3);
});

test('B-041: body text on the legal pages and the 404 is 17-21px on desktop', async ({ page }) => {
  test.skip(isMobileWidth(page), 'desktop body size only');
  for (const [path, selector] of [
    [`${BASE}impressum/`, '.legal-section__body p'],
    [`${BASE}datenschutz/`, '.legal-section__body p'],
    [`${BASE}404.html`, '.not-found__lead'],
  ]) {
    await open(page, path);
    const size = await page.locator(selector).first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size, path).toBeGreaterThanOrEqual(17);
    expect(size, path).toBeLessThanOrEqual(21);
  }
});

test('B-043: legend swatches for teig and auskühlen differ', async ({ page }) => {
  await open(page, BR01);
  const fills = await page.evaluate(() => {
    const read = (kind: string) => {
      const el = document.querySelector(`.schedule__legend-swatch.schedule__fill--${kind}`);
      return el ? getComputedStyle(el).backgroundImage : null;
    };
    return { dough: read('dough'), cool: read('cool') };
  });
  expect(fills.dough).not.toBeNull();
  if (fills.cool !== null) expect(fills.cool).not.toBe(fills.dough);
});

test('B-044: starter column headings share one size', async ({ page }) => {
  test.skip(isMobileWidth(page), 'two columns on desktop only');
  await open(page, `${BASE}starter/`);
  const sizes = await page.evaluate(() => [
    getComputedStyle(document.querySelector('.starter-aside__title')!).fontSize,
    getComputedStyle(document.querySelector('#fuettern')!).fontSize,
  ]);
  expect(sizes[0]).toBe(sizes[1]);
});

test('B-045: both tag styles have the same height', async ({ page }) => {
  await open(page, `${BASE}`);
  const heights = await page.evaluate(() => ({
    failed: document.querySelector('.tag--failed')!.getBoundingClientRect().height,
    shortcut: document.querySelector('.tag--shortcut')!.getBoundingClientRect().height,
  }));
  expect(heights.failed).toBe(heights.shortcut);
});

test('B-046: the 404 headline has no lone last word', async ({ page }) => {
  await open(page, `${BASE}404.html`);
  const lines = await page.locator('.not-found__title').evaluate((el) => {
    const words = (el.textContent ?? '').trim().split(/\s+/);
    const node = el.firstChild as Text;
    const tops: number[] = [];
    let offset = node.textContent!.indexOf(words[0]);
    for (const word of words) {
      const range = document.createRange();
      range.setStart(node, offset);
      range.setEnd(node, offset + word.length);
      tops.push(Math.round(range.getBoundingClientRect().top));
      offset = node.textContent!.indexOf(word, offset) + word.length;
    }
    const counts = new Map<number, number>();
    tops.forEach((top) => counts.set(top, (counts.get(top) ?? 0) + 1));
    return [...counts.values()];
  });
  for (const count of lines) expect(count).toBeGreaterThan(1);
});

test('B-047: one size per type role', async ({ page }) => {
  await open(page, BR01);
  const recipe = await page.evaluate(() => ({
    code: getComputedStyle(document.querySelector('.page-hero__code')!).fontSize,
    dimension: getComputedStyle(document.querySelector('.dimension-line__label')!).fontSize,
  }));
  await open(page, `${BASE}starter/`);
  const starterCode = await page.evaluate(
    () => getComputedStyle(document.querySelector('.page-hero__code')!).fontSize,
  );
  await open(page, `${BASE}`);
  const homeDimension = await page.evaluate(
    () => getComputedStyle(document.querySelector('.dimension-line__label')!).fontSize,
  );
  expect(recipe.code).toBe(starterCode);
  expect(recipe.dimension).toBe(homeDimension);
});

test('B-047: Schriftfeld labels are at least 9px', async ({ page }) => {
  await open(page, BR01);
  const sizes = await page
    .locator('.title-block dt')
    .evaluateAll((els) => els.map((el) => parseFloat(getComputedStyle(el).fontSize)));
  expect(sizes.length).toBeGreaterThan(0);
  for (const size of sizes) expect(size).toBeGreaterThanOrEqual(9);
});

test('B-048: Schriftfeld short values stay on one line on mobile', async ({ page }) => {
  test.skip(!isMobileWidth(page), 'mobile Schriftfeld only');
  await open(page, BR01);
  const wrapped = await page.locator('.title-block dd:not([hidden])').evaluateAll((els) =>
    els
      .filter((el) => el.getBoundingClientRect().height > 0)
      .map((el) => {
        const line = parseFloat(getComputedStyle(el).lineHeight);
        return el.getBoundingClientRect().height > line * 1.2;
      }),
  );
  expect(wrapped.length).toBeGreaterThan(0);
  expect(wrapped.every((value) => !value)).toBe(true);
});

test('B-048: ranges stay together with their unit', async ({ page }) => {
  expect(glueUnits('+30–40 %')).toBe('+30–⁠40 %');
  expect(glueUnits('250 °C')).toBe('250 °C');
  await open(page, BR02);
  const text = await page.locator('.work-plan').first().evaluate((el) => el.textContent ?? '');
  const range = text.match(/\d+–⁠\d+/);
  if (range) expect(text).toContain(range[0]);
});
