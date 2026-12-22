import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round "Anpassungen", agent B1 (Valentin, 2026-12-22, answers and
// corrections): the photo of the jar is centred on the starter ("Ich meine
// das Foto. Du darfst es dafür auch zuschneiden."), the type plate shows the
// ratio again and "5–7 tage" (tests/starter-schild.spec.ts), and the head of
// the starter page has more air ("Das Schild ist jetzt zu weit links, und
// oben wirkt alles sehr eng.").
const PATH = `${basePath()}starter/`;

/**
 * Measured on the delivered file (1400 × 1400px): the rim of the glass is a
 * circle around (700, 699), the starter in it lies around (676, 714).
 */
const SOURCE_SIZE = 1400;
const STARTER_CENTRE = { x: 676, y: 714 };
const RIM = { left: 62, right: 1338, top: 58, bottom: 1340 };

async function openStarter(page: import('@playwright/test').Page) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(PATH);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
}

const box = async (page: import('@playwright/test').Page, selector: string) =>
  (await page.locator(selector).first().boundingBox())!;

test('photo of the jar: a square cut of the file, the starter in its middle', async ({ page }) => {
  await openStarter(page);
  const photo = page.locator('.starter-aside__photo');
  await photo.scrollIntoViewIfNeeded();
  await expect(photo.locator('img')).toHaveJSProperty('complete', true);
  const measured = await photo.evaluate((figure) => {
    const picture = figure.querySelector('picture')!;
    const img = figure.querySelector('img')!;
    const frame = picture.getBoundingClientRect();
    const shown = img.getBoundingClientRect();
    const caption = figure.querySelector('figcaption')!.getBoundingClientRect();
    return {
      frame: { x: frame.x, y: frame.y, width: frame.width, height: frame.height },
      shown: { x: shown.x, y: shown.y, width: shown.width, height: shown.height },
      caption: { x: caption.x, width: caption.width },
      clips: getComputedStyle(picture).overflow,
      natural: [img.naturalWidth, img.naturalHeight],
      current: img.currentSrc,
    };
  });
  const { frame, shown } = measured;
  // The frame stays square, the caption bar as wide as the photo.
  expect(frame.width).toBeCloseTo(frame.height, 0);
  expect(measured.caption.x).toBeCloseTo(frame.x, 0);
  expect(measured.caption.width).toBeCloseTo(frame.width, 0);
  // The photo keeps its ratio (never stretched) and covers the whole frame.
  expect(measured.natural[0]).toBe(measured.natural[1]);
  expect(shown.width).toBeCloseTo(shown.height, 0);
  expect(measured.clips).toBe('hidden');
  expect(shown.x).toBeLessThanOrEqual(frame.x);
  expect(shown.y).toBeLessThanOrEqual(frame.y);
  expect(shown.x + shown.width).toBeGreaterThanOrEqual(frame.x + frame.width);
  expect(shown.y + shown.height).toBeGreaterThanOrEqual(frame.y + frame.height);
  // The starter's centre in the file is the centre of the frame, within 1px.
  const scale = shown.width / SOURCE_SIZE;
  const centre = { x: frame.x + frame.width / 2, y: frame.y + frame.height / 2 };
  expect(shown.x + STARTER_CENTRE.x * scale - centre.x).toBeCloseTo(0, 0);
  expect(shown.y + STARTER_CENTRE.y * scale - centre.y).toBeCloseTo(0, 0);
  // The rim of the glass runs out of the frame on all four sides, so no
  // uneven strip of steel is left beside it.
  expect(shown.x + RIM.left * scale).toBeLessThan(frame.x);
  expect(shown.x + RIM.right * scale).toBeGreaterThan(frame.x + frame.width);
  expect(shown.y + RIM.top * scale).toBeLessThan(frame.y);
  expect(shown.y + RIM.bottom * scale).toBeGreaterThan(frame.y + frame.height);
  // Drawn larger than its frame, the photo still gets a file of its size
  // (`sizes` names the drawn width; 10 % for the column's own play).
  expect(measured.natural[0]).toBeGreaterThanOrEqual(shown.width * 0.9);
  // The delivered file itself is the source (no cropped copy in the build).
  expect(measured.current).toMatch(/starter-glas\.[^/]+\.(avif|webp|jpg)$/);
});

test('head: plate at the right end, tag after the heading, four lines of subtitle', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop layout');
  await openStarter(page);
  for (const [width, height] of [
    [1024, 768],
    [1260, 800],
    [1280, 800],
    [1440, 900],
    [1512, 860],
    [1512, 982],
    [1920, 1080],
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
      const subtitle = await box(page, '.page-hero__subtitle');
      const title = await box(page, '.page-hero__name');
      const plate = await box(page, '.page-hero__end [data-type-plate]');
      const rows = await box(page, '.starter-jar__stages');
      // The plate: its right edge on the right end of the rhythm rows, clear
      // of them, and a clear field left of it.
      expect(Math.abs(plate.x + plate.width - (rows.x + rows.width)), where).toBeLessThanOrEqual(1);
      expect(plate.y + plate.height, where).toBeLessThanOrEqual(rows.y - 40);
      // The subtitle under the heading, in at most four lines of 29px.
      expect(subtitle.y, where).toBeGreaterThanOrEqual(title.y + title.height - 1);
      expect(subtitle.height, `${where}: subtitle lines`).toBeLessThanOrEqual(4 * 29 + 2);
      if (width < 1260) {
        await expect(page.locator('.page-hero__tag')).toBeHidden();
        expect(plate.x, where).toBeGreaterThanOrEqual(subtitle.x + subtitle.width + 100);
        return;
      }
      // The tag's box: the card at rest, untilted, starts 14px inside it.
      const tag = await box(page, '.page-hero__tag');
      const card = { x: tag.x + 14, width: tag.width - 14 };
      // The tag: after the title with air, still near it.
      expect(card.x - titleRight, `${where}: tag after the title`).toBeGreaterThanOrEqual(20);
      expect(card.x - titleRight, `${where}: tag near the title`).toBeLessThanOrEqual(96);
      expect(subtitle.x + subtitle.width, where).toBeLessThanOrEqual(card.x - 8);
      // A clear field between the tag and the plate.
      expect(plate.x - (card.x + card.width), where).toBeGreaterThanOrEqual(100);
    }).toPass({ timeout: 5_000 });
  }
});
