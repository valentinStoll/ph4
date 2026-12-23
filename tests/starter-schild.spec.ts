import { readFileSync } from 'node:fs';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// The type plate in the head of the starter page (Valentin, 2026-12-21:
// "Oben p3."; src/components/starter/TypePlate.astro): a black plate with
// four rivets, the code and five fields. Flour, ratio and storage are the
// values of the list "Fütterung"; its date is today's, written by a small
// inline script. The field "fütterung" holds the ratio (Valentin, 2026-12-22:
// "1:1:1 soll zurück aufs Schild."), the field "rhythmus" under it how often
// the starter is fed (Valentin, 2026-12-23: "Bei "1:1:1 | 5–7 TAGE" checkt
// man nicht, dass man das alle 5–7 Tage macht. Es darf eine Zeile
// dazukommen: "fütterung: 1:1:1" und "rhythmus: alle 5–7 tage".").
// Its place in the head (Valentin, 2026-12-22, after it stood on the labels
// of the rhythm rows: "Das Schild ist jetzt zu weit links, und oben wirkt
// alles sehr eng."): at the right end of the head, its right edge on the
// right end of the rhythm rows.
const PATH = `${basePath()}starter/`;
const source = readFileSync('src/content/starter/st-00-starter.md', 'utf8');
const field = (key: string) => source.match(new RegExp(`^ *${key}: "?([^"\\n]+)"?$`, 'm'))![1];

const PLATE = '[data-type-plate]';
const DATE = '[data-type-plate-date]';

async function openStarter(page: import('@playwright/test').Page) {
  await page.goto(PATH);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
}

test('plate: code, rivets and the values of the list "Fütterung"', async ({ page }) => {
  await openStarter(page);
  const plate = page.locator(PLATE);
  await expect(plate).toHaveCount(1);
  await expect(plate).toBeVisible();
  await expect(plate).toHaveAttribute('role', 'group');
  await expect(plate).toHaveAttribute('aria-label', `Typenschild ${field('code')}`);
  await expect(plate.locator('.type-plate__code')).toHaveText(field('code'));
  await expect(plate.locator('[data-type-plate-rivet]')).toHaveCount(4);
  // Valentin's wording (2026-12-22): "sauerteigkultur weizen", on two lines.
  await expect(plate.locator('.type-plate__kind > span')).toHaveText(['sauerteigkultur', 'weizen']);
  // Valentin, 2026-12-22: "lagerung" statt "lager"; the field names are approved.
  // Valentin, 2026-12-23: a fifth row "rhythmus"; "gefüttert" instead of
  // "angesetzt" (the date is today's, it only fits the feeding).
  await expect(plate.locator('dt')).toHaveText([
    'gefüttert',
    'mehl',
    'fütterung',
    'rhythmus',
    'lagerung',
  ]);
  await expect(plate.locator('[data-type-plate-flour]')).toHaveText(field('flour'));
  // Valentin, 2026-12-23 (replaces "1:1:1 | 5–7 tage" in one field): the
  // ratio alone, the rhythm in its own row, in the stamp of the other fields.
  await expect(plate.locator('[data-type-plate-ratio]')).toHaveText(field('ratio'));
  await expect(plate.locator('[data-type-plate-rhythm]')).toHaveText('alle 5–7 tage');
  const stamps = await plate
    .locator('[data-type-plate-flour], [data-type-plate-ratio], [data-type-plate-rhythm]')
    .evaluateAll((values) =>
      values.map((value) => ({
        size: getComputedStyle(value).fontSize,
        right: Math.round(value.getBoundingClientRect().right * 10) / 10,
      })),
    );
  expect(new Set(stamps.map((stamp) => stamp.size)).size).toBe(1);
  expect(new Set(stamps.map((stamp) => stamp.right)).size).toBe(1);
  // Five rows; the four with a line under them are of one height.
  const rows = await plate
    .locator('.type-plate__field')
    .evaluateAll((fields) => fields.map((row) => Math.round(row.getBoundingClientRect().height)));
  expect(rows).toHaveLength(5);
  expect(new Set(rows.slice(0, 4)).size).toBe(1);
  await expect(plate.locator('[data-type-plate-storage]')).toHaveText(field('storage'));
  // The same values stand in the list further down.
  const list = page.locator('.starter-aside .parts-list');
  for (const key of ['flour', 'ratio', 'storage']) await expect(list).toContainText(field(key));
  // The starter page does not explain the name of the site.
  expect(await plate.innerText()).not.toMatch(/ph\s?4|ph-wert/i);
});

test('date: the built page holds a date, the script writes today over it', async ({ page }) => {
  // Without the script: the day of the build, in the format of the plate.
  const html = readFileSync('dist/starter/index.html', 'utf8');
  const built = html.match(
    /<time datetime="(\d{4})-(\d{2})-(\d{2})" data-type-plate-date[^>]*>\s*([\d.]+)\s*<\/time>/,
  );
  expect(built, 'date field in the static HTML').not.toBeNull();
  expect(built![4]).toBe(`${built![3]}.${built![2]}.${built![1]}`);

  // With the script: the visitor's day, whatever day the build was.
  await page.clock.install({ time: new Date(2031, 2, 5, 23, 58, 0) });
  await openStarter(page);
  const date = page.locator(DATE);
  await expect(date).toHaveText('05.03.2031');
  await expect(date).toHaveAttribute('datetime', '2031-03-05');
  const before = (await page.locator(PLATE).boundingBox())!;
  const dateBefore = (await date.boundingBox())!;

  // It changes at midnight on an open page, and nothing moves.
  await page.clock.fastForward('00:03:00');
  await expect(date).toHaveText('06.03.2031');
  await expect(date).toHaveAttribute('datetime', '2031-03-06');
  expect(await page.locator(PLATE).boundingBox()).toEqual(before);
  const dateAfter = (await date.boundingBox())!;
  expect(dateAfter.x + dateAfter.width).toBeCloseTo(dateBefore.x + dateBefore.width, 1);
  expect(dateAfter.y).toBe(dateBefore.y);
});

