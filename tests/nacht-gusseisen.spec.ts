import AxeBuilder from '@axe-core/playwright';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Cast-iron plan (src/aesthetik/nacht/gusseisen/): the proposals G-1 to G-8
// laid over the real pages in frames. The page exists only in the aesthetics
// build (dist-aesthetik/); the site itself is untouched.
const PAGE = `${basePath()}aesthetik/nacht/gusseisen/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
/** Stable ids Valentin refers to. */
const PROPOSALS = ['G-1', 'G-2', 'G-3', 'G-4', 'G-5', 'G-6', 'G-7', 'G-8'];

const afterFrame = (page: Page) => page.frameLocator('[data-iron-iframe="after"]');
/** The chip of a choice: the input itself is visually hidden. */
const chip = (page: Page, name: string, value: string) =>
  page.locator(`label:has(input[name="${name}"][value="${value}"])`);
const backgroundImage = (page: Page, selector: string) =>
  afterFrame(page)
    .locator(selector)
    .first()
    .evaluate((element) => getComputedStyle(element).backgroundImage);

test.describe('normal build does not know the cast-iron test page', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('cast-iron test page', () => {
  aesthetikTest('lists eight ranked proposals and the inventory', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('heading', { level: 1, name: 'Gusseisen' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    for (const id of PROPOSALS) {
      const card = page.locator(`#${id.toLowerCase()}`);
      await expect(card.locator('[data-iron-show]')).toHaveAttribute('data-iron-show', id);
      await expect(card.locator('.iron-card__verdict')).toHaveText(
        /^(empfohlen|möglich|eher nicht|nein)$/,
      );
    }
    expect(await page.locator('.iron__table tbody tr').count()).toBeGreaterThanOrEqual(15);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest('chips and buttons are at least 44px tall', async ({ page }) => {
    await page.goto(PAGE);
    const heights = await page
      .locator('.iron-chip span, .iron-button')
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
    const style = afterFrame(page).locator('#nacht-gusseisen');
    await expect(style).toBeAttached();
    expect(await style.textContent()).toBe('');
    await expect(page.locator('[data-iron-compare]')).toBeDisabled();
  });

  aesthetikTest(
    'a card lays its proposal on its page, the button shows today again',
    async ({ page }) => {
      await page.goto(PAGE);
      await page.locator('[data-iron-show="G-1"]').click();
      await expect(afterFrame(page).locator('.type-plate__face')).toBeAttached();
      await expect.poll(() => backgroundImage(page, '.type-plate__face')).toContain('ink-iron');
      // The flour dust of today stays on the iron.
      expect(await backgroundImage(page, '.type-plate__face')).toContain('ink-flour-dust');
      await expect(chip(page, 'iron-proposal', 'G-1').locator('input')).toBeChecked();
      await expect(chip(page, 'iron-proposal', 'G-2').locator('input')).not.toBeChecked();

      await page.locator('label:has(input[name="iron-dust"])').click();
      await expect
        .poll(() => backgroundImage(page, '.type-plate__face'))
        .not.toContain('ink-flour-dust');

      // "Today" is the site: since Valentin's yes to G-1 (2026-12-23) the
      // plate is iron with its dust there too.
      await page.locator('[data-iron-compare]').click();
      await expect
        .poll(() => backgroundImage(page, '.type-plate__face'))
        .toContain('ink-flour-dust');
    },
  );

  aesthetikTest('iron in the letters keeps a plain fallback', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('[data-iron-show="G-6"]').click();
    const title = afterFrame(page).locator('.page-hero__name .reveal__sharp');
    await expect(title).toBeAttached();
    await expect
      .poll(() => backgroundImage(page, '.page-hero__name .reveal__sharp'))
      .toContain('ink-iron');
    const sheet = await afterFrame(page).locator('#nacht-gusseisen').textContent();
    // Only on screens, only with background-clip: text, never in forced colours.
    expect(sheet).toContain('@media screen and (forced-colors: none)');
    expect(sheet).toContain('@supports ((background-clip: text)');
  });

  aesthetikTest('the recommendation switches G-1 to G-4 on', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('[data-iron-set="recommended"]').click();
    for (const id of PROPOSALS) {
      const input = chip(page, 'iron-proposal', id).locator('input');
      if (['G-1', 'G-2', 'G-3', 'G-4'].includes(id)) await expect(input).toBeChecked();
      else await expect(input).not.toBeChecked();
    }
    // Start page: the wordmark has the iron under its wear.
    await expect
      .poll(() => backgroundImage(page, '.home-wordmark .reveal__sharp'))
      .toContain('ink-iron');
  });

  aesthetikTest('phone width shows today beside the proposal', async ({ page }, testInfo) => {
    aesthetikTest.skip(testInfo.project.name !== 'desktop', 'two frames need a wide window');
    await page.goto(PAGE);
    await chip(page, 'iron-width', 'handy').click();
    await page.locator('[data-iron-show="G-3"]').click();
    const before = page.frameLocator('[data-iron-iframe="before"]');
    await expect(before.locator('.flour-page__index a').first()).toBeAttached();
    await expect.poll(() => backgroundImage(page, '.flour-page__index a')).toContain('ink-iron');
    // The frame "heute" is the site, where G-3 is built in (Valentin, 2026-12-23).
    expect(
      await before
        .locator('.flour-page__index a')
        .first()
        .evaluate((element) => getComputedStyle(element).backgroundImage),
    ).toContain('ink-iron');
    const width = await page
      .locator('[data-iron-iframe="after"]')
      .evaluate((frame) => frame.getBoundingClientRect().width);
    expect(width).toBe(390);
  });

  aesthetikTest('no accessibility violations', async ({ page }) => {
    await page.goto(PAGE);
    const results = await new AxeBuilder({ page })
      .withTags(AA_TAGS)
      .exclude('[data-iron-frame]')
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
