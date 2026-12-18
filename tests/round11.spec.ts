import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round 11. Block 65: on narrow windows and phones the note "welches mehl
// was ergibt? hier lang" stands under the variant description, its arrow up
// at the Mehl boxes; on desktop it stays beside the boxes (block 63). The
// tip zone and "crosses no text" are checked in tests/margin-notes.spec.ts.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );
}

const isMobile = (name: string) => name.startsWith('mobile');

/** Where the way to the overview shows, and the boxes, description and note boxes. */
function placement(page: Page) {
  return page.evaluate(() => {
    const below = document.querySelector<HTMLElement>('[data-flour-overview-note]')!;
    const side = document.querySelector<HTMLElement>('[data-overview-note]')!;
    const description = document.querySelector('.recipe-variant-info')!;
    const groups = document.querySelectorAll('.recipe-toggles__segments');
    return {
      mode: document.querySelector<HTMLElement>('[data-recipe]')!.dataset.flourNote,
      belowShown: below.getClientRects().length > 0,
      sideShown: side.getClientRects().length > 0,
      description: description.getBoundingClientRect().toJSON(),
      note: below.querySelector('.margin-note__text')!.getBoundingClientRect().toJSON(),
      boxes: groups[groups.length - 1].getBoundingClientRect().toJSON(),
    };
  });
}

test.describe('65. Mehl note under the variant description on narrow windows', () => {
  for (const slug of ['br-01-weizenbrot', 'br-02-vollkornbrot', 'br-05-sauerteig-toast']) {
    test(`${slug}: below the description on phones, one note only`, async ({ page }, testInfo) => {
      test.skip(!isMobile(testInfo.project.name), 'desktop: test below');
      await open(page, `rezepte/${slug}/`);
      const where = await placement(page);
      expect(where.mode).toBe('below');
      expect(where.belowShown).toBe(true);
      expect(where.sideShown).toBe(false);
      // Under the description, not between it and the boxes.
      expect(where.note.top).toBeGreaterThanOrEqual(where.description.bottom);
      expect(where.description.top).toBeGreaterThanOrEqual(where.boxes.bottom);
      await expect(page.locator('[data-flour-overview-note]')).toHaveAttribute(
        'href',
        /#mehl-uebersicht$/,
      );
    });
  }

  test('desktop 1512: beside the boxes as before; 820: below the description', async ({
    page,
  }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'phones: test above');
    await page.setViewportSize({ width: 1512, height: 982 });
    await open(page, 'rezepte/br-02-vollkornbrot/');
    let where = await placement(page);
    expect(where.mode).toBe('side');
    expect(where.sideShown).toBe(true);
    expect(where.belowShown).toBe(false);
    await page.setViewportSize({ width: 820, height: 1000 });
    await expect.poll(async () => (await placement(page)).mode).toBe('below');
    where = await placement(page);
    expect(where.sideShown).toBe(false);
    expect(where.belowShown).toBe(true);
    expect(where.note.top).toBeGreaterThanOrEqual(where.description.bottom);
  });

  test('the arrow follows a variant switch (new description length)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, 'rezepte/br-01-weizenbrot/');
    const tip = () =>
      page.evaluate(() => {
        const shaft = document.querySelector<SVGPathElement>(
          '[data-flour-overview-note] [data-arrow-shaft]',
        )!;
        const point = shaft
          .getPointAtLength(shaft.getTotalLength())
          .matrixTransform(shaft.getScreenCTM()!);
        const groups = document.querySelectorAll('.recipe-toggles__segments');
        const boxes = groups[groups.length - 1].getBoundingClientRect();
        return { dx: point.x - (boxes.left + boxes.width / 2), dy: point.y - boxes.bottom };
      });
    for (const button of await page.locator('[data-recipe-option="variant"]').all()) {
      await button.click();
      // Redrawn by a ResizeObserver, i.e. before the next paint.
      await expect
        .poll(async () => {
          const { dx, dy } = await tip();
          return Math.abs(dx) < 2 && dy >= 0 && dy <= 8;
        })
        .toBe(true);
    }
  });
});
