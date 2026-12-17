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

test.describe('2. starter page', () => {
  test('final texts, no intro beside the jar, stage 2 and Fütterung rows', async ({ page }) => {
    await open(page, 'starter/');
    await expect(page.locator('.page-hero__subtitle')).toHaveText(
      'Ein Starter ist Mehl und Wasser, in dem wilde Hefen und Milchsäurebakterien leben. Die Hefen lassen das Brot aufgehen, die Bakterien machen es sauer.',
    );
    await expect(page.locator('.starter-page__intro')).toHaveCount(0);
    const stage = page.locator('.starter-page__jar .starter-jar__stage').nth(1);
    await expect(stage.locator('.starter-jar__time')).toHaveText('3–4 h');
    await expect(stage.locator('.starter-jar__label')).toHaveText('verdoppelt, jetzt backen');
    await expect(stage.locator('.starter-jar__stage-note')).toHaveText('im winter eher 4–6 h');
    const rows = page.locator('.starter-aside .starter-feed__row');
    await expect(rows).toHaveText([
      /Verhältnis\s*1:1:1/,
      /Mehl\s*Weizenvollkorn/,
      /Rhythmus\s*am Tag vor dem Backen, sonst alle 5–7 Tage/,
      /Lagerung\s*Kühlschrank/,
    ]);
    await expect(page.locator('.starter-work__subheading')).toHaveText([
      'Was 1:1:1 heißt',
      'Temperatur und Zeit',
      'Welches Mehl',
      'Weizen auf Roggen umstellen',
    ]);
    await expect(page.locator('[data-starter-note-target]')).toHaveText('Roggenanteil');
    const guide = page.locator('.starter-work__guide .starter-feed__row');
    await expect(guide).toHaveCount(3);
    await expect(guide.nth(1)).toContainText('TODO(valentin)');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      page.viewportSize()!.width,
    );
  });

  test('stage rows are vertically centred next to the jar (desktop)', async ({ page }) => {
    await page.setViewportSize({ width: 1512, height: 860 });
    await open(page, 'starter/');
    const art = (await page.locator('.starter-page__jar .starter-jar__figure').boundingBox())!;
    const text = (await page.locator('.starter-page__jar .starter-jar__text').boundingBox())!;
    expect(Math.abs(art.y + art.height / 2 - (text.y + text.height / 2))).toBeLessThanOrEqual(4);
  });
});
