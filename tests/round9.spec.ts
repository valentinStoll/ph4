import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round 9 (Valentin's blocks 57–61): one block per describe.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

const isMobile = (name: string) => name.startsWith('mobile');

test.describe('57. crumb photos fill their frame', () => {
  // Valentin, round 9: every crumb frame as on the Focaccia page: 4:3, the
  // full column width, the photo fills it, the caption bar as wide.
  for (const slug of [
    'br-01-weizenbrot',
    'br-02-vollkornbrot',
    'br-05-sauerteig-toast',
    'br-06-focaccia',
  ]) {
    test(`${slug}: 4:3 frame at full column width, filled`, async ({ page }, testInfo) => {
      test.skip(isMobile(testInfo.project.name), 'the crumb frame is desktop only');
      for (const viewport of [
        { width: 1280, height: 800 },
        { width: 1512, height: 982 },
      ]) {
        await page.setViewportSize(viewport);
        await open(page, `rezepte/${slug}/`);
        const frame = page.locator('.recipe-aside__crumb:visible .detail-photo');
        await frame.scrollIntoViewIfNeeded();
        const geometry = await frame.evaluate((figure) => {
          const box = (el: Element) => el.getBoundingClientRect().toJSON();
          const media = figure.querySelector('.detail-photo__img')!;
          return {
            column: box(document.querySelector('.recipe-aside__parts')!),
            frame: box(figure),
            media: box(media),
            caption: box(figure.querySelector('.detail-photo__caption')!),
            fit: getComputedStyle(media).objectFit,
          };
        });
        const label = `${slug} ${viewport.width}×${viewport.height}`;
        expect(Math.abs(geometry.frame.width - geometry.column.width), label).toBeLessThan(1);
        expect(Math.abs(geometry.media.width - (geometry.frame.width - 4)), label).toBeLessThan(1);
        expect(Math.abs(geometry.media.width / geometry.media.height - 4 / 3), label).toBeLessThan(
          0.01,
        );
        expect(Math.abs(geometry.caption.width - geometry.media.width), label).toBeLessThan(1);
        expect(geometry.fit, label).toBe('cover');
      }
    });
  }
});
