import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Oven-spring loaf, dimension line and margin note (task 2.4).
const PAGE = `${basePath()}test/loaf/`;
const FRAME_COUNT = 12;

/**
 * Sprite frame index (0–11) from the computed background-position-y, which
 * Chromium reports as %, px or calc(% + px) depending on interpolation.
 */
async function loafFrame(page: Page): Promise<number> {
  const percent = await page
    .locator('[data-check-loaf] [data-oven-spring-loaf]')
    .evaluate((element, frames) => {
      const value = getComputedStyle(element).backgroundPositionY;
      const percentPart = /(-?[\d.]+)%/.exec(value);
      const pixelPart = /(-?[\d.]+)px/.exec(value);
      // A px offset y equals (box height − sprite height) × p = −(frames − 1) × height × p.
      const height = element.getBoundingClientRect().height;
      const fromPixels = pixelPart ? (Number(pixelPart[1]) / (-(frames - 1) * height)) * 100 : 0;
      return (percentPart ? Number(percentPart[1]) : 0) + fromPixels;
    }, FRAME_COUNT);
  return Math.round((percent / 100) * (FRAME_COUNT - 1));
}

/** Pauses the loaf animation and seeks it to `time` ms. */
async function seekLoaf(page: Page, time: number): Promise<void> {
  await page.locator('[data-check-loaf] [data-oven-spring-loaf]').evaluate((element, ms) => {
    const [animation] = element.getAnimations();
    animation.pause();
    animation.currentTime = ms;
  }, time);
}

test('loaf sprite steps through its frames', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.endsWith('-reduced'), 'animation runs without reduced motion');
  await page.goto(PAGE);
  await seekLoaf(page, 0);
  expect(await loafFrame(page)).toBe(0);
  // 37.5 % of 8 s: inside the steps(11) range between 4 % and 50 %.
  await seekLoaf(page, 3_000);
  const mid = await loafFrame(page);
  expect(mid).toBeGreaterThan(0);
  expect(mid).toBeLessThan(FRAME_COUNT - 1);
  // 70 %: holding the last frame.
  await seekLoaf(page, 5_600);
  expect(await loafFrame(page)).toBe(FRAME_COUNT - 1);
});

test('reduced motion: loaf shows the last frame statically', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.endsWith('-reduced'), 'reduced-motion projects only');
  await page.goto(PAGE);
  const loaf = page.locator('[data-check-loaf] [data-oven-spring-loaf]');
  expect(await loaf.evaluate((element) => element.getAnimations().length)).toBe(0);
  expect(await loafFrame(page)).toBe(FRAME_COUNT - 1);
  await expect(loaf).toHaveCSS('opacity', '1');
});

test('loaf has a German text alternative', async ({ page }) => {
  await page.goto(PAGE);
  const loaf = page.locator('[data-check-loaf] [data-oven-spring-loaf]');
  await expect(loaf).toHaveAttribute('role', 'img');
  await expect(loaf).toHaveAttribute('aria-label', /Laib/);
});

test('margin note has an arrow and is rotated', async ({ page }) => {
  await page.goto(PAGE);
  const note = page.locator('[data-check-loaf] [data-margin-note]');
  await expect(note).toContainText('das ohr! entsteht im ofen');
  await expect(note.locator('svg[aria-hidden="true"] path')).toHaveCount(2);
  const angle = await note.evaluate((element) => {
    const { a, b } = new DOMMatrix(getComputedStyle(element).transform);
    return (Math.atan2(b, a) * 180) / Math.PI;
  });
  expect(angle).toBeCloseTo(-3, 1);
  await expect(note.locator('.margin-note__text')).toHaveCSS('font-family', /Rock Salt/);
});

test('dimension lines: home label and cm from content, no height', async ({ page }) => {
  await page.goto(PAGE);
  await expect(page.locator('[data-check-loaf] [data-dimension-label]')).toHaveText(
    'Länge × Breite',
  );
  await expect(page.locator('[data-check-photo] [data-dimension-label]')).toHaveText('30 × 20 cm');
  await expect(
    page.locator('[data-check-photo] [data-dimension-line] .visually-hidden'),
  ).toHaveText('Laib etwa 30 cm lang und 20 cm breit');
  // Horizontal only: the line is wider than tall and spans the photo.
  const photo = await page.locator('[data-check-photo] img').boundingBox();
  const line = await page.locator('[data-check-photo] [data-dimension-line]').boundingBox();
  expect(line!.width).toBeCloseTo(photo!.width, 0);
  expect(line!.height).toBeLessThanOrEqual(2);
  // The line sits below the photo, inside the figure's bottom room.
  expect(line!.y).toBeGreaterThan(photo!.y + photo!.height);
});
