import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round "Anpassungen", agent A3 (Valentin, 2026-12-22): the head of the
// starter page ("Den Tag lieber näher an die Überschrift, dafür die Plakette
// ein bisschen weiter nach links, am besten über das "gefüttert, verdoppelt,
// …"") and the photo of the jar ("Starter-Bild richtig zentrieren
// (Detail-Shot).").
const PATH = `${basePath()}starter/`;

async function openStarter(page: import('@playwright/test').Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(PATH);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
}

const box = async (page: import('@playwright/test').Page, selector: string) =>
  (await page.locator(selector).first().boundingBox())!;

test('head: the tag hangs right after the heading, the plate over the labels of the rows', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop layout');
  await openStarter(page);
  for (const [width, height, plateOnLabels] of [
    [1260, 800, true],
    [1280, 800, true],
    [1440, 900, true],
    [1512, 860, true],
    // A large title: the tag keeps its place at the heading, the plate yields.
    [1512, 982, false],
    [1920, 1080, false],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    const where = `${width}×${height}`;
    // After a resize the layout can settle a frame later; retry until it holds.
    await expect(async () => {
      const titleRight = await page.locator('.page-hero__name').evaluate((title) => {
        const range = document.createRange();
        range.selectNodeContents(title);
        return Math.max(...[...range.getClientRects()].map((rect) => rect.right));
      });
      // The tag's box: the card at rest, untilted, starts 14px inside it.
      const tag = await box(page, '.page-hero__tag');
      const card = { x: tag.x + 14, width: tag.width - 14 };
      const subtitle = await box(page, '.page-hero__subtitle');
      const title = await box(page, '.page-hero__name');
      const plate = await box(page, '.page-hero__end [data-type-plate]');
      const label = await box(page, '.starter-jar__label');
      const rows = await box(page, '.starter-jar__stages');
      // The tag: at the end of the title, never on it, never far from it.
      expect(card.x - titleRight, `${where}: tag after the title`).toBeGreaterThanOrEqual(5);
      expect(card.x - titleRight, `${where}: tag near the title`).toBeLessThanOrEqual(90);
      // The subtitle: under the heading, left of the tag, at most five lines.
      expect(subtitle.y, where).toBeGreaterThanOrEqual(title.y + title.height - 1);
      expect(subtitle.x + subtitle.width, where).toBeLessThanOrEqual(card.x - 8);
      expect(subtitle.height, `${where}: subtitle lines`).toBeLessThanOrEqual(5 * 29 + 2);
      // The plate: right of the tag, over the rows, on their labels where the
      // title leaves room.
      expect(plate.x, where).toBeGreaterThanOrEqual(card.x + card.width + 19);
      expect(plate.y + plate.height, where).toBeLessThanOrEqual(rows.y - 16);
      expect(plate.x + plate.width, where).toBeLessThanOrEqual(rows.x + rows.width);
      if (plateOnLabels) expect(Math.abs(plate.x - label.x), where).toBeLessThanOrEqual(1);
      else expect(plate.x, where).toBeGreaterThan(label.x);
    }).toPass({ timeout: 5_000 });
  }
});

test('head: the whole jar stays in the first screen', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop layout');
  await openStarter(page);
  for (const [width, height] of [
    [1280, 800],
    [1512, 860],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    const film = await box(page, '.starter-jar__film-wrap');
    expect(film.y + film.height, `${width}×${height}`).toBeLessThanOrEqual(height);
  }
});

test('photo of the jar: square and whole, not zoomed or cropped', async ({ page }) => {
  await openStarter(page);
  const photo = page.locator('.starter-aside__photo');
  await photo.scrollIntoViewIfNeeded();
  const measured = await photo.evaluate((figure) => {
    const picture = figure.querySelector('picture')!;
    const img = figure.querySelector('img')!;
    const frame = picture.getBoundingClientRect();
    const shown = img.getBoundingClientRect();
    return {
      frame: [frame.width, frame.height],
      left: shown.left - frame.left,
      bottom: shown.bottom - frame.bottom,
      zoom: shown.width / frame.width,
      natural: [img.naturalWidth, img.naturalHeight],
    };
  });
  expect(measured.frame[0]).toBeCloseTo(measured.frame[1], 0);
  expect(measured.natural[0]).toBe(measured.natural[1]);
  // The 1.2 % zoom that centred the jar was reverted (bae5874): it cropped
  // 17px, and Valentin's photos are shown whole, never cropped (round 10).
  // Real centring needs his own crop of the file.
  expect(measured.left).toBeCloseTo(0, 0);
  expect(measured.bottom).toBeCloseTo(0, 0);
  expect(measured.zoom).toBeCloseTo(1, 3);
});
