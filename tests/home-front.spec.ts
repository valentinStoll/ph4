import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { viewportHeight } from './helpers';

// N4-01 "Der Laib steht vor der Wand" (docs/aesthetik/nacht/erster-eindruck.md;
// Valentin, 2026-12-22: "N4-01 übernehmen."): the wordmark almost twice as
// large, the loaf in front of it covering part of the "4", the whole loaf on
// the first phone screen. The loaf cuts a hole of its own shape into the
// wordmark (src/lib/homeFront.ts), which grows with it while it bakes.

/** Darker than this (0–255, mean of r, g, b) is the ink of the wordmark. */
const INK_LEVEL = 40;
/** A few dark specks of the concrete may lie under a note, never a letter. */
const MAX_INK_PIXELS = 30;

async function open(page: Page) {
  await page.goto(basePath());
  await page.evaluate(() => document.fonts.ready);
}

test('the wordmark is larger than before and the loaf overlaps it', async ({ page }) => {
  await open(page);
  const word = (await page.locator('.home-wordmark').boundingBox())!;
  const loaf = (await page
    .locator('[data-home-section="intro"] [data-oven-spring-loaf]')
    .boundingBox())!;
  const fontSize = await page
    .locator('.home-wordmark')
    .evaluate((element) => parseFloat(getComputedStyle(element).fontSize));
  const width = page.viewportSize()!.width;
  // Before N4-01: 45vh on laptops, 43vw on phones.
  expect(fontSize).toBeGreaterThan(width < 768 ? 0.6 * width : 0.6 * viewportHeight(page));
  const overlapX = Math.min(word.x + word.width, loaf.x + loaf.width) - Math.max(word.x, loaf.x);
  const overlapY = Math.min(word.y + word.height, loaf.y + loaf.height) - Math.max(word.y, loaf.y);
  expect(overlapX).toBeGreaterThan(40);
  expect(overlapY).toBeGreaterThan(30);
});

test('the whole loaf and its measure are on the first screen', async ({ page }) => {
  await open(page);
  const loaf = (await page
    .locator('[data-home-section="intro"] [data-oven-spring-loaf]')
    .boundingBox())!;
  const label = (await page
    .locator('[data-home-section="intro"] [data-dimension-label]')
    .boundingBox())!;
  expect(loaf.y).toBeGreaterThanOrEqual(0);
  expect(loaf.x).toBeGreaterThanOrEqual(0);
  expect(loaf.x + loaf.width).toBeLessThanOrEqual(page.viewportSize()!.width);
  expect(label.y + label.height).toBeLessThanOrEqual(viewportHeight(page));
});

test('the baked loaf cuts its hole into the wordmark', async ({ page }) => {
  await open(page);
  // Reduced motion (and after the bake): the hole of the baked loaf, a polygon
  // with an inner ring; with motion it is set by the loaf's state.
  const clip = await page
    .locator('.home-wordmark')
    .evaluate((element) => getComputedStyle(element).clipPath);
  const reduced = await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (reduced) {
    expect(clip).toMatch(/^polygon\(evenodd, /);
    return;
  }
  const loaf = page.locator('[data-home-section="intro"] [data-oven-spring-loaf]');
  await expect(loaf).toHaveAttribute('data-loaf-state', /raw|baking|baked/);
  await expect(loaf).toHaveAttribute('data-loaf-state', 'baked', { timeout: 15_000 });
  expect(
    await page.locator('.home-wordmark').evaluate((element) => getComputedStyle(element).clipPath),
  ).toMatch(/^polygon\(evenodd, /);
});

test('while the loaf bakes the hole grows with it', async ({ page }) => {
  await open(page);
  test.skip(
    await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches),
    'reduced motion shows the baked loaf',
  );
  const loaf = page.locator('[data-home-section="intro"] [data-oven-spring-loaf]');
  await expect(loaf).toHaveAttribute('data-loaf-state', 'baking', { timeout: 10_000 });
  const animation = await page
    .locator('.home-wordmark')
    .evaluate((element) => getComputedStyle(element).animationName);
  expect(animation).toMatch(/^loaf-hole-(beside|under)$/);
});

test('the notes of the first screen cover no letter of the wordmark', async ({ page }) => {
  await open(page);
  const notes = page.locator('.home-front [data-margin-note]:visible .margin-note__text');
  const boxes = await notes.evaluateAll((elements) =>
    elements.map((element) => {
      const box = element.getBoundingClientRect();
      return { x: box.x, y: box.y, width: box.width, height: box.height };
    }),
  );
  expect(boxes.length).toBeGreaterThan(0);
  // The wall without notes and loaf: only the wordmark's ink is dark.
  await page.addStyleTag({
    content:
      '.home-front [data-margin-note], .home-front .home-intro__loaf { visibility: hidden !important; }',
  });
  for (const box of boxes) {
    const shot = await page.screenshot({ clip: box, animations: 'disabled' });
    const dark = await page.evaluate(
      async ([png, level]) => {
        const image = new Image();
        image.src = `data:image/png;base64,${png}`;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext('2d')!;
        context.drawImage(image, 0, 0);
        const { data } = context.getImageData(0, 0, image.width, image.height);
        let count = 0;
        for (let index = 0; index < data.length; index += 4) {
          if ((data[index] + data[index + 1] + data[index + 2]) / 3 < level) count += 1;
        }
        return count;
      },
      [shot.toString('base64'), INK_LEVEL] as const,
    );
    expect(dark, `ink under the note at ${Math.round(box.x)},${Math.round(box.y)}`).toBeLessThan(
      MAX_INK_PIXELS,
    );
  }
});
