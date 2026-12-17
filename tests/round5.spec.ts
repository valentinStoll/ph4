import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { HOME_INTRO } from '../src/content/site';

// Round 5 (Valentin's fixed list): one block per describe.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

test.describe('1. home intro', () => {
  test('Valentin’s texts verbatim, CTA lead right above the CTA, wordmark note visible', async ({
    page,
  }) => {
    await open(page, '');
    await expect(page.locator('.home-intro__lead')).toHaveText(HOME_INTRO.lead);
    await expect(page.locator('.home-intro__body')).toHaveText(HOME_INTRO.body);
    await expect(page.locator('.home-intro__cta-lead')).toHaveText(HOME_INTRO.ctaLead);
    const note = page.locator('.home-wordmark-note:visible');
    await expect(note).toHaveCount(1);
    await expect(note).toHaveText(HOME_INTRO.wordmarkNote);
    const ctaLead = (await page.locator('.home-intro__cta-lead').boundingBox())!;
    const cta = (await page.locator('.home-intro__cta').boundingBox())!;
    const gap = cta.y - (ctaLead.y + ctaLead.height);
    expect(gap).toBeGreaterThanOrEqual(0);
    expect(gap).toBeLessThanOrEqual(16);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      page.viewportSize()!.width,
    );
  });

  test('1512×860: wordmark, loaf and CTA above the fold, text not under the wordmark', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1512, height: 860 });
    await open(page, '');
    const wordmark = (await page.locator('.home-wordmark').boundingBox())!;
    const lead = (await page.locator('.home-intro__lead').boundingBox())!;
    const cta = (await page.locator('.home-intro__cta').boundingBox())!;
    const loaf = (await page.locator('.home-intro__loaf').boundingBox())!;
    expect(lead.y).toBeGreaterThanOrEqual(wordmark.y + wordmark.height);
    expect(cta.y + cta.height).toBeLessThanOrEqual(860);
    expect(loaf.y + loaf.height).toBeLessThanOrEqual(860);
  });
});
