import { test, expect } from './fixtures';
import { MIN_TAP_TARGET, expectNavOpen, settleAnimations, viewportHeight } from './helpers';
import { basePath } from '../scripts/serve-dist.mjs';

// B-017/B-018/B-019: a phone turned sideways (844x390, touch) gets the mobile
// layout. Runs only in the "landscape" project (see playwright.config.ts).
/** Max share of the viewport height for loaf, expanded row photo and hero photo (B-054). */
const PHOTO_MAX_VH = 0.6;
/** Max share of the viewport height for the recipe hero photo. */
const HERO_MAX_VH = 0.52;
/** Max share of the viewport height for the starter jar. */
const JAR_MAX_VH = 0.7;
/** The home loaf must start at least this far (px) above the fold. */
const LOAF_PEEK_PX = 60;
const BR01 = `${basePath()}rezepte/br-01-weizenbrot/`;

async function openPage(page: import('@playwright/test').Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await page.locator('[data-recipe][data-active-factor]').waitFor({ state: 'attached' });
  // Valentin (2026-12-22): a phone on its side opens the bake mode over the
  // recipe page (tests/bake-mode-landscape.spec.ts). These tests are about
  // the page itself, so they leave it with "zur seite" first.
  const bakeMode = page.locator('[data-bake-mode]');
  await expect(bakeMode).toHaveJSProperty('open', true);
  await bakeMode.locator('[data-bake-leave]').tap();
  await expect(bakeMode).toHaveJSProperty('open', false);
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
    for (const height of heights) expect(height, selector).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
  }
});

test('landscape: the sheet opens, scrolls inside, and closes via the reachable close control', async ({
  page,
}) => {
  await openPage(page, BR01);
  await page.locator('[data-parts-bar]').tap();
  const dialog = page.locator('#parts-sheet');
  await expect(dialog).toBeVisible();
  await settleAnimations(page);
  const close = page.locator('#parts-sheet [data-parts-close]');
  const box = (await close.boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y + box.height).toBeLessThanOrEqual(viewportHeight(page));
  const body = page.locator('#parts-sheet .parts-sheet__body');
  // The body scrolls inside the sheet whenever the list is taller than the space (B-056 made it shorter).
  expect(await body.evaluate((el) => getComputedStyle(el).overflowY)).toBe('auto');
  await close.tap();
  await expect(dialog).toBeHidden();
});

test('landscape: the nav panel opens within the viewport and links are 44px tall', async ({
  page,
}) => {
  await openPage(page, BR01);
  await page.locator('.morph-nav[data-morph-nav-ready]').first().waitFor({ state: 'attached' });
  await page.locator('[data-morph-nav-toggle]').tap();
  await expectNavOpen(page);
  const links = await page
    .locator('.morph-nav__link')
    .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
  expect(links.length).toBeGreaterThan(0);
  for (const height of links) expect(height).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
  const panel = (await page.locator('.morph-nav__panel').boundingBox())!;
  expect(panel.y + panel.height).toBeLessThanOrEqual(viewportHeight(page));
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
      loaf: {
        top: loaf.top + scrollY,
        bottom: loaf.bottom + scrollY,
        left: loaf.left,
        right: loaf.right,
        height: loaf.height,
      },
      note: {
        top: note.top + scrollY,
        bottom: note.bottom + scrollY,
        left: note.left,
        right: note.right,
      },
      cta: { left: cta.left },
      label: { top: label.top + scrollY },
    };
  });
  expect(geometry.loaf.height).toBeLessThanOrEqual(PHOTO_MAX_VH * viewportHeight(page));
  const overlapsLoaf =
    geometry.note.bottom > geometry.loaf.top + 4 &&
    geometry.note.top < geometry.loaf.bottom &&
    geometry.note.right > geometry.loaf.left &&
    geometry.note.left < geometry.loaf.right;
  expect(overlapsLoaf).toBe(false);
  // N4-01 (Valentin, 2026-12-22): the loaf stands in front of the wordmark,
  // the lead in the column right of it.
  expect(geometry.cta.left).toBeGreaterThanOrEqual(geometry.loaf.right - 1);
  expect(geometry.label.top).toBeGreaterThan(geometry.loaf.bottom);
});

test('landscape: recipe hero photo is at most 52vh tall', async ({ page }) => {
  await page.goto(BR01);
  await page.evaluate(() => document.fonts.ready);
  const height = await page
    .locator('.recipe-hero__img')
    .first()
    .evaluate((el) => el.getBoundingClientRect().height);
  expect(height).toBeLessThanOrEqual(HERO_MAX_VH * viewportHeight(page) + 1);
});

