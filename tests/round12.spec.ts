import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round 12.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );
}

const isMobile = (name: string) => name.startsWith('mobile');

/**
 * Every shown photo from src/assets/photos: its frame (untransformed size)
 * has the file's ratio and no object-fit: cover, so nothing is cut.
 */
async function photoFrames(page: Page) {
  return page.evaluate(async () => {
    const images = [...document.querySelectorAll<HTMLImageElement>('img')].filter(
      (img) => img.currentSrc.includes('/_astro/') && img.getClientRects().length > 0,
    );
    await Promise.all(images.map((img) => img.decode().catch(() => undefined)));
    return images.map((img) => ({
      file: decodeURIComponent(img.currentSrc.split('/').pop()!).split('.')[0],
      fileRatio: img.naturalWidth / img.naturalHeight,
      frameRatio: img.offsetWidth / img.offsetHeight,
      fit: getComputedStyle(img).objectFit,
    }));
  });
}

function expectWhole(frames: Awaited<ReturnType<typeof photoFrames>>, where: string) {
  expect(frames.length, `${where}: photos found`).toBeGreaterThan(0);
  for (const frame of frames) {
    expect(frame.fit, `${where} ${frame.file}`).not.toBe('cover');
    expect(
      Math.abs(frame.frameRatio - frame.fileRatio) / frame.fileRatio,
      `${where} ${frame.file}: frame ${frame.frameRatio.toFixed(3)} vs file ${frame.fileRatio.toFixed(3)}`,
    ).toBeLessThan(0.01);
  }
}

test.describe('70. photos are never cut', () => {
  for (const path of [
    'rezepte/br-01-weizenbrot/?variante=herzhaft',
    'rezepte/br-02-vollkornbrot/',
    'rezepte/br-05-sauerteig-toast/',
    'starter/',
  ]) {
    test(`/${path}: every photo in its file's ratio`, async ({ page }) => {
      await open(page, path);
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 400) {
          scrollTo(0, y);
          await new Promise((done) => setTimeout(done, 20));
        }
      });
      expectWhole(await photoFrames(page), path);
    });
  }

  test('home: recipe row previews, overview previews and the about photo', async ({
    page,
  }, testInfo) => {
    await open(page, '');
    const rows = page.locator('.recipe-row').filter({ has: page.locator('img.recipe-row__img') });
    for (const row of await rows.all()) {
      await row.scrollIntoViewIfNeeded();
      if (isMobile(testInfo.project.name))
        await row.evaluate((r) => r.setAttribute('data-active', ''));
      else await row.hover();
      await page.waitForTimeout(450);
      const img = row.locator('img.recipe-row__img');
      const frame = await img.evaluate(async (el: HTMLImageElement) => {
        await el.decode().catch(() => undefined);
        return {
          file: el.currentSrc,
          fileRatio: el.naturalWidth / el.naturalHeight,
          frameRatio: el.offsetWidth / el.offsetHeight,
          fit: getComputedStyle(el).objectFit,
        };
      });
      expectWhole([frame], 'recipe row');
      if (isMobile(testInfo.project.name))
        await row.evaluate((r) => r.removeAttribute('data-active'));
    }
    if (!isMobile(testInfo.project.name)) {
      await page.locator('#mehl-uebersicht summary').click();
      for (const bread of await page
        .locator('.overview-bread')
        .filter({ has: page.locator('[data-overview-photo] img') })
        .all()) {
        await bread.scrollIntoViewIfNeeded();
        await bread.locator('a').first().hover();
        await expect(bread.locator('[data-overview-photo] img')).toBeVisible();
      }
    }
    await page.locator('.home-about').scrollIntoViewIfNeeded();
    expectWhole(await photoFrames(page), 'home');
  });
});
