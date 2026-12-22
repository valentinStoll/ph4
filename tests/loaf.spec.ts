import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Oven-spring loaf, dimension line and margin note (task 2.4).
const PAGE = `${basePath()}test/loaf/`;
const LOAF = '[data-check-loaf] [data-oven-spring-loaf]';

/** Topmost canvas row with ink, as a share of the canvas height (1 when empty). */
async function topOfLoaf(page: Page): Promise<number> {
  return page.locator(`${LOAF} canvas`).evaluate((canvas: HTMLCanvasElement) => {
    const { data, width, height } = canvas
      .getContext('2d')!
      .getImageData(0, 0, canvas.width, canvas.height);
    for (let row = 0; row < height; row++) {
      for (let cell = 0; cell < width; cell++) {
        if (data[(row * width + cell) * 4 + 3] > 128) return row / height;
      }
    }
    return 1;
  });
}

test('loaf bakes once when it is in view, and again on a tap', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.endsWith('-reduced'), 'animation runs without reduced motion');
  await page.goto(PAGE);
  const loaf = page.locator(LOAF);
  // 0.5 s of dough, 7 s of bake.
  await expect(loaf).toHaveAttribute('data-loaf-state', 'baked', { timeout: 15_000 });
  const baked = await topOfLoaf(page);
  expect(baked).toBeLessThan(0.06);
  // It stays baked: no loop.
  await page.waitForTimeout(600);
  await expect(loaf).toHaveAttribute('data-loaf-state', 'baked');
  expect(await topOfLoaf(page)).toBe(baked);

  // A tap starts again from the scored dough, which is clearly flatter.
  await loaf.click({ position: { x: 20, y: 20 } });
  await expect(loaf).toHaveAttribute('data-loaf-state', 'baking');
  const dough = await topOfLoaf(page);
  expect(dough).toBeGreaterThan(baked + 0.05);
  await expect(loaf).toHaveAttribute('data-loaf-state', 'baked', { timeout: 15_000 });
  expect(await topOfLoaf(page)).toBe(baked);
});

// Valentin, 2026-12-21: the score first opens in width; only then the ear
// folds up. The order is in the curves of the dots file (version 3, V-B since
// Valentin 2026-12-22: fourteen header ints, six floats, then rise, open and
// ear with steps + 1 values).
test('the score is open in width before the ear folds up', async ({ page }) => {
  await page.goto(PAGE);
  const source = await page.locator(LOAF).getAttribute('data-loaf-src');
  const order = await page.evaluate(async (url) => {
    const file = await (await fetch(url!)).arrayBuffer();
    const ints = new Uint32Array(file, 0, 14);
    const steps = ints[9];
    const curve = (index: number) =>
      Array.from(new Float32Array(file, 14 * 4 + 6 * 4 + index * (steps + 1) * 4, steps + 1));
    const open = curve(1);
    const ear = curve(2);
    const earStarts = ear.findIndex((value) => value > 0.02);
    return {
      version: ints[1],
      durationMs: ints[6],
      bytes: file.byteLength,
      openWhenEarStarts: open[earStarts],
      earWhenOpenIsDone: ear[open.findIndex((value) => value > 0.98)],
      openAtEnd: open[steps],
      earAtEnd: ear[steps],
    };
  }, source);
  expect(order.version).toBe(3);
  expect(order.durationMs).toBe(7000);
  expect(order.openWhenEarStarts).toBeGreaterThan(0.85);
  expect(order.earWhenOpenIsDone).toBeLessThan(0.25);
  expect(order.openAtEnd).toBeCloseTo(1, 3);
  expect(order.earAtEnd).toBeCloseTo(1, 3);
  // Valentin took V-B "so wie er jetzt ist" (2026-12-22): its dots are 400 328
  // bytes; the bound only guards against the file growing further.
  expect(order.bytes).toBeLessThanOrEqual(400_328);
});

test('reduced motion: the baked loaf is one image, nothing is loaded or drawn', async ({
  page,
}, testInfo) => {
  test.skip(!testInfo.project.name.endsWith('-reduced'), 'reduced-motion projects only');
  const dotRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('loaf-oven-spring')) dotRequests.push(request.url());
  });
  await page.goto(PAGE);
  const loaf = page.locator(LOAF);
  await expect(loaf).toHaveCSS('background-image', /loaf-baked\.webp/);
  await expect(loaf.locator('canvas')).toBeHidden();
  await page.waitForTimeout(800);
  await expect(loaf).not.toHaveAttribute('data-loaf-state');
  expect(dotRequests).toEqual([]);
});

test('loaf has a German text alternative', async ({ page }) => {
  await page.goto(PAGE);
  const loaf = page.locator(LOAF);
  await expect(loaf).toHaveAttribute('role', 'img');
  await expect(loaf).toHaveAttribute('aria-label', /Laib/);
});

test('margin note has an arrow and is rotated', async ({ page }) => {
  await page.goto(PAGE);
  const note = page.locator('[data-check-loaf] [data-margin-note]');
  await expect(note).toContainText('damit dein brot');
  await expect(note.locator('svg[aria-hidden="true"] path')).toHaveCount(2);
  const angle = await note.evaluate((element) => {
    const { a, b } = new DOMMatrix(getComputedStyle(element).transform);
    return (Math.atan2(b, a) * 180) / Math.PI;
  });
  expect(angle).toBeCloseTo(-3, 1);
  await expect(note.locator('.margin-note__text')).toHaveCSS('font-family', /Leonie Handschrift/);
});

test('dimension lines: home label and cm from content, no height', async ({ page }) => {
  await page.goto(PAGE);
  await expect(page.locator('[data-check-loaf] [data-dimension-label]')).toHaveText(
    'Länge × Breite',
  );
  await expect(page.locator('[data-check-photo] [data-dimension-label]')).toHaveText('25 × 20 cm');
  await expect(
    page.locator('[data-check-photo] [data-dimension-line] .visually-hidden'),
  ).toHaveText('Laib etwa 25 cm lang und 20 cm breit');
  // Horizontal only: the line is wider than tall and spans the photo.
  const photo = await page.locator('[data-check-photo] img').boundingBox();
  const line = await page.locator('[data-check-photo] [data-dimension-line]').boundingBox();
  expect(line!.width).toBeCloseTo(photo!.width, 0);
  expect(line!.height).toBeLessThanOrEqual(2);
  // The line sits below the photo, inside the figure's bottom room.
  expect(line!.y).toBeGreaterThan(photo!.y + photo!.height);
});
