import { readFileSync } from 'node:fs';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Valentin's decisions of 2026-12-23 on the night reports (OG, PF, browser
// report B1): share title of the home page, starter preview without a date,
// the mill video loads only in view, the home title stands still on phones,
// viewport-fit=cover with safe-area insets.

const isMobile = (projectName: string) => projectName.startsWith('mobile');

test.describe('share preview', () => {
  test('home: og/twitter title "pH4 Sauerteig-Rezepte", the tab keeps "pH4"', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'head tags, runs once');
    await page.goto(basePath());
    await expect(page).toHaveTitle('pH4');
    for (const selector of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) {
      await expect(page.locator(selector)).toHaveAttribute('content', 'pH4 Sauerteig-Rezepte');
    }
    await page.goto(`${basePath()}starter/`);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      'content',
      'Starter · pH4',
    );
  });

  test('the starter preview card has no date on its type plate', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'render source of the image, runs once');
    expect(readFileSync('dist/og/starter/index.html', 'utf8')).not.toMatch(/\d{2}\.\d{2}\.\d{4}/);
    await page.goto(`${basePath()}og/starter/`);
    const plate = page.locator('[data-type-plate]');
    // Valentin, 2026-12-23: the field "gefüttert" is left out altogether.
    await expect(plate).not.toContainText('gefüttert');
    await expect(plate.locator('[data-type-plate-date]')).toHaveCount(0);
    await expect(plate.locator('dt')).toHaveText(['mehl', 'fütterung', 'rhythmus', 'lagerung']);
    expect((await plate.boundingBox())!.height).toBe(224);
  });
});

test('viewport-fit=cover on every page head', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'head tag, runs once');
  for (const route of ['', 'starter/', 'mehl/', 'rezepte/br-01-weizenbrot/']) {
    await page.goto(`${basePath()}${route}`);
    await expect(page.locator('meta[name="viewport"]')).toHaveAttribute(
      'content',
      'width=device-width, initial-scale=1, viewport-fit=cover',
    );
  }
});

test('the mill video downloads nothing before it is in view', async ({ page }, testInfo) => {
  test.skip(isMobile(testInfo.project.name), 'the first screen of the wide pages');
  const videos: string[] = [];
  page.on('request', (request) => {
    if (request.url().endsWith('.mp4')) videos.push(request.url());
  });
  await page.goto(`${basePath()}mehl/`, { waitUntil: 'load' });
  await page.waitForTimeout(800);
  const video = page.locator('[data-origin-video] video');
  expect(videos, 'no video request on the first screen').toEqual([]);
  await expect(video.locator('source')).toHaveCount(0);
  await video.scrollIntoViewIfNeeded();
  await expect(video.locator('source')).toHaveCount(1);
  await expect(video).toHaveAttribute('preload', 'none');
});

test('phones: the home title stands at once, without the sweep', async ({ page }, testInfo) => {
  test.skip(!isMobile(testInfo.project.name), 'phones only (desktop keeps the sweep)');
  await page.goto(basePath(), { waitUntil: 'commit' });
  const title = page.locator('.home-wordmark');
  await expect(title).toHaveAttribute('data-reveal-done', '');
  expect(
    await title.evaluate((element) => ({
      animations: element.querySelector('.reveal__box')!.getAnimations({ subtree: true }).length,
      opacity: getComputedStyle(element.querySelector('.reveal__sharp')!).opacity,
    })),
  ).toEqual({ animations: 0, opacity: '1' });
});

test.describe('safe-area insets (iPhone, emulated through CDP)', () => {
  test.skip(({ isMobile: mobile }) => !mobile, 'touch phones only');

  test('lying down: the page margin keeps clear of the notch', async ({ page, context }) => {
    await page.setViewportSize({ width: 852, height: 393 });
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride', {
      insets: { top: 0, left: 59, right: 59, bottom: 21 },
    });
    await page.goto(basePath());
    const padding = await page
      .locator('.page')
      .first()
      .evaluate((element) => [
        getComputedStyle(element).paddingLeft,
        getComputedStyle(element).paddingRight,
      ]);
    expect(padding).toEqual(['59px', '59px']);
  });

  test('standing: the parts bar ends above the home bar, the margin stays 18px', async ({
    page,
    context,
  }) => {
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setSafeAreaInsetsOverride', {
      insets: { top: 0, left: 0, right: 0, bottom: 34 },
    });
    await page.goto(`${basePath()}rezepte/br-01-weizenbrot/`);
    const bar = page.locator('.parts-bar');
    expect(await bar.evaluate((element) => getComputedStyle(element).paddingBottom)).toBe('34px');
    expect(
      await page
        .locator('.page')
        .first()
        .evaluate((element) => getComputedStyle(element).paddingLeft),
    ).toBe('18px');
  });
});

test('texts of 2026-12-23: FAQ "ein- bis zweimal", focaccia "daraufgeben"', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'text check, runs once');
  await page.goto(basePath());
  expect(await page.content()).toContain('ein- bis zweimal die Woche');
  await page.goto(`${basePath()}rezepte/br-06-focaccia/`);
  const html = await page.content();
  expect(html).toContain('grobes Meersalz daraufgeben');
  expect(html).not.toContain('darauf geben');
});
