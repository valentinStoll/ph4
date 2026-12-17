import AxeBuilder from '@axe-core/playwright';
import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { builtRecipeIds, readRecipeSources } from '../scripts/recipe-sources.mjs';
import { settleAnimations, waitForScrollEnd } from './helpers';

// Home page (task 3.1).
const PAGE = basePath();
const ROW = '[data-recipe-row]';
/** Hover photo: gap to the row's own name; rotation adds up to ~7px to its bounding box (px). */
const PHOTO_NAME_GAP_MIN_PX = 8;
const PHOTO_ROW_OVERHANG_PX = 24 + 8;
/** Compact starter jar on mobile (Final-Mobil-Start): 12 columns x 7 rows of 11px mono, px. */
const COMPACT_JAR_HEIGHT = { min: 90, max: 102 };
const COMPACT_JAR_TEXT_WIDTH = { min: 85, max: 100 };
const COMPACT_JAR_MAX_WIDTH_PX = 120;
const SECTION_ORDER = ['wordmark', 'intro', 'starter', 'recipes', 'flour-overview', 'lessons'];
/** Collection ids = recipe file names of the published recipes (the production build). */
const RECIPE_IDS = builtRecipeIds();
/** Rows with a photo (recipes without photos show a placeholder frame, no <picture>). */
const PHOTO_ROW_COUNT = readRecipeSources().filter(
  ({ id, source }) => RECIPE_IDS.includes(id) && /^photos:/m.test(source),
).length;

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

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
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
  await expect(page.locator(`${ROW} source[type="image/avif"]`)).toHaveCount(PHOTO_ROW_COUNT);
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

test('desktop: the hover photo never covers any recipe name or its own row meta', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop and laptop only');
  const rows = page.locator(ROW);
  const count = await rows.count();
  const intersects = (a: Box, b: Box) =>
    a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
  for (let index = 0; index < count; index++) {
    const row = rows.nth(index);
    await row.hover();
    await expect(photoOf(row)).toHaveCSS('opacity', '1');
    await expect(row.locator('.recipe-row__meta')).toHaveCSS('opacity', '0');
    // Settle the rise before measuring; the box of the rotated image is
    // slightly larger than the image (conservative).
    await settleAnimations(page);
    const photo = (await row.locator('.recipe-row__img').boundingBox())!;
    for (let other = 0; other < count; other++) {
      const name = (await nameOf(rows.nth(other)).boundingBox())!;
      expect(
        intersects(photo, name),
        `row ${index}: photo ${JSON.stringify(photo)} covers name of row ${other} ${JSON.stringify(name)}`,
      ).toBe(false);
    }
    const ownName = (await nameOf(row).boundingBox())!;
    // 24px gap (the rotated box is up to ~7px wider), or pulled back to the row edge.
    if (photo.x >= ownName.x + ownName.width) {
      expect(photo.x - (ownName.x + ownName.width)).toBeGreaterThanOrEqual(PHOTO_NAME_GAP_MIN_PX);
    }
    const rowBox = (await row.boundingBox())!;
    expect(photo.x + photo.width, `row ${index}: photo inside the row`).toBeLessThanOrEqual(
      rowBox.x + rowBox.width + PHOTO_ROW_OVERHANG_PX,
    );
    // Other rows keep their meta text visible.
    for (let other = 0; other < count; other++) {
      if (other !== index) {
        await expect(rows.nth(other).locator('.recipe-row__meta')).toHaveCSS('opacity', '1');
      }
    }
  }
});

test('desktop: the loaf column starts at the horizontal centre or right of it', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop and laptop only');
  const loaf = (await page
    .locator('[data-home-section="intro"] [data-oven-spring-loaf]')
    .boundingBox())!;
  const viewport = page.viewportSize()!;
  expect(loaf.x).toBeGreaterThanOrEqual(viewport.width / 2 - 1);
  expect(loaf.width).toBeGreaterThan(viewport.width * 0.4);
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

test('B-012: arriving at /#rezepte activates the centre row once', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('mobile'), 'mobile only');
  await page.goto(`${PAGE}#rezepte`);
  await page.evaluate(() => document.fonts.ready);
  await waitForScrollEnd(page);
  // Whatever row sits at the vertical centre after the jump is active (none in a gap).
  const activeMinusCentre = () =>
    page.evaluate(() => {
      const centre = window.innerHeight / 2;
      const rows = [...document.querySelectorAll<HTMLElement>('[data-recipe-row]')];
      const atCentre = rows.filter((row) => {
        const { top, bottom } = row.getBoundingClientRect();
        return top <= centre && bottom >= centre;
      });
      return rows.filter((row) => row.hasAttribute('data-active')).length - atCentre.length;
    });
  // The component re-evaluates on scrollend: poll until it has caught up.
  await expect.poll(activeMinusCentre).toBe(0);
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

test('mobile home: compact starter jar matches Final-Mobil-Start and is animated', async ({
  page,
}, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('mobile'), 'compact jar is mobile only');
  await page.goto(PAGE);
  const jar = page.locator('.home-starter__compact [data-starter-jar-art]');
  await jar.scrollIntoViewIfNeeded();
  // Mockup: 11 px mono, 12 columns x 7 rows at line-height 1.25 (about 92 x 96 px).
  const box = await jar.boundingBox();
  expect(box!.height).toBeGreaterThan(COMPACT_JAR_HEIGHT.min);
  expect(box!.height).toBeLessThan(COMPACT_JAR_HEIGHT.max);
  const textWidth = await jar.evaluate((el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    return range.getBoundingClientRect().width;
  });
  expect(textWidth).toBeGreaterThan(COMPACT_JAR_TEXT_WIDTH.min);
  expect(textWidth).toBeLessThan(COMPACT_JAR_TEXT_WIDTH.max);
  expect(box!.width).toBeLessThanOrEqual(COMPACT_JAR_MAX_WIDTH_PX);
  if (!testInfo.project.name.endsWith('-reduced')) {
    await expect(page.locator('.home-starter__compact [data-starter-jar]')).toHaveAttribute(
      'data-running',
      'true',
    );
  }
});