test('date: also set when the page is reached through the menu', async ({ page }) => {
  await page.clock.install({ time: new Date(2031, 10, 9, 12, 0, 0) });
  await page.goto(basePath());
  await page.evaluate(() => document.fonts.ready);
  const link = page.locator(`a[href="${PATH}"]:visible`).first();
  await link.scrollIntoViewIfNeeded();
  await link.click();
  await page.waitForURL(`**${PATH}`);
  await expect(page.locator(DATE)).toHaveText('09.11.2031');
});

test('wide windows: the plate at its drawn size, clear of title, subtitle and tag', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'desktop layout');
  await openStarter(page);
  for (const [width, height] of [
    [1024, 768],
    [1259, 800],
    [1260, 800],
    [1280, 800],
    [1512, 860],
    [1728, 1000],
    [2560, 1300],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    const where = `${width}×${height}`;
    // The plate's place follows the title's size; after a resize the layout
    // can settle a frame later, so the geometry is retried until it holds.
    await expect(async () => {
      const plate = (await page.locator(PLATE).boundingBox())!;
      expect(plate.width, where).toBe(316);
      // Five rows (Valentin, 2026-12-23): 34px taller than with four.
      expect(plate.height, where).toBe(258);
      const text = (await page.locator('.page-hero__text').boundingBox())!;
      const subtitle = (await page.locator('.page-hero__subtitle').boundingBox())!;
      const titleRight = await page.locator('.page-hero__name').evaluate((title) => {
        const range = document.createRange();
        range.selectNodeContents(title);
        return Math.max(...[...range.getClientRects()].map((rect) => rect.right));
      });
      // Valentin, 2026-12-22 ("zu weit links"): at the right end of the head,
      // its right edge on the right end of the rhythm rows under it.
      const stages = (await page.locator('.starter-jar__stages').boundingBox())!;
      expect(
        Math.abs(plate.x + plate.width - (stages.x + stages.width)),
        where,
      ).toBeLessThanOrEqual(1);
      expect(plate.x + plate.width, where).toBeLessThanOrEqual(text.x + text.width + 0.5);
      expect(plate.x, where).toBeGreaterThanOrEqual(subtitle.x + subtitle.width + 16);
      expect(plate.x, where).toBeGreaterThanOrEqual(titleRight + 16);
      expect(plate.y, where).toBeGreaterThanOrEqual(text.y);
      // It never reaches the rows beside the jar.
      const rows = (await page.locator('.starter-jar__stages').boundingBox())!;
      expect(plate.y + plate.height, where).toBeLessThanOrEqual(rows.y - 16);
      // The hang tag at the heading (from 1260px on) hangs clear of it, and
      // the plate's top is on the top of the tag's card: at rest the card
      // hangs 47px under the top of the tag's box (the card itself is tilted
      // and may still swing after the resize, so the box is measured).
      const tag = page.locator('.page-hero__tag');
      if (await tag.isVisible()) {
        const tagBox = (await tag.boundingBox())!;
        // 20px between the tag's card (with its tilt and shadow) and the plate.
        expect(plate.x, where).toBeGreaterThanOrEqual(tagBox.x + tagBox.width + 14);
        const drop = await page.evaluate(
          ([plateSelector]) =>
            document.querySelector(plateSelector)!.getBoundingClientRect().top -
            document.querySelector('.page-hero__tag')!.getBoundingClientRect().top,
          [PLATE],
        );
        expect(drop, where).toBeCloseTo(47, 0);
      }
    }).toPass({ timeout: 5_000 });
  }
});

test('phones: a small plaque under the subtitle, no overflow', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('mobile'), 'phone layout');
  await openStarter(page);
  for (const [width, height] of [
    [360, 740],
    [390, 844],
    [430, 932],
  ]) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    const where = `${width}×${height}`;
    // Under a loaded run the phone layout can settle a frame later; retry the
    // geometry until it holds.
    await expect(async () => {
      const plate = (await page.locator(PLATE).boundingBox())!;
      expect(plate.width, where).toBeLessThanOrEqual(110);
      expect(plate.x, where).toBeGreaterThanOrEqual(0);
      expect(plate.x + plate.width, where).toBeLessThanOrEqual(width - 16);
      const subtitle = (await page.locator('.page-hero__subtitle').boundingBox())!;
      const tag = (await page.locator('.page-hero__tag').boundingBox())!;
      const jar = (await page.locator('.starter-page__jar').boundingBox())!;
      expect(plate.y, where).toBeGreaterThanOrEqual(subtitle.y + subtitle.height + 4);
      expect(plate.y, where).toBeGreaterThanOrEqual(tag.y + tag.height + 4);
      expect(plate.y + plate.height, where).toBeLessThanOrEqual(jar.y - 8);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth),
        where,
      ).toBeLessThanOrEqual(0);
    }).toPass({ timeout: 5_000 });
    // Small, but its words are still there for screen readers.
    await expect(page.locator(PLATE)).toHaveAttribute('aria-label', /Typenschild/);
    await expect(page.locator(`${PLATE} dd`).nth(1)).toHaveText(field('flour'));
  }
});
