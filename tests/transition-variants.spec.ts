import { mkdirSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Alternative page transitions (task 5.3b): /test/transitions/ sets
// localStorage `ph4-transition`; the default stays the blue wipe.
const HOME = basePath();
const PICKER = `${basePath()}test/transitions/`;
const BR01 = `${basePath()}rezepte/br-01-weizenbrot/`;
const VARIANTS = ['blatt', 'schriftfeld', 'schalung'] as const;
const FRAMES_DIR = '.shots/transitions';

const isReduced = (projectName: string) => projectName.endsWith('-reduced');

/** Logs whether `.page-variant` / `.page-wipe` were ever visible, per frame. */
async function observe(page: Page) {
  await page.evaluate(() => {
    const seen = { variant: 0, wipe: 0 };
    (window as unknown as { __seen: typeof seen }).__seen = seen;
    (window as unknown as { __marker: number }).__marker = 1;
    const tick = () => {
      if (document.querySelector('.page-variant')) seen.variant++;
      const wipe = document.querySelector('.page-wipe');
      if (wipe && getComputedStyle(wipe).visibility === 'visible') seen.wipe++;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

const seen = (page: Page) =>
  page.evaluate(() => (window as unknown as { __seen: { variant: number; wipe: number } }).__seen);

async function openPicker(page: Page) {
  await page.goto(PICKER);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('[data-transition-active]')).toBeVisible();
}

test('default is the blue wipe when no key is set', async ({ page }, testInfo) => {
  test.skip(isReduced(testInfo.project.name), 'covered by the reduced-motion test');
  await openPicker(page);
  await expect(page.locator('[data-transition-active]')).toHaveText('Standard: blaue Blende');
  expect(await page.evaluate(() => localStorage.getItem('ph4-transition'))).toBeNull();
  await observe(page);
  await page.locator('button[data-transition-choice="wipe"]').click();
  await expect(page).toHaveURL(BR01);
  await expect(page.locator('h1#recipe-title')).toBeVisible();
  const result = await seen(page);
  expect(result.wipe).toBeGreaterThan(5);
  expect(result.variant).toBe(0);
});

for (const variant of VARIANTS) {
  test(`${variant}: runs, completes, next page visible, announcer ok`, async ({
    page,
  }, testInfo) => {
    const reduced = isReduced(testInfo.project.name);
    const errors: string[] = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', (error) => errors.push(error.message));
    await openPicker(page);
    await observe(page);
    await page.locator(`button[data-transition-choice="${variant}"]`).click();
    await expect(page).toHaveURL(BR01);
    await expect(page.locator('h1#recipe-title')).toBeVisible();
    await expect.poll(() => page.locator('.page-variant').count()).toBe(0);
    expect(await page.evaluate(() => (window as unknown as { __marker?: number }).__marker)).toBe(
      1,
    );
    expect(await page.evaluate(() => localStorage.getItem('ph4-transition'))).toBe(variant);
    const result = await seen(page);
    expect(result.wipe).toBe(0);
    if (reduced) expect(result.variant).toBe(0);
    else expect(result.variant).toBeGreaterThan(10);
    // The route announcer is Astro's own and reads the new title, which has swapped.
    await expect(page).toHaveTitle(/Weizenbrot/);
    // Focus is not stuck on a removed element; the skip link is the next stop.
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    // Back navigation works as well.
    await page.goBack();
    await expect(page).toHaveURL(PICKER);
    await expect.poll(() => page.locator('.page-variant').count()).toBe(0);
    expect(errors).toEqual([]);
  });
}

test('?transition= sets the key and `wipe` clears it', async ({ page }, testInfo) => {
  test.skip(isReduced(testInfo.project.name), 'key handling is motion-independent');
  await page.goto(`${HOME}?transition=schalung`);
  expect(await page.evaluate(() => localStorage.getItem('ph4-transition'))).toBe('schalung');
  await page.goto(`${HOME}?transition=wipe`);
  expect(await page.evaluate(() => localStorage.getItem('ph4-transition'))).toBeNull();
  await page.goto(`${HOME}?transition=unsinn`);
  expect(await page.evaluate(() => localStorage.getItem('ph4-transition'))).toBeNull();
});

test('frames: every variant mid-transition', async ({ page }, testInfo) => {
  test.skip(!/^(desktop|mobile)$/.test(testInfo.project.name), 'frames from desktop and mobile');
  mkdirSync(FRAMES_DIR, { recursive: true });
  const size = testInfo.project.name === 'desktop' ? '1280' : '390';
  const hold = (time: number) =>
    page.evaluate((ms) => {
      for (const animation of document.querySelector('.page-variant')!.getAnimations({
        subtree: true,
      })) {
        animation.pause();
        animation.currentTime = ms;
      }
    }, time);
  for (const variant of VARIANTS) {
    await openPicker(page);
    await page.locator(`button[data-transition-choice="${variant}"]`).click();
    await page.waitForFunction(
      () => document.querySelector('.page-variant')?.getAnimations({ subtree: true }).length,
    );
    await hold(180);
    await page.screenshot({ path: `${FRAMES_DIR}/${variant}-${size}-1-cover-180.png` });
    await hold(330);
    await page.screenshot({ path: `${FRAMES_DIR}/${variant}-${size}-2-cover-330.png` });
    await page.evaluate(() => {
      for (const animation of document.querySelector('.page-variant')!.getAnimations({
        subtree: true,
      })) {
        animation.finish();
      }
    });
    await expect(page).toHaveURL(BR01);
    await page.waitForFunction(() =>
      document
        .querySelector('.page-variant')
        ?.getAnimations({ subtree: true })
        .some((animation) => animation.playState === 'running'),
    );
    await hold(200);
    await page.screenshot({ path: `${FRAMES_DIR}/${variant}-${size}-3-uncover-200.png` });
    await page.evaluate(() => {
      for (const animation of document.querySelector('.page-variant')!.getAnimations({
        subtree: true,
      })) {
        animation.finish();
      }
    });
    await expect.poll(() => page.locator('.page-variant').count()).toBe(0);
  }
});
