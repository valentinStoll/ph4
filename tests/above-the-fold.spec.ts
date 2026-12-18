import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';

// Above-the-fold rule (SPEC §4/§5, task 3.1b): on the first screen, without
// scrolling, the key elements are fully inside the viewport. Laptop 1512×860
// is the target; desktop 1280×800 gets the same guarantee, mobile 390×844 at
// least wordmark + loaf. Layout boxes do not depend on the reveal or the loaf
// frame, so the motion and reduced-motion projects are checked alike.

const RECIPE_PATH = '/rezepte/br-01-weizenbrot/';

const isMobileProject = (projectName: string) => projectName.startsWith('mobile');

async function openAtTop(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
}

async function expectInFirstScreen(page: Page, locator: Locator, name: string) {
  const viewport = page.viewportSize()!;
  const box = await locator.boundingBox();
  expect(box, `${name} has a layout box`).not.toBeNull();
  expect(box!.y, `${name} top`).toBeGreaterThanOrEqual(0);
  expect(box!.y + box!.height, `${name} bottom`).toBeLessThanOrEqual(viewport.height);
  expect(box!.x, `${name} left`).toBeGreaterThanOrEqual(0);
  expect(box!.x + box!.width, `${name} right`).toBeLessThanOrEqual(viewport.width);
}

/**
 * Round 6 (blocks 34/36): every flour variant has an info line under the
 * toggles now, so the body row starts lower. The Stückliste bar and the
 * Arbeitsplan heading must start in the first screen (at least 24px of them
 * visible), not end in it.
 */
async function expectStartsInFirstScreen(page: Page, locator: Locator, name: string, slack = 0) {
  const viewport = page.viewportSize()!;
  const box = await locator.boundingBox();
  expect(box, `${name} has a layout box`).not.toBeNull();
  expect(box!.y, `${name} top`).toBeGreaterThanOrEqual(0);
  expect(box!.y + 24, `${name} visible start`).toBeLessThanOrEqual(viewport.height + slack);
}

test('home: wordmark and complete loaf are in the first screen', async ({ page }, testInfo) => {
  // Round 5: on mobile Valentin's full intro text comes before the loaf (text
  // never cut), so there only the wordmark and the intro's start must be in the
  // first screen; desktop and laptop keep the whole loaf.
  await openAtTop(page, '/');
  const intro = page.locator('[data-home-section="intro"]');
  if (isMobileProject(testInfo.project.name)) {
    await expectInFirstScreen(page, page.locator('[data-home-section="wordmark"]'), 'wordmark');
    const lead = (await intro.locator('.home-intro__lead').boundingBox())!;
    expect(lead.y, 'intro starts in the first screen').toBeLessThan(page.viewportSize()!.height);
    return;
  }
  await expectInFirstScreen(page, page.locator('[data-home-section="wordmark"]'), 'wordmark');
  await expectInFirstScreen(page, intro.locator('[data-oven-spring-loaf]'), 'loaf');
  await expectInFirstScreen(page, intro.locator('[data-dimension-line]'), 'dimension line');
  await expectInFirstScreen(page, intro.locator('[data-dimension-label]'), 'dimension label');
});

test('home: margin note and lead are in the first screen (desktop, laptop)', async ({
  page,
}, testInfo) => {
  test.skip(isMobileProject(testInfo.project.name), 'mobile only needs wordmark + loaf');
  await openAtTop(page, '/');
  const intro = page.locator('[data-home-section="intro"]');
  await expectInFirstScreen(page, intro.locator('.home-intro__note'), 'margin note');
  // Round 5, block 9: the intro has no button any more.
  await expectInFirstScreen(page, intro.locator('.home-intro__lead'), 'lead');
});

test('recipe: hero, toggles and the Stückliste/Arbeitsplan headings are in the first screen (desktop, laptop)', async ({
  page,
}, testInfo) => {
  test.skip(isMobileProject(testInfo.project.name), 'mobile scrolls to the parts list');
  await openAtTop(page, RECIPE_PATH);
  // Round 6, block 38: the subtitles are final (round 5, block 11), so the
  // real one is measured; no injected two-line stand-in any more.
  const toggles = page.locator('.recipe-toggles[data-recipe-controls]');
  // Rendered hidden until the controls script has run.
  await expect(toggles).toBeVisible();
  await expectInFirstScreen(page, page.locator('#recipe-title'), 'recipe name');
  // Round 7, block 47: the photo or its "foto folgt" area.
  await expectInFirstScreen(
    page,
    page.locator('.page-hero img:visible, .page-hero .photo-placeholder:visible').first(),
    'hero photo',
  );
  await expectInFirstScreen(
    page,
    page.locator('.page-hero [data-dimension-label]'),
    'dimension label',
  );
  await expectInFirstScreen(page, toggles, 'toggles');
  // Round 7 answers: BR-01 opens on Landbrot, whose note (Valentin's text) runs
  // to two lines at 1280; the layout allows one line, the rest is slack.
  const noteOverflow = await page
    .locator('.recipe-variant-info p:not([hidden])')
    .evaluate((note) => {
      const lineHeight = parseFloat(getComputedStyle(note).lineHeight);
      return Math.max(0, note.getBoundingClientRect().height - lineHeight);
    });
  // Round 12, blocks 68/77 (Valentin): the Mehl note stands under the
  // description on every width, so its height is slack too.
  const flourNote = await page.locator('[data-flour-overview-note]').evaluate((note) => {
    const style = getComputedStyle(note);
    return (
      note.getBoundingClientRect().height +
      parseFloat(style.marginTop) +
      parseFloat(style.marginBottom)
    );
  });
  const slack = noteOverflow + flourNote;
  await expectStartsInFirstScreen(
    page,
    page.locator('.recipe-aside .parts-list__head').first(),
    'Stückliste header bar',
    slack,
  );
  await expectStartsInFirstScreen(page, page.locator('#arbeitsplan'), 'Arbeitsplan heading', slack);
});
