import AxeBuilder from '@axe-core/playwright';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { FrameLocator, Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Night round, N1 "Texturen" (src/aesthetik/nacht/texturen/): free textures
// laid over the real pages in frames. The page exists only in the aesthetics
// build (dist-aesthetik/); the site itself is untouched.
const PAGE = `${basePath()}aesthetik/nacht/texturen/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
/** Stable ids Valentin refers to. */
const SINGLES = ['T-01', 'T-02', 'T-03', 'T-04', 'T-05', 'T-06', 'T-07', 'T-08', 'T-09', 'T-10'];
const COMBOS = ['K-1', 'K-2', 'K-3', 'K-4'];
const TILES = [
  'wall-aggregate',
  'wall-panels',
  'wall-boards',
  'wall-plaster',
  'sheet-creased',
  'sheet-kraft',
  'sheet-flour',
  'sheet-linen',
  'ink-steel',
  'ink-flour-dust',
];
/** Upper size of one tile file, as the task set it. */
const MAX_TILE_BYTES = 150 * 1024;

const afterFrame = (page: Page) => page.frameLocator('[data-tex-iframe="after"]');
/** The chip of a choice: the radio itself is visually hidden. */
const chip = (page: Page, name: string, value: string) =>
  page.locator(`label:has(input[name="${name}"][value="${value}"])`);
const wallImage = (frame: FrameLocator) =>
  frame.locator('html').evaluate((root) => getComputedStyle(root).backgroundImage);

test.describe('normal build does not know the texture test page', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('texture test page', () => {
  aesthetikTest('every tile is a small AVIF and WebP file', async ({}, testInfo) => {
    aesthetikTest.skip(testInfo.project.name !== 'desktop', 'file check, once is enough');
    const assets = join(PROJECT_ROOT, 'src', 'aesthetik', 'nacht', 'texturen', 'assets');
    for (const tile of TILES) {
      for (const extension of ['avif', 'webp']) {
        const size = statSync(join(assets, `${tile}.${extension}`)).size;
        expect(size, `${tile}.${extension}`).toBeLessThanOrEqual(MAX_TILE_BYTES);
      }
    }
  });

  aesthetikTest(
    'lists ten textures and four combinations with source and licence',
    async ({ page }) => {
      await page.goto(PAGE);
      await expect(page.getByRole('heading', { level: 1, name: 'Texturen' })).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      for (const id of [...SINGLES, ...COMBOS]) {
        const card = page.locator(`#${id.toLowerCase()}`);
        await expect(card.locator('[data-tex-show]')).toHaveAttribute('data-tex-show', id);
        const sources = card.locator('.tex-card__sources li');
        expect(await sources.count()).toBeGreaterThanOrEqual(1);
        for (const source of await sources.all()) {
          await expect(source).toContainText(/cc0/i);
          await expect(source.locator('a')).toHaveAttribute(
            'href',
            /^https:\/\/(ambientcg\.com|polyhaven\.com)\/a\//,
          );
        }
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    },
  );

  aesthetikTest('chips and buttons are at least 44px tall', async ({ page }) => {
    await page.goto(PAGE);
    const heights = await page
      .locator('.tex-chip span, [data-tex-compare], [data-tex-show]')
      .evaluateAll((targets) =>
        targets
          .filter((target) => (target as HTMLElement).offsetParent !== null)
          .map((target) => target.getBoundingClientRect().height),
      );
    expect(heights.length).toBeGreaterThan(20);
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
  });

  aesthetikTest('the frame starts as the site of today', async ({ page }) => {
    await page.goto(PAGE);
    const frame = afterFrame(page);
    await expect(frame.locator('#nacht-texturen')).toBeAttached();
    expect(await wallImage(frame)).toContain('concrete-a');
    await expect(page.locator('[data-tex-compare]')).toBeDisabled();
  });

  aesthetikTest(
    'a wall texture replaces the concrete, the button shows today again',
    async ({ page }) => {
      await page.goto(PAGE);
      const frame = afterFrame(page);
      await expect(frame.locator('#nacht-texturen')).toBeAttached();
      await chip(page, 'tex-variant', 'T-01').click();
      await expect(page.locator('[data-tex-now]')).toHaveText('T-01: Beton mit Korn');
      await expect.poll(() => wallImage(frame)).toContain('wall-aggregate');
      // The second, drifting concrete layer is off.
      expect(
        await frame.locator('body').evaluate((body) => getComputedStyle(body, '::before').display),
      ).toBe('none');

      const compare = page.locator('[data-tex-compare]');
      await compare.click();
      await expect(compare).toHaveAttribute('aria-pressed', 'true');
      await expect.poll(() => wallImage(frame)).toContain('concrete-a');
      await compare.click();
      await expect.poll(() => wallImage(frame)).toContain('wall-aggregate');
    },
  );

  aesthetikTest('a card button shows its variant on the page that suits it', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('[data-tex-show="T-09"]').click();
    await expect(page.locator('input[name="tex-variant"][value="T-09"]')).toBeChecked();
    await expect(page.locator('input[name="tex-page"][value="starter"]')).toBeChecked();
    const plate = afterFrame(page).locator('.type-plate__face');
    await expect
      .poll(() => plate.evaluate((face) => getComputedStyle(face).backgroundImage))
      .toContain('ink-steel');
    expect(await plate.evaluate((face) => getComputedStyle(face).backgroundBlendMode)).toBe(
      'screen',
    );
    // Only the black surfaces change: the wall is still today's concrete.
    expect(await wallImage(afterFrame(page))).toContain('concrete-a');
  });

  aesthetikTest('the drawing fields keep a paper colour under their texture', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('[data-tex-show="K-4"]').click();
    const field = afterFrame(page).locator('.step-graphic__frame').first();
    await expect
      .poll(() => field.evaluate((frame) => getComputedStyle(frame).backgroundImage))
      .toContain('sheet-kraft');
    const colour = await field.evaluate((frame) => getComputedStyle(frame).backgroundColor);
    expect(colour).not.toBe('rgba(0, 0, 0, 0)');
  });

  aesthetikTest(
    'phone comparison: two frames side by side on wide screens only',
    async ({ page }, testInfo) => {
      await page.goto(PAGE);
      const before = page.locator('[data-tex-frame="before"]');
      await expect(before).toBeHidden();
      if (testInfo.project.name.startsWith('mobile')) {
        await expect(chip(page, 'tex-width', 'handy')).toBeHidden();
        return;
      }
      await chip(page, 'tex-width', 'handy').click();
      await chip(page, 'tex-variant', 'T-02').click();
      await expect(before).toBeVisible();
      const beforeFrame = page.frameLocator('[data-tex-iframe="before"]');
      await expect(beforeFrame.locator('#nacht-texturen')).toBeAttached();
      expect(await wallImage(beforeFrame)).toContain('concrete-a');
      await expect.poll(() => wallImage(afterFrame(page))).toContain('wall-panels');
      // Each frame is a phone: 390 px inside its border.
      for (const frame of [beforeFrame, afterFrame(page)]) {
        expect(await frame.locator('html').evaluate(() => window.innerWidth)).toBe(390);
      }
    },
  );

  aesthetikTest('no accessibility violations on the test page itself', async ({ page }) => {
    await page.goto(PAGE);
    await expect(afterFrame(page).locator('#nacht-texturen')).toBeAttached();
    const results = await new AxeBuilder({ page })
      .withTags(AA_TAGS)
      .exclude('[data-tex-frame]')
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
