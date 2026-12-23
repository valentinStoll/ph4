import AxeBuilder from '@axe-core/playwright';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { FrameLocator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Night round, N3 "20 % besser" (src/aesthetik/nacht/zwanzig-prozent/): eight
// site-wide levers, shown on the real pages in frames. The page exists only in
// the aesthetics build (dist-aesthetik/); the site itself is untouched.
const PAGE = `${basePath()}aesthetik/nacht/zwanzig-prozent/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
/** Stable ids Valentin refers to. */
const LEVERS = ['Z-01', 'Z-02', 'Z-03', 'Z-04', 'Z-05', 'Z-06', 'Z-07', 'Z-08'];
const INK = 'rgb(10, 10, 10)';

const afterFrame = (page: Page) => page.frameLocator('[data-zp-iframe="after"]');
const beforeFrame = (page: Page) => page.frameLocator('[data-zp-iframe="before"]');
/** The chip of a choice: the input itself is visually hidden. */
const chip = (page: Page, name: string, value: string) =>
  page.locator(`label:has(input[name="${name}"][value="${value}"])`);
const flags = (frame: FrameLocator) =>
  frame.locator('html').evaluate((root) => root.getAttribute('data-zp') ?? '');
const isPhone = (projectName: string) => projectName.startsWith('mobile');

test.describe('normal build does not know the lever test page', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('lever test page', () => {
  aesthetikTest('lists eight levers with before, after and a button', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('heading', { level: 1, name: '20 % besser' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    for (const id of LEVERS) {
      const card = page.locator(`#${id.toLowerCase()}`);
      await expect(card.locator('[data-zp-show]')).toHaveAttribute('data-zp-show', id);
      await expect(card.locator('.zp-card__pair dt')).toHaveText(['vorher', 'nachher']);
    }
    await expect(page.locator('#fragen li')).toHaveCount(9);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest('chips and buttons are at least 44px tall', async ({ page }) => {
    await page.goto(PAGE);
    const heights = await page
      .locator('.zp-chip span, .zp-button')
      .evaluateAll((targets) =>
        targets
          .filter((target) => (target as HTMLElement).offsetParent !== null)
          .map((target) => target.getBoundingClientRect().height),
      );
    expect(heights.length).toBeGreaterThan(20);
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
  });

  aesthetikTest(
    'starts with all levers on the right and the site of today on the left',
    async ({ page }, testInfo) => {
      await page.goto(PAGE);
      await expect(page.locator('[data-zp-now]')).toHaveText('alles zusammen');
      await expect.poll(() => flags(afterFrame(page))).toBe('z01 z02 z03 z04b z05 z06 z07 z08');
      await expect(afterFrame(page).locator('.zp-foot')).toBeVisible();
      await expect(afterFrame(page).locator('.site-footer')).toBeHidden();
      if (isPhone(testInfo.project.name)) {
        await expect(page.locator('[data-zp-frame="before"]')).toBeHidden();
        return;
      }
      await expect.poll(() => flags(beforeFrame(page))).toBe('');
      await expect(beforeFrame(page).locator('.site-footer')).toBeVisible();
      await expect(beforeFrame(page).locator('.zp-foot')).toHaveCount(0);
      // Both frames are laptops: 1280 px inside, scaled down to the stage.
      for (const frame of [beforeFrame(page), afterFrame(page)]) {
        expect(await frame.locator('html').evaluate(() => window.innerWidth)).toBe(1280);
      }
    },
  );

  aesthetikTest('"nichts, wie heute" takes every change back', async ({ page }) => {
    await page.goto(PAGE);
    const frame = afterFrame(page);
    await expect(frame.locator('.zp-foot')).toBeVisible();
    await page.locator('[data-zp-set="none"]').click();
    await expect(page.locator('[data-zp-now]')).toHaveText('nichts, wie heute');
    await expect.poll(() => flags(frame)).toBe('');
    await expect(frame.locator('.zp-foot')).toHaveCount(0);
    await expect(frame.locator('.site-footer')).toBeVisible();
    await page.locator('[data-zp-set="all"]').click();
    await expect(frame.locator('.zp-foot')).toBeVisible();
  });

  aesthetikTest(
    'Z-01: section headings of a recipe grow to one size',
    async ({ page }, testInfo) => {
      await page.goto(PAGE);
      await page.locator('[data-zp-show="Z-01"]').click();
      await expect(page.locator('input[name="zp-page"][value="rezept"]')).toBeChecked();
      const heading = afterFrame(page).locator('.recipe-work__heading');
      const size = isPhone(testInfo.project.name) ? '44px' : '72px';
      await expect.poll(() => heading.evaluate((el) => getComputedStyle(el).fontSize)).toBe(size);
      await expect.poll(() => flags(afterFrame(page))).toBe('z01');
    },
  );

  aesthetikTest('Z-04: the two versions exclude each other, lines turn ink', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('[data-zp-show="Z-04"]').click();
    const card = afterFrame(page).locator('.menu-card').first();
    await expect.poll(() => card.evaluate((el) => getComputedStyle(el).borderTopColor)).toBe(INK);
    expect(await card.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe('0px');
    await chip(page, 'zp-lever', 'Z-04a').click();
    await expect(page.locator('input[name="zp-lever"][value="Z-04b"]')).not.toBeChecked();
    await expect.poll(() => flags(afterFrame(page))).toBe('z04a');
    // Z-04b is the site since the build-in (Valentin 2026-12-22: "Übernehmen:
    // … Z-04b"; radii.css is 0), so Z-04a has no rounding left to keep.
    expect(await card.evaluate((el) => getComputedStyle(el).borderTopLeftRadius)).toBe('0px');
  });

  aesthetikTest('Z-05 and Z-06: title block and neighbours at the foot', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('[data-zp-show="Z-05"]').click();
    const frame = afterFrame(page);
    const foot = frame.locator('.zp-foot');
    await expect(foot).toBeVisible();
    await expect(foot.locator('dd')).toHaveText(['BR-01', 'Weizenbrot', /^\d{2}\/\d{4}$/]);
    await expect(foot.locator('.zp-foot__sheets a')).toHaveCount(9);
    await expect(foot.locator('a[aria-current="page"]')).toHaveText(/Weizenbrot/);
    await expect(frame.locator('.zp-next')).toHaveCount(0);

    await chip(page, 'zp-lever', 'Z-06').click();
    const next = frame.locator('.zp-next');
    await expect(next.locator('.zp-next__link--prev .zp-next__code')).toHaveText('MH-00');
    await expect(next.locator('.zp-next__link--next .zp-next__name')).toHaveText(
      'Halbvollkornbrot',
    );
    const overflow = await frame
      .locator('html')
      .evaluate((root) => root.scrollWidth - root.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest('Z-07: blue text of the flour page turns ink', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('[data-zp-set="none"]').click();
    await chip(page, 'zp-page', 'mehl').click();
    const title = afterFrame(page).locator('.menu-card__title').first();
    // Z-07 is the site since the build-in (Valentin 2026-12-22: "Übernehmen:
    // … Z-07"): the flour page is ink already without the lever.
    await expect.poll(() => title.evaluate((el) => getComputedStyle(el).color)).toBe(INK);
    await chip(page, 'zp-lever', 'Z-07').click();
    await expect.poll(() => title.evaluate((el) => getComputedStyle(el).color)).toBe(INK);
  });

  aesthetikTest('Z-03: paragraphs wrap pretty, headings balanced', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('[data-zp-show="Z-03"]').click();
    const frame = afterFrame(page);
    const wrap = (selector: string) =>
      frame
        .locator(selector)
        .first()
        .evaluate((el) => getComputedStyle(el).textWrap);
    await expect.poll(() => wrap('.work-plan__step-text')).toContain('pretty');
    expect(await wrap('h2')).toContain('balance');
    // The same words as before: the lever changes line breaks only. Since K4
    // (2026-12-23, Valentin: "die ausgeglichenen Umbrüche passen") the site
    // wraps the step text pretty itself, so it stays pretty without the lever.
    await page.locator('[data-zp-set="none"]').click();
    await expect.poll(() => wrap('.work-plan__step-text')).toContain('pretty');
  });

  aesthetikTest(
    'Z-08: a large title moves left by the white of its first letter',
    async ({ page }) => {
      await page.goto(PAGE);
      await page.locator('[data-zp-show="Z-08"]').click();
      await expect(page.locator('input[name="zp-guide"]')).toBeChecked();
      const title = afterFrame(page).locator('.page-hero__name');
      await expect
        .poll(() => title.evaluate((el) => parseFloat(getComputedStyle(el).marginLeft)))
        .toBeLessThan(-1);
      const compare = page.locator('[data-zp-compare]');
      await expect(compare).toBeVisible();
      await compare.click();
      await expect(compare).toHaveAttribute('aria-pressed', 'true');
      // Z-08 is the site since the build-in (Valentin 2026-12-22: "Übernehmen:
      // … Z-08"), so today's title carries the bearing too.
      await expect
        .poll(() => title.evaluate((el) => parseFloat(getComputedStyle(el).marginLeft)))
        .toBeLessThan(-1);
    },
  );

  aesthetikTest(
    'phone view: two frames of 390 px on wide screens only',
    async ({ page }, testInfo) => {
      await page.goto(PAGE);
      if (isPhone(testInfo.project.name)) {
        await expect(chip(page, 'zp-mode', 'handy')).toBeHidden();
        return;
      }
      await page.locator('[data-zp-show="Z-02"]').click();
      await expect(page.locator('input[name="zp-mode"][value="handy"]')).toBeChecked();
      for (const frame of [beforeFrame(page), afterFrame(page)]) {
        await expect.poll(() => frame.locator('html').evaluate(() => window.innerWidth)).toBe(390);
      }
      const gap = (frame: FrameLocator) =>
        frame
          .locator('html')
          .evaluate((root) => getComputedStyle(root).getPropertyValue('--section-gap').trim());
      await expect.poll(() => gap(afterFrame(page))).toBe('64px');
      // Z-02 is the site since the build-in (Valentin 2026-12-22): today has 64px too.
      expect(await gap(beforeFrame(page))).toBe('64px');
    },
  );

  aesthetikTest('no accessibility violations on the test page itself', async ({ page }) => {
    await page.goto(PAGE);
    await expect(afterFrame(page).locator('#nacht-zwanzig-prozent')).toBeAttached();
    const results = await new AxeBuilder({ page })
      .withTags(AA_TAGS)
      .exclude('[data-zp-frame]')
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
