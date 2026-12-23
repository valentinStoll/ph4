import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { glueUnits } from '../src/lib/typography';

// Quality loop batch 5 (B-039 … B-048). Landscape checks live in landscape.spec.ts.
const BASE = basePath();
const BR01 = `${BASE}rezepte/br-01-weizenbrot/`;
/** Accepted desktop body text size on the legal pages and the 404 (px). */
const BODY_MIN_PX = 17;
const BODY_MAX_PX = 21;
/** Phone widths checked for the Schriftfeld (the second is the narrowest supported). */
const PHONE_WIDTHS = [390, 360];
/** The Schriftfeld test loops over many pages and variants. */
const LONG_TEST_MS = 120_000;
const BR02 = `${BASE}rezepte/br-02-halbvollkornbrot/`;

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

test('B-041: body text on the legal pages and the 404 is 17-21px on desktop', async ({ page }) => {
  test.skip(isMobileWidth(page), 'desktop body size only');
  for (const [path, selector] of [
    [`${BASE}datenschutz/`, '.legal-section__body p'],
    [`${BASE}404.html`, '.not-found__lead'],
  ]) {
    await open(page, path);
    const size = await page
      .locator(selector)
      .first()
      .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size, path).toBeGreaterThanOrEqual(BODY_MIN_PX);
    expect(size, path).toBeLessThanOrEqual(BODY_MAX_PX);
  }
});

test('B-043: legend swatches for teig and auskühlen differ', async ({ page }) => {
  await open(page, BR01);
  const fills = await page.evaluate(() => {
    const read = (kind: string) => {
      const el = document.querySelector(`.schedule__legend-swatch.schedule__fill--${kind}`);
      if (!el) return null;
      // The dough dots sit in a masked ::before layer since E5a (2026-12-22).
      const style = getComputedStyle(el);
      const layer = getComputedStyle(el, '::before');
      return [style.backgroundColor, style.backgroundImage, layer.maskImage].join(' | ');
    };
    return { dough: read('dough'), cool: read('cool') };
  });
  expect(fills.dough).not.toBeNull();
  if (fills.cool !== null) expect(fills.cool).not.toBe(fills.dough);
});

test('B-067: starter Fütterung uses the recipe Stückliste styling', async ({ page }) => {
  await open(page, `${BASE}starter/`);
  const feed = await page.evaluate(() => {
    // The first feed list is the Fütterung (the Merkhilfe follows in the text column).
    const list = document.querySelector('.starter-aside .parts-list--feed')!;
    const title = list.querySelector('.parts-list__title')!;
    return {
      bar: getComputedStyle(list.querySelector('.parts-list__head')!).backgroundColor,
      titleSize: getComputedStyle(title).fontSize,
      paper: getComputedStyle(list).backgroundImage !== 'none',
      positions: [...list.querySelectorAll('.parts-list__pos')].map((el) => el.textContent),
      amountFont: getComputedStyle(list.querySelector('.parts-list__amount')!).fontFamily,
    };
  });
  expect(feed.bar).toBe('rgb(10, 10, 10)');
  expect(feed.paper).toBe(true);
  // Round 5: Verhältnis, Mehl, Rhythmus, Lagerung.
  expect(feed.positions).toEqual(['01', '02', '03', '04']);
  expect(feed.amountFont).toMatch(/mono/i);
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

// B-052 (reopens B-048a): values never overflow their cell, at any width, for every
// recipe, plan and flour variant; neighbouring cells never overlap.
test('B-052: Schriftfeld values stay inside their cells', async ({ page }) => {
  test.setTimeout(LONG_TEST_MS);
  const widths = isMobileWidth(page) ? PHONE_WIDTHS : [page.viewportSize()!.width];
  const { height } = page.viewportSize()!;
  const recipes = [BR01, BR02, `${BASE}rezepte/br-05-sauerteig-toast/`];
  for (const width of widths) {
    await page.setViewportSize({ width, height });
    for (const path of recipes) {
      await open(page, path);
      const options = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLElement>('.recipe-toggles [data-recipe-option]')].map(
          (el) => `${el.dataset.recipeOption}:${el.dataset.value}`,
        ),
      );
      const combos = options.length ? options : [''];
      for (const combo of combos) {
        if (combo) {
          const [option, value] = combo.split(':');
          await page
            .locator(`.recipe-toggles [data-recipe-option="${option}"][data-value="${value}"]`)
            .first()
            .click();
        }
        // The Schriftfeld is a hang tag, 3° askew and swaying (2026-12-20):
        // laid flat, its cells are plain boxes.
        await page.addStyleTag({
          content:
            '.object-tag__card, .object-tag__pendulum, .object-tag__outline { rotate: none !important; animation: none !important; transition: none !important; }',
        });
        const problems = await page.evaluate(() => {
          const out: string[] = [];
          const cells = [...document.querySelectorAll<HTMLElement>('.title-block__field')].filter(
            (el) => el.getBoundingClientRect().width > 0,
          );
          for (const cell of cells) {
            const box = cell.getBoundingClientRect();
            for (const value of cell.querySelectorAll<HTMLElement>('dd:not([hidden])')) {
              if (value.scrollWidth > value.clientWidth + 0.5)
                out.push(`overflow: ${value.textContent}`);
              const range = document.createRange();
              range.selectNodeContents(value);
              for (const rect of range.getClientRects()) {
                if (rect.right > box.right + 0.5 || rect.left < box.left - 0.5)
                  out.push(`outside: ${value.textContent}`);
              }
            }
          }
          for (let i = 0; i < cells.length; i += 1)
            for (let j = i + 1; j < cells.length; j += 1) {
              const a = cells[i].getBoundingClientRect();
              const b = cells[j].getBoundingClientRect();
              const overlap =
                Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 &&
                Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
              if (overlap) out.push(`cells overlap: ${i}/${j}`);
            }
          return out;
        });
        expect(problems, `${path} ${combo} @${width}`).toEqual([]);
      }
    }
  }
});

test('B-048: ranges stay together with their unit', async ({ page }) => {
  expect(glueUnits('+30–40 %')).toBe('+30–⁠40 %');
  expect(glueUnits('250 °C')).toBe('250 °C');
  // Valentin, 2026-12-23: "2 Streifen" stays together.
  expect(glueUnits('In 2 Streifen teilen')).toBe('In 2\u00a0Streifen teilen');
  await open(page, BR02);
  const text = await page
    .locator('.work-plan')
    .first()
    .evaluate((el) => el.textContent ?? '');
  const range = text.match(/\d+–⁠\d+/);
  if (range) expect(text).toContain(range[0]);
});
