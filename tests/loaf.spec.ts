import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Oven-spring loaf, dimension line and margin note (task 2.4).
const PAGE = `${basePath()}test/loaf/`;
const LOAF = '[data-check-loaf] [data-oven-spring-loaf]';

test('the baked loaf is one image', async ({ page }) => {
  await page.goto(PAGE);
  await expect(page.locator(LOAF)).toHaveCSS('background-image', /loaf-baked\.webp/);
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
