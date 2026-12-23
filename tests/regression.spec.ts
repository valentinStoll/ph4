import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { GENERAL_FAQ_TOPICS } from '../src/lib/faqTopics';

// Regression guard for the four key pages (home, starter, BR-01, PDF print
// page) at 1512x860 (project "laptop") and 390x844 (project "mobile").
//
// (a) Element presence: every significant element must be visible and carry
//     content. This is the primary guard; it fails when a part of a page is
//     removed or breaks (e.g. the work-plan margin notes that once vanished
//     unnoticed, B-065).
// (b) Screenshot baselines (toHaveScreenshot): first screen per page (clipped
//     to the viewport) plus the full PDF page. A batch that INTENTIONALLY
//     changes a page updates the baselines for just that test with
//     `npx playwright test tests/regression.spec.ts -g "<name>" --update-snapshots`;
//     the verifier looks at the new images before accepting them.
//
// maxDiffPixelRatio 0.01: tolerates sub-pixel anti-aliasing and font
// hinting noise between runs (about 1 % of the pixels), but fails when a
// block, a note or a heading disappears or moves. Dynamic parts (animated
// jar, "stand" date, type plate date, PDF size text, signature date) are
// masked.

test.use({ reducedMotion: 'reduce' });
test.beforeEach(({}, testInfo) => {
  test.skip(
    !['laptop', 'mobile'].includes(testInfo.project.name),
    'regression runs at 1512 and 390',
  );
});

interface Expectation {
  /** Human-readable name for failure messages. */
  name: string;
  selector: string;
  /** Minimum number of visible matches (default 1). */
  min?: number;
  /** Require non-empty text (default true); set false for pure graphics. */
  text?: boolean;
}

/** Returns the visible matches of a selector. */
async function visibleMatches(page: Page, selector: string): Promise<Locator[]> {
  const all = await page.locator(selector).all();
  const visible: Locator[] = [];
  for (const item of all) if (await item.isVisible()) visible.push(item);
  return visible;
}

async function assertPresent(page: Page, expectations: Expectation[]) {
  const missing: string[] = [];
  for (const { name, selector, min = 1, text = true } of expectations) {
    const visible = await visibleMatches(page, selector);
    if (visible.length < min) {
      missing.push(`${name} (${selector}): ${visible.length} visible, expected >= ${min}`);
      continue;
    }
    if (!text) continue;
    for (const item of visible) {
      const content = ((await item.textContent()) ?? '').trim();
      if (!content) {
        missing.push(`${name} (${selector}): visible but empty`);
        break;
      }
    }
  }
  expect(missing, `missing or empty elements:\n${missing.join('\n')}`).toEqual([]);
}

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
  // Reduced motion shows every reveal in its final state; give it a frame.
  await page.waitForTimeout(300);
}

const isMobileViewport = (page: Page) => (page.viewportSize()?.width ?? 0) < 700;

const SHOT = { maxDiffPixelRatio: 0.01, animations: 'disabled' as const };

test.describe('home /', () => {
  test('elements are present', async ({ page }) => {
    await open(page, '');
    await assertPresent(page, [
      { name: 'wordmark', selector: '.home-wordmark' },
      { name: 'nav wordmark', selector: '.morph-nav__wordmark' },
      { name: 'nav toggle', selector: '.morph-nav__toggle', text: false },
      { name: 'intro lead', selector: '.home-intro__lead' },
      { name: 'loaf art', selector: '.home-intro__loaf-art', text: false },
      // N4-01 (Valentin, 2026-12-22): on phones the loaf stands in the 4 and
      // its note has no room above the ear, so it shows on wide screens only.
      ...(isMobileViewport(page)
        ? []
        : [{ name: 'loaf note', selector: '.home-intro__loaf .margin-note' }]),
      { name: 'tool wall', selector: '#equipment .tool-wall__sheet' },
      {
        name: 'dimension line',
        selector: '.home-intro__loaf .dimension-line .dimension-line__label',
      },
      // Round 5, block 9: one starter block on all widths, scale labels
      // instead of the jar note, "Über pH4" at the end.
      { name: 'starter box', selector: '.home-starter__full' },
      { name: 'starter heading', selector: '.home-starter__heading' },
      { name: 'starter sentence', selector: '.home-starter__intro' },
      // N2-01b (Valentin, 2026-12-22): the stippled jar.
      {
        name: 'jar',
        selector: '.home-starter__full .starter-jar [data-stipple-film]',
        text: false,
      },
      { name: 'jar scale', selector: '.home-starter__full .starter-jar__scale-mark', min: 2 },
      { name: 'jar stages', selector: '.home-starter__full .starter-jar__stage', min: 3 },
      { name: 'starter button', selector: '.home-starter__button' },
      { name: 'recipe rows', selector: '.recipe-row', min: 3 },
      { name: 'recipe codes', selector: '.recipe-row__code', min: 3 },
      { name: 'lessons heading', selector: '.home-lessons__heading' },
      // One topic per group of the general FAQ (FQ1: four groups).
      // Lab notebook (Valentin 2026-12-23: "FAQ: Bau Zettel 3 (Laborbuch) mit
      // Entwurf C ein."): the topics are tabs, the questions lines.
      { name: 'lesson topics', selector: '.lessons-tab', min: GENERAL_FAQ_TOPICS.length },
      { name: 'lesson items', selector: '.lessons-line', min: 3 },
      { name: 'about heading', selector: '[data-home-section="about"] h2' },
      { name: 'about text', selector: '.home-about__text' },
      { name: 'footer', selector: '.site-footer' },
      { name: 'footer links', selector: '.site-footer__links a', min: 2 },
    ]);
  });

  test('first screen baseline', async ({ page }) => {
    await open(page, '');
    await expect(page).toHaveScreenshot('home.png', {
      ...SHOT,
      mask: [page.locator('.starter-jar__film-wrap')],
    });
  });
});

