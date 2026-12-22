import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

/*
 * Night proposals on the recipe pages (Valentin's decisions, 2026-12-22):
 * N4-02 dimension sheet, N2-02 crumb film, N2-04 scoring film, K-4 blueprint
 * paper of the work-step drawings, N9-10 winter stroke, N9-11 water line.
 */

const recipe = (slug: string, query = '') => `${basePath()}rezepte/${slug}/${query}`;
const isMobile = (name: string) => name.startsWith('mobile');
const isReduced = (name: string) => name.endsWith('-reduced');

async function open(page: Page, url: string) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
}

test.describe('N4-02 dimension sheet', () => {
  test('BR-02 opens on a variant without photo: the sheet stands in the 4:3 photo box, no dimension line', async ({
    page,
  }) => {
    await open(page, recipe('br-02-vollkornbrot'));
    const sheet = page.locator('.recipe-hero__photo .loaf-sheet:visible');
    await expect(sheet).toHaveCount(1);
    await expect(sheet).toHaveAttribute('aria-label', /25 cm lang, 20 cm breit und 10 cm hoch/);
    await expect(sheet.locator('.photo-pending-tag')).toHaveText('foto folgt');
    const box = (await sheet.boundingBox())!;
    expect(Math.abs(box.width / box.height - 4 / 3)).toBeLessThan(0.02);
    // One drawing shows: the wide one with the side view, or the narrow one.
    await expect(sheet.locator('svg:visible')).toHaveCount(1);
    const labels = await sheet.locator('svg:visible text').allTextContents();
    expect(labels).toEqual(expect.arrayContaining(['ca. 25 cm', 'ca. 20 cm', 'ca. 10 cm']));
    await expect(page.locator('.recipe-hero__photo .dimension-line')).toBeHidden();
    // The variant with the photo: the photo and its dimension line, the head does not move.
    const head = page.locator('.recipe-hero__photo');
    const top = () => head.evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    const before = await top();
    await page.locator('.recipe-toggles [data-axis="basis"][data-value="herzhaft"]').click();
    await page
      .locator('.recipe-toggles [data-axis="vollkorn"][data-value="weizen-dinkel"]')
      .click();
    await expect(page.locator('.recipe-hero__photo img:visible')).toHaveCount(1);
    await expect(page.locator('.recipe-hero__photo .dimension-line')).toBeVisible();
    expect(Math.abs((await top()) - before)).toBeLessThan(1);
  });

  test('tray bakes without measures keep the "foto folgt" frame', async ({ page }) => {
    await open(page, recipe('br-06-focaccia'));
    await expect(page.locator('.recipe-hero__photo .loaf-sheet')).toHaveCount(0);
    await expect(page.locator('.recipe-hero__photo .photo-placeholder:visible')).toHaveCount(1);
  });
});

test.describe('N2-02 crumb film', () => {
  test('a loaf without its crumb photo shows the film with "foto folgt"; a photo stays a photo', async ({
    page,
  }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'phones show no crumb frame');
    await open(page, recipe('br-04-saatenbrot'));
    const frame = page.locator('.recipe-aside__crumb:visible');
    const film = frame.locator('.stipple-film');
    await expect(film).toHaveCount(1);
    await expect(film).toHaveAttribute('role', 'img');
    await expect(frame.locator('.photo-pending-tag')).toHaveText('foto folgt');
    await expect(frame.locator('.detail-photo__caption')).toHaveText(/krume vom saatenbrot$/);
    await film.scrollIntoViewIfNeeded();
    if (isReduced(testInfo.project.name)) {
      await expect(film.locator('canvas')).toBeHidden();
      expect(await film.evaluate((el) => getComputedStyle(el).backgroundImage)).toContain(
        'krume.webp',
      );
    } else {
      await expect(film).toHaveAttribute('data-film-state', /first|playing|done/);
    }
    // Toast has its crumb photos: no film there.
    await open(page, recipe('br-05-sauerteig-toast'));
    await expect(page.locator('.recipe-aside__crumb:visible .stipple-film')).toHaveCount(0);
  });

  test('the dots of a hidden film are never loaded', async ({ page }, testInfo) => {
    test.skip(!isMobile(testInfo.project.name), 'phones hide the crumb frame');
    const requests: string[] = [];
    page.on('request', (request) => requests.push(request.url()));
    await open(page, recipe('br-04-saatenbrot'));
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    expect(requests.filter((url) => url.includes('krume.bin'))).toEqual([]);
  });
});

test.describe('N2-04 scoring film', () => {
  test('only the scoring step of a loaf has it, under the step text, small', async ({ page }) => {
    await open(page, recipe('br-01-weizenbrot'));
    const films = page.locator('.work-plan__table:not([hidden]) .work-plan__scoring');
    await expect(films).toHaveCount(1);
    const row = page.locator('.work-plan__table:not([hidden]) .work-plan__row', {
      has: page.locator('.work-plan__scoring'),
    });
    await expect(row.locator('.work-plan__step-text')).toContainText('einschneiden');
    const box = (await films.boundingBox())!;
    expect(box.width).toBeLessThanOrEqual(200);
    // The carousel of the step stays.
    await expect(row.locator('.step-carousel')).toHaveCount(1);
    for (const slug of ['br-05-sauerteig-toast', 'br-06-focaccia', 'br-07-ciabatta']) {
      await open(page, recipe(slug));
      await expect(page.locator('.work-plan__scoring')).toHaveCount(0);
    }
  });
});

test.describe('K-4 blueprint paper', () => {
  test('the squares of the work steps take the paper fibre, the rest of the page does not', async ({
    page,
  }) => {
    await open(page, recipe('br-01-weizenbrot'));
    const box = page.locator('.work-plan__table:not([hidden]) .step-carousel__box').first();
    const image = await box.evaluate((el) => getComputedStyle(el).backgroundImage);
    expect(image).toContain('sheet-kraft');
    const parts = await page
      .locator('.parts-list')
      .first()
      .evaluate((el) => getComputedStyle(el).backgroundImage);
    expect(parts).not.toContain('sheet-kraft');
  });
});

test.describe('N9-10 and N9-11', () => {
  test('winter: the stroke under "winter" shows from December to February only', async ({
    page,
  }) => {
    const stroke = page.locator('.margin-note__word--winter .margin-note__season-stroke');
    await page.clock.install({ time: new Date(2026, 11, 22, 10, 0, 0) });
    await open(page, `${basePath()}starter/`);
    await expect(stroke.filter({ visible: true })).not.toHaveCount(0);
    await page.clock.setSystemTime(new Date(2027, 5, 1, 10, 0, 0));
    await page.reload();
    await expect(stroke.filter({ visible: true })).toHaveCount(0);
  });

  test('the hydration field carries its water line as wide as its number', async ({
    page,
  }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'the small tag of a phone has no hydration field');
    await open(page, recipe('br-01-weizenbrot'));
    const field = page.locator('[data-bakers-field="hydration"]:visible').first();
    const percent = Number.parseFloat((await field.locator('dd').textContent())!);
    const share = await field.evaluate((el) => {
      const line = getComputedStyle(el, '::after');
      return parseFloat(line.width) / (el as HTMLElement).offsetWidth;
    });
    expect(Math.abs(share - percent / 100)).toBeLessThan(0.02);
  });
});