// B-053: wordmark, intro text and the top of the loaf are on the first screen
// (round 5, block 9: no button in the intro any more).
test('landscape: home first screen shows the lead and the top of the loaf', async ({ page }) => {
  await page.goto(basePath());
  await page.evaluate(() => document.fonts.ready);
  const boxes = await page.evaluate(() => {
    const rect = (selector: string) => {
      const box = document.querySelector(selector)!.getBoundingClientRect();
      return { top: box.top, bottom: box.bottom };
    };
    return {
      lead: rect('.home-intro__lead'),
      loaf: rect('.home-intro__loaf-art .oven-spring-loaf'),
      wordmark: rect('.home-wordmark'),
    };
  });
  expect(boxes.wordmark.top).toBeLessThan(viewportHeight(page));
  expect(boxes.lead.bottom).toBeLessThanOrEqual(viewportHeight(page));
  expect(boxes.loaf.top).toBeLessThan(viewportHeight(page) - LOAF_PEEK_PX);
});

// B-054: the expanded row photo stays small in landscape.
test('landscape: the active row photo is at most 0.6 x the viewport height', async ({ page }) => {
  await page.goto(basePath());
  await page.evaluate(() => document.fonts.ready);
  const row = page.locator('.recipe-row').first();
  await row.scrollIntoViewIfNeeded();
  await row.evaluate((el) => el.setAttribute('data-active', ''));
  await settleAnimations(page);
  const height = await row
    .locator('.recipe-row__img')
    .evaluate((el) => el.getBoundingClientRect().height);
  expect(height).toBeGreaterThan(40);
  expect(height).toBeLessThanOrEqual(PHOTO_MAX_VH * viewportHeight(page));
});

// B-055: starter jar and 404 loaf respect the viewport height.
test('landscape: starter jar and 404 loaf are capped by height', async ({ page }) => {
  await page.goto(`${basePath()}starter/`);
  await page.evaluate(() => document.fonts.ready);
  // The stippled jar (N2-01b, Valentin 2026-12-22).
  const jar = await page
    .locator('.starter-jar [data-stipple-film]')
    .first()
    .evaluate((el) => el.getBoundingClientRect().height);
  expect(jar).toBeLessThanOrEqual(JAR_MAX_VH * viewportHeight(page));
  await page.goto(`${basePath()}404.html`);
  await page.evaluate(() => document.fonts.ready);
  // N4-09 (Valentin, 2026-12-22): the squashed loaf is part of the 404 drawing.
  const loaf = await page
    .locator('.not-found__drawing')
    .evaluate((el) => el.getBoundingClientRect().height);
  expect(loaf).toBeLessThanOrEqual(PHOTO_MAX_VH * viewportHeight(page));
});

// B-061/B-064: every short touch landscape viewport (not only >= 768px wide) gets
// the landscape layouts.
const SMALL_LANDSCAPES = [
  { width: 844, height: 390 },
  { width: 740, height: 360 },
  { width: 667, height: 375 },
];

for (const size of SMALL_LANDSCAPES) {
  test(`landscape ${size.width}x${size.height}: home, row photo, starter jar and 404 fit`, async ({
    page,
  }) => {
    const vh = size.height; // this test sets its own viewport
    await page.setViewportSize(size);
    await page.goto(basePath());
    await page.evaluate(() => document.fonts.ready);
    // Round 5: Valentin's full intro text is longer than a phone-landscape
    // screen; the text is never cut, so only the intro's start must be in the
    // first viewport (the CTA follows after scrolling).
    const lead = await page.locator('.home-intro__lead').boundingBox();
    expect(lead!.y, 'home intro starts in first viewport').toBeLessThan(vh);

    const row = page.locator('.recipe-row').first();
    await row.scrollIntoViewIfNeeded();
    await row.evaluate((el) => el.setAttribute('data-active', ''));
    await settleAnimations(page);
    const photo = await row
      .locator('.recipe-row__img')
      .evaluate((el) => el.getBoundingClientRect().height);
    expect(photo).toBeLessThanOrEqual(PHOTO_MAX_VH * vh);

    await page.goto(`${basePath()}starter/`);
    await page.evaluate(() => document.fonts.ready);
    const jar = await page
      .locator('.starter-jar [data-stipple-film]')
      .first()
      .evaluate((el) => el.getBoundingClientRect().height);
    expect(jar).toBeLessThanOrEqual(vh);

    await page.goto(`${basePath()}404.html`);
    await page.evaluate(() => document.fonts.ready);
    const button = await page.locator('.not-found a').first().boundingBox();
    expect(button!.y + button!.height, '404 button in first viewport').toBeLessThanOrEqual(vh);

    await page.goto(BR01);
    await page.evaluate(() => document.fonts.ready);
    const hero = await page
      .locator('.recipe-hero__img')
      .first()
      .evaluate((el) => el.getBoundingClientRect().height);
    expect(hero).toBeLessThanOrEqual(PHOTO_MAX_VH * vh);
  });
}