test.describe('starter /starter/', () => {
  test('elements are present', async ({ page }) => {
    await open(page, 'starter/');
    await assertPresent(page, [
      { name: 'code', selector: '.page-hero__code' },
      { name: 'title', selector: '.page-hero__name' },
      { name: 'subtitle', selector: '.page-hero__subtitle' },
      { name: 'jar', selector: '.starter-jar [data-stipple-film]', text: false },
      // On phones the jar shows no note (Valentin, 2026-12-23).
      { name: 'jar note', selector: '.starter-jar .margin-note', min: 0 },
      // Not on phones (Valentin, 2026-12-23); its text is checked in round5.spec.ts.
      { name: 'stage note', selector: '.starter-jar__stage-note', min: 0 },
      { name: 'section notes', selector: '.starter-work__note', min: 2 },
      { name: 'merkhilfe rows', selector: '.starter-work__guide .starter-feed__row', min: 3 },
      { name: 'rhythm rows', selector: '.starter-jar__stage', min: 3 },
      { name: 'feeding title', selector: '.parts-list--feed .parts-list__title' },
      { name: 'feeding rows', selector: '.starter-feed__row', min: 1 },
      // objekt (desktop only) and blatt; mehl repeated the Fütterung (B-095).
      { name: 'title block', selector: '.title-block__field', min: 1 },
      { name: 'explanation heading', selector: '.starter-work .section-heading' },
      { name: 'explanation sections', selector: '[data-starter-section]', min: 4 },
      { name: 'back button', selector: '.starter-back a.button' },
      { name: 'footer', selector: '.site-footer' },
    ]);
  });

  test('first screen baseline', async ({ page }) => {
    await open(page, 'starter/');
    await expect(page).toHaveScreenshot('starter.png', {
      ...SHOT,
      // The type plate's date is written by an inline script on every visit
      // (today's date), so only that one field is masked.
      mask: [
        page.locator('.starter-jar__film-wrap'),
        page.locator('.title-block'),
        page.locator('[data-type-plate-date]'),
      ],
    });
  });

  test('feeding list baseline', async ({ page }) => {
    await open(page, 'starter/');
    const feeding = page.locator('.starter-aside .parts-list--feed');
    await feeding.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await expect(feeding).toHaveScreenshot('starter-feeding.png', SHOT);
  });
});

