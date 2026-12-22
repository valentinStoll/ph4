import AxeBuilder from '@axe-core/playwright';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';
import { AESTHETIK_DIST } from '../scripts/aesthetik-integration.mjs';

// Night round, N10 "Gesamtbild" (src/aesthetik/nacht/gesamtbild/): the nine
// night pages as one picture. The page exists only in the aesthetics build
// (dist-aesthetik/); the site itself is untouched.
const PAGE = `${basePath()}aesthetik/nacht/gesamtbild/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

const versionFrame = (page: Page) => page.frameLocator('[data-gb-iframe="version"]');
const todayFrame = (page: Page) => page.frameLocator('[data-gb-iframe="today"]');
/** The chip of a choice: the input itself is visually hidden. */
const chip = (page: Page, name: string, value: string) =>
  page.locator(`label:has(input[name="${name}"][value="${value}"])`);
const leverFlags = (page: Page) =>
  versionFrame(page)
    .locator('html')
    .evaluate((root) => root.getAttribute('data-zp') ?? '');
/** The texture rules in the version frame: a <style> has no text a reader sees. */
const textureCss = (page: Page) =>
  versionFrame(page)
    .locator('#nacht-gesamtbild-textures')
    .evaluate((style) => style.textContent ?? '');
const isPhone = (projectName: string) => projectName.startsWith('mobile');

test.describe('normal build does not know the page', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('Gesamtbild', () => {
  aesthetikTest('has its four parts and does not widen the screen', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('heading', { level: 1, name: 'Gesamtbild' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    for (const anchor of ['fassung', 'widersprueche', 'plan', 'fragen']) {
      await expect(page.locator(`#${anchor}`)).toBeAttached();
    }
    await expect(page.locator('.gb-band:not(.gb-band--out)')).toHaveCount(3);
    await expect(page.locator('.gb-conflict')).toHaveCount(12);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest(
    'the next version lies on the real page, today stays untouched',
    async ({ page }, testInfo) => {
      await page.goto(PAGE);
      await page.locator('[data-gb-frames]').scrollIntoViewIfNeeded();
      await expect.poll(() => leverFlags(page)).toContain('z05');
      const flags = await leverFlags(page);
      // Z-04 in its version a: the round cards of round 7 stay.
      expect(flags).toContain('z04a');
      expect(flags).not.toContain('z04b');
      const framed = versionFrame(page);
      await expect(framed.locator('.zp-foot')).toBeAttached();
      // The pH scale stands on the title block; the wall is the new tile.
      await expect(framed.locator('.zp-foot > .n9-ph .n9-ph__tick')).toHaveCount(15);
      await expect.poll(() => textureCss(page)).toContain('wall-aggregate');
      await expect(framed.locator('html')).toHaveAttribute('data-gb-n9', /03/);

      if (isPhone(testInfo.project.name)) return;
      const today = todayFrame(page);
      await expect(today.locator('.site-footer')).toBeVisible();
      await expect(today.locator('html')).not.toHaveAttribute('data-zp');
      await expect(today.locator('.zp-foot, .n9-ph')).toHaveCount(0);
      const todayCss = await today
        .locator('#nacht-gesamtbild-textures')
        .evaluate((style) => style.textContent ?? '');
      expect(todayCss).not.toContain('wall-aggregate');
    },
  );

  aesthetikTest('"vor dem livegang" is band a only, "heute" is nothing', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('[data-gb-frames]').scrollIntoViewIfNeeded();
    await expect.poll(() => leverFlags(page)).toContain('z05');
    await chip(page, 'gb-version', 'a').click();
    await expect.poll(() => leverFlags(page)).toBe('z01 z02 z03');
    const framed = versionFrame(page);
    await expect(framed.locator('.zp-foot')).toHaveCount(0);
    await expect(framed.locator('.site-footer > .n9-ph')).toBeAttached();
    expect(await textureCss(page)).not.toContain('wall-aggregate');
    await expect(page.locator('.gb-parts__list li:visible')).toHaveCount(5);

    await chip(page, 'gb-version', 'heute').click();
    await expect.poll(() => leverFlags(page)).toBe('');
    await expect(framed.locator('.n9-ph')).toHaveCount(0);
    await expect(page.locator('.gb-parts__list li:visible')).toHaveCount(0);
  });

  aesthetikTest('the starter page gets the days on the plate and the steel', async ({ page }) => {
    await page.goto(PAGE);
    await page.locator('[data-gb-frames]').scrollIntoViewIfNeeded();
    await chip(page, 'gb-page', 'starter').click();
    const framed = versionFrame(page);
    await expect(
      framed.locator('.type-plate__field').filter({ hasText: 'angesetzt' }),
    ).toContainText(/tag \d/);
    await expect.poll(() => textureCss(page)).toContain('ink-steel');
    await expect(page.locator('.gb-still:visible')).toHaveCount(2);
  });

  aesthetikTest('every proposal id leads to a place that exists', async ({ page }, testInfo) => {
    aesthetikTest.skip(testInfo.project.name !== 'desktop', 'file check, once is enough');
    await page.goto(PAGE);
    const hrefs = await page
      .locator('a.gb-id')
      .evaluateAll((links) => [...new Set(links.map((link) => link.getAttribute('href') ?? ''))]);
    expect(hrefs.length).toBeGreaterThan(50);
    const missing: string[] = [];
    for (const href of hrefs) {
      const [path, anchor] = href.slice(basePath().length).split('#');
      const file = join(PROJECT_ROOT, AESTHETIK_DIST, path, 'index.html');
      const html = existsSync(file) ? readFileSync(file, 'utf8') : '';
      if (!html.includes(`id="${anchor}"`)) missing.push(href);
    }
    expect(missing).toEqual([]);
  });

  aesthetikTest('the question sheet ticks, counts and writes plain text', async ({ page }) => {
    await page.goto(PAGE);
    const output = page.locator('[data-gb-output]');
    const total = await page.locator('[data-gb-question]').count();
    expect(total).toBeGreaterThan(80);
    await expect(page.locator('[data-gb-count]')).toHaveText(`0 von ${total} beantwortet`);

    await chip(page, 'n3-4', 'b, Karten eckig').click();
    await expect(page.locator('[data-gb-count]')).toHaveText(`1 von ${total} beantwortet`);
    await page.locator('[data-gb-do="picks"]').click();
    // The button keeps what is already answered.
    await expect(output).toHaveValue(
      /n3-4 \| Z-04 \| Linien aus Tinte\? \| b, Karten eckig \(Empfehlung war: a, Karten bleiben rund\)/,
    );
    await expect(output).toHaveValue(/n3-1 \| Z-01 \| Plakatgröße\? \| ja\n/);
    await expect(output).toHaveValue(/Offen gelassen: .*n8-3/);

    await page.locator('[data-gb-question="n9-1"] [data-gb-field]').fill('2025-03-01');
    await expect(output).toHaveValue(/n9-1 \| N9-01 \| .* \| ja, 01\.03\.2025/);

    // The ticks survive a reload; nothing leaves the browser.
    await page.reload();
    await expect(chip(page, 'n3-4', 'b, Karten eckig').locator('input')).toBeChecked();
    await page.locator('[data-gb-do="clear"]').click();
    await expect(page.locator('[data-gb-count]')).toHaveText(`0 von ${total} beantwortet`);
  });

  aesthetikTest('"antworten kopieren" hands the text to the clipboard', async ({ page }) => {
    // The test origin is plain http, where a browser offers no clipboard: a stand-in takes the text.
    await page.addInitScript(() => {
      const taken: string[] = [];
      Object.defineProperty(window, 'takenByClipboard', { value: taken });
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: (text: string) => Promise.resolve(void taken.push(text)) },
      });
    });
    await page.goto(PAGE);
    await chip(page, 'n3-1', 'ja').click();
    await page.locator('[data-gb-do="copy"]').click();
    await expect(page.locator('[data-gb-status]')).toContainText('Kopiert: 1 Antworten');
    const taken = await page.evaluate(
      () => (window as unknown as { takenByClipboard: string[] }).takenByClipboard,
    );
    expect(taken).toHaveLength(1);
    expect(taken[0]).toContain('n3-1 | Z-01 | Plakatgröße? | ja');
  });

  aesthetikTest('without a clipboard the text is selected to copy by hand', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: undefined });
    });
    await page.goto(PAGE);
    await chip(page, 'n3-1', 'ja').click();
    await page.locator('[data-gb-do="copy"]').click();
    await expect(page.locator('[data-gb-status]')).toContainText('Der Text ist markiert');
    await expect(page.locator('[data-gb-output]')).toBeFocused();
  });

  aesthetikTest('chips and buttons are at least 44px tall', async ({ page }) => {
    await page.goto(PAGE);
    const heights = await page
      .locator('.gb-chip > span, .gb-button')
      .evaluateAll((targets) =>
        targets
          .filter((target) => (target as HTMLElement).offsetParent !== null)
          .map((target) => target.getBoundingClientRect().height),
      );
    expect(heights.length).toBeGreaterThan(100);
    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);
  });

  aesthetikTest('no accessibility violations on the page itself', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.locator('[data-gb-count]')).toContainText('beantwortet');
    const results = await new AxeBuilder({ page })
      .withTags(AA_TAGS)
      .exclude('[data-gb-frame]')
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
