import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round 9 (Valentin's blocks 57–61): one block per describe.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

const isMobile = (name: string) => name.startsWith('mobile');

test.describe('57. detail photos fill their frame', () => {
  const VIEWPORTS = [
    { width: 1280, height: 800 },
    { width: 1512, height: 982 },
    { width: 1512, height: 1400 },
  ];

  for (const slug of ['br-01-weizenbrot', 'br-02-vollkornbrot', 'br-05-sauerteig-toast']) {
    test(`${slug}: photo fills the frame, caption bar as wide, aside fits`, async ({
      page,
    }, testInfo) => {
      test.skip(isMobile(testInfo.project.name), 'the crumb frame is desktop only');
      for (const viewport of VIEWPORTS) {
        await page.setViewportSize(viewport);
        await open(page, `rezepte/${slug}/`);
        const frame = page.locator('.recipe-aside__crumb:visible .detail-photo');
        await frame.scrollIntoViewIfNeeded();
        const geometry = await frame.evaluate((figure) => {
          const box = (el: Element | null) => el?.getBoundingClientRect();
          const media = figure.querySelector('.detail-photo__img')!;
          const img = figure.querySelector<HTMLImageElement>('img.detail-photo__img');
          return {
            frame: box(figure)!.toJSON(),
            media: box(media)!.toJSON(),
            caption: box(figure.querySelector('.detail-photo__caption'))!.toJSON(),
            natural: img ? img.naturalWidth / img.naturalHeight : null,
            asideBottom: box(document.querySelector('.recipe-aside'))!.height,
          };
        });
        const label = `${slug} ${viewport.width}×${viewport.height}`;
        // Photo, frame and caption bar share one width (frame minus its 2px rules).
        expect(Math.abs(geometry.media.width - (geometry.frame.width - 4)), label).toBeLessThan(1);
        expect(Math.abs(geometry.caption.width - geometry.media.width), label).toBeLessThan(1);
        // The frame has the photo's own ratio: nothing beside or around it.
        if (geometry.natural)
          expect(
            Math.abs(geometry.media.width / geometry.media.height - geometry.natural),
            label,
          ).toBeLessThan(0.02);
        if (slug === 'br-01-weizenbrot')
          expect(geometry.asideBottom + 24, label).toBeLessThanOrEqual(viewport.height);
      }
    });
  }

  test('BR-01 at 1512×982: whole caption bar; at 1280×800 the label alone', async ({
    page,
  }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'the crumb frame is desktop only');
    await page.setViewportSize({ width: 1512, height: 982 });
    await open(page, 'rezepte/br-01-weizenbrot/');
    const caption = page.locator('.recipe-aside__crumb:visible .detail-photo__caption');
    await expect(caption.locator('.detail-photo__text')).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(caption.locator('.detail-photo__text')).toBeHidden();
    await expect(caption.locator('.detail-photo__label')).toBeVisible();
    const overflow = await caption.evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