test.describe('recipe /rezepte/br-01-weizenbrot/', () => {
  const PATH = 'rezepte/br-01-weizenbrot/';

  test('elements are present', async ({ page }) => {
    await open(page, PATH);
    const mobile = isMobileViewport(page);
    await assertPresent(page, [
      { name: 'hero code', selector: '.page-hero__code' },
      { name: 'title', selector: '.page-hero__name' },
      { name: 'subtitle', selector: '.page-hero__subtitle' },
      { name: 'hero meta', selector: '.page-hero__meta' },
      { name: 'hero photo', selector: '.recipe-hero__img', text: false },
      // N4-02 (Valentin, 2026-12-22): Pain de Campagne has no photo yet; its
      // dimension sheet carries the measures and the line under it hides.
      {
        name: 'hero dimension line or sheet',
        selector: '.recipe-hero__photo + .dimension-line, .dimension-line, .loaf-sheet',
        text: false,
      },
      { name: 'toggles', selector: '.recipe-toggles__button', min: 2 },
      // Mobile moves the parts list into a sheet behind the bottom bar and
      // hides the crumb photo (by design, see the recipe page styles).
      ...(mobile
        ? []
        : [
            { name: 'parts list', selector: '.parts-list' },
            { name: 'parts rows', selector: '.parts-list__table tbody tr', min: 5 },
            { name: 'parts amounts', selector: '.parts-list__amount', min: 5 },
            {
              name: 'crumb photo',
              selector: '.recipe-aside__crumb .detail-photo__img',
              text: false,
            },
            { name: 'crumb caption', selector: '.recipe-aside__crumb .detail-photo__caption' },
          ]),
      // Phones: the small tag shows blatt only (N1, Valentin 2026-12-21).
      { name: 'Schriftfeld', selector: '.title-block__field', min: mobile ? 1 : 2 },
      { name: 'work plan heading', selector: '.recipe-work .section-heading' },
      { name: 'work plan steps', selector: '.work-plan__row', min: 9 },
      { name: 'work plan step text', selector: '.work-plan__step-text', min: 9 },
      // B-065: the handwritten margin notes of the work plan.
      { name: 'work plan margin notes', selector: '.work-plan .margin-note', min: 1 },
      { name: 'work plan closing line', selector: '.work-plan__closing' },
      { name: 'schedule heading', selector: '.recipe-schedule__head' },
      {
        name: 'schedule segments',
        selector: mobile ? '.sv__segment' : '.sh__segment',
        min: 5,
        text: false,
      },
      { name: 'schedule notes', selector: mobile ? '.sv__notes *' : '.schedule__note', min: 5 },
      { name: 'schedule chips', selector: '.schedule__chip', min: 3 },
      { name: 'schedule legend', selector: '.schedule__legend li', min: 4 },
      { name: 'PDF preview', selector: '.recipe-pdf__img', text: false },
      { name: 'PDF download', selector: '.recipe-pdf__action a.button' },
      {
        name: 'lessons link',
        selector: mobile ? '.recipe-work__lessons' : '.recipe-aside__lessons',
      },
      { name: 'footer', selector: '.site-footer' },
      ...(mobile ? [{ name: 'parts bar', selector: '.parts-bar' }] : []),
    ]);
  });

  test('images are decoded', async ({ page }) => {
    await open(page, PATH);
    for (const selector of [
      'img.recipe-hero__img',
      '.recipe-aside__crumb img.detail-photo__img',
      '.recipe-pdf__img',
    ]) {
      // Hidden: crumb photo on mobile, photos of other variants (round 7, block 47).
      const img = page.locator(`${selector}:visible`).first();
      if ((await img.count()) === 0) continue;
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
        .toBe(true);
    }
  });

  test('first screen baseline', async ({ page }) => {
    await open(page, PATH);
    await expect(page).toHaveScreenshot('recipe-br-01.png', {
      ...SHOT,
      mask: [page.locator('.title-block')],
    });
  });

  test('work plan baseline', async ({ page }) => {
    await open(page, PATH);
    const plan = page.locator('.work-plan').first();
    await plan.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    await expect(plan).toHaveScreenshot('recipe-br-01-work-plan.png', SHOT);
  });
});

test.describe('PDF print page /pdf/br-01-weizenbrot/', () => {
  const PATH = 'pdf/br-01-weizenbrot/';

  // Night round N6-A (Valentin, 2026-12-22: "Zeichnungsblatt A übernehmen,
  // nur diese eine Version"): the drawing sheet replaced the concrete sidebar.
  test('elements are present', async ({ page }) => {
    await open(page, PATH);
    await assertPresent(page, [
      { name: 'sheet', selector: '[data-pdf-sheet]' },
      { name: 'code', selector: '.za__code' },
      { name: 'title', selector: '.za__title' },
      { name: 'work plan', selector: '[data-fit-zone="arbeitsplan"]' },
      { name: 'steps', selector: '.za__step', min: 1 },
      { name: 'parts', selector: '.za__part', min: 5 },
      { name: 'part amounts', selector: '.za__part-amount', min: 5 },
      { name: 'bread drawing', selector: '.za__object svg', text: false },
      { name: 'notes field', selector: '.za__own' },
      { name: 'title block', selector: '.za__fields' },
      { name: 'signature', selector: '.za__signature' },
      { name: 'schedule', selector: '.sheet-schedule' },
      { name: 'punch mark', selector: '[data-punch-mark]', text: false },
    ]);
  });

  test('the notes field is millimetre paper', async ({ page }) => {
    await open(page, PATH);
    const image = await page
      .locator('.za__own')
      .evaluate((field) => getComputedStyle(field).backgroundImage);
    expect(image).toContain('linear-gradient');
  });

  test('full page baseline', async ({ page }) => {
    await open(page, PATH);
    await expect(page).toHaveScreenshot('pdf-br-01.png', {
      ...SHOT,
      fullPage: true,
      mask: [page.locator('.za__signature')],
    });
  });
});
