import type { Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Round 10 (Valentin's blocks 62–64): one block per describe.

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

const isMobile = (name: string) => name.startsWith('mobile');

/** Width / height of a JPEG from its SOF marker (no image library needed). */
function jpegRatio(path: string): number {
  const bytes = readFileSync(path);
  let offset = 2;
  while (offset < bytes.length) {
    const marker = bytes[offset + 1];
    const length = bytes.readUInt16BE(offset + 2);
    if (marker >= 0xc0 && marker <= 0xc3) {
      return bytes.readUInt16BE(offset + 7) / bytes.readUInt16BE(offset + 5);
    }
    offset += 2 + length;
  }
  throw new Error(`no SOF in ${path}`);
}

test.describe('62. photos shown whole in their own ratio', () => {
  // Since 2026-12-20 the pages open on the first variant (BR-01 Pain de
  // Campagne, BR-02 Hell mit Weizen, no photos yet): the variant link opens the
  // one with the photo.
  const CRUMBS: [string, string][] = [
    ['br-01-weizenbrot/?variante=herzhaft', 'src/assets/photos/weizenbrot-krume-mittig.jpg'],
    ['br-02-halbvollkornbrot/?variante=standard', 'src/assets/photos/vollkornbrot-krume.jpg'],
    ['br-05-sauerteig-toast/', 'src/assets/photos/toastscheibe-quadrat.jpg'],
  ];

  for (const [slug, file] of CRUMBS) {
    test(`${slug}: crumb frame in the photo's ratio, full width, caption as wide`, async ({
      page,
    }, testInfo) => {
      test.skip(isMobile(testInfo.project.name), 'the crumb frame is desktop only');
      const ratio = jpegRatio(file);
      for (const viewport of [
        { width: 1280, height: 800 },
        { width: 1512, height: 982 },
      ]) {
        await page.setViewportSize(viewport);
        await open(page, `rezepte/${slug}`);
        const frame = page.locator('.recipe-aside__crumb:visible .detail-photo');
        await frame.scrollIntoViewIfNeeded();
        const geometry = await frame.evaluate((figure) => {
          const box = (el: Element) => el.getBoundingClientRect().toJSON();
          const img = figure.querySelector<HTMLImageElement>('img.detail-photo__img')!;
          return {
            column: box(document.querySelector('.recipe-aside__parts')!),
            frame: box(figure),
            media: box(img),
            caption: box(figure.querySelector('.detail-photo__caption')!),
            natural: img.naturalWidth / img.naturalHeight,
          };
        });
        const label = `${slug} ${viewport.width}×${viewport.height}`;
        expect(Math.abs(geometry.frame.width - geometry.column.width), label).toBeLessThan(1);
        expect(Math.abs(geometry.media.width - (geometry.frame.width - 4)), label).toBeLessThan(1);
        // The box has the file's ratio and the loaded image too: nothing cut.
        expect(Math.abs(geometry.media.width / geometry.media.height - ratio), label).toBeLessThan(
          0.01,
        );
        expect(Math.abs(geometry.natural - ratio), label).toBeLessThan(0.01);
        expect(Math.abs(geometry.caption.width - geometry.media.width), label).toBeLessThan(1);
      }
    });
  }

  // Einbau 20 (Valentin): the Landbrot crumb is re-cropped so loaf and slice
  // sit in the middle (weizenbrot-krume-mittig.jpg, 1428 × 1448 from the
  // square photo with his look); the frame follows the photo's ratio.
  test('BR-01 crumb: motif centred in the file, frame in the photo ratio', async ({
    page,
  }, testInfo) => {
    const CRUMB = 'src/assets/photos/weizenbrot-krume-mittig.jpg';
    const { default: sharp } = await import('sharp');
    const { data, info } = await sharp(CRUMB).raw().toBuffer({ resolveWithObject: true });
    // 2026-12-20: square like the Weißbrot crumb, so nothing jumps on a switch.
    expect([info.width, info.height]).toEqual([1425, 1425]);
    // Bread = clearly brown pixels; the table and its shadow are grey.
    const bounds = { left: info.width, right: 0, top: info.height, bottom: 0 };
    for (let y = 0; y < info.height; y++) {
      for (let x = 0; x < info.width; x++) {
        const at = (y * info.width + x) * info.channels;
        const [red, green, blue] = [data[at], data[at + 1], data[at + 2]];
        const max = Math.max(red, green, blue);
        const saturation = max ? (max - Math.min(red, green, blue)) / max : 0;
        if (saturation > 0.28 && red > blue + 25) {
          bounds.left = Math.min(bounds.left, x);
          bounds.right = Math.max(bounds.right, x);
          bounds.top = Math.min(bounds.top, y);
          bounds.bottom = Math.max(bounds.bottom, y);
        }
      }
    }
    const margins = [
      bounds.left,
      info.width - 1 - bounds.right,
      bounds.top,
      info.height - 1 - bounds.bottom,
    ];
    // The same margin on all four sides (the bread is 18px taller than wide, so
    // a square leaves 9px more at the sides; plus a few px of JPEG noise).
    expect(Math.max(...margins) - Math.min(...margins), margins.join('/')).toBeLessThanOrEqual(12);
    // The square photo it was cut from stays as delivered.
    expect(jpegRatio('src/assets/photos/weizenbrot-krume-quadrat.jpg')).toBe(1);

    test.skip(isMobile(testInfo.project.name), 'the crumb frame is desktop only');
    await open(page, 'rezepte/br-01-weizenbrot/?variante=herzhaft');
    const img = page.locator('.recipe-aside__crumb:visible img');
    await img.scrollIntoViewIfNeeded();
    const box = (await img.boundingBox())!;
    expect(Math.abs(box.width / box.height - jpegRatio(CRUMB))).toBeLessThan(0.01);
  });

  test('hero photos in their own ratio', async ({ page }) => {
    await open(page, 'rezepte/br-01-weizenbrot/?variante=herzhaft');
    const ratio = jpegRatio('src/assets/photos/weizenbrot.jpg');
    const img = page.locator('.recipe-hero__photo img.recipe-hero__img:visible');
    const box = (await img.boundingBox())!;
    expect(Math.abs(box.width / box.height - ratio)).toBeLessThan(0.01);
  });

  test('overview popup shows the Landbrot photo whole, in its ratio', async ({
    page,
  }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'no photo popup on touch');
    await open(page, 'mehl/');
    const bread = page.locator('.overview-bread', { hasText: 'Landbrot' });
    await bread.locator('a').hover();
    const img = bread.locator('[data-overview-photo] img');
    await expect(img).toBeVisible();
    const box = (await img.boundingBox())!;
    const ratio = jpegRatio('src/assets/photos/weizenbrot-krume-mittig.jpg');
    expect(Math.abs(box.width / box.height - ratio)).toBeLessThan(0.02);
  });
});

// 63. The Mehl note beside or under the boxes: replaced by round 12, block 68
// (tests/round12.spec.ts).

test.describe('64. dotted bread names on the home page', () => {
  test('accent dotted underline, hover shows the photo; touch: plain link', async ({
    page,
  }, testInfo) => {
    await open(page, 'mehl/');
    const overview = page.locator('#speisekarte');
    // The photo symbol of block 60 is gone (round 12, block 72: only the touch
    // eye and its overlay carry svgs; the hand-note arrow in the chapter head
    // is a drawing of its own).
    await expect(
      overview.locator('svg:not([data-crumb-eye] svg, [data-crumb-overlay] svg, .margin-note svg)'),
    ).toHaveCount(0);
    const links = overview.locator('a[data-overview-bread]');
    const first = links.first();
    const decoration = await first.evaluate((el) => {
      const style = getComputedStyle(el);
      return {
        line: style.textDecorationLine,
        style: style.textDecorationStyle,
        color: style.textDecorationColor,
      };
    });
    if (isMobile(testInfo.project.name)) {
      expect(decoration.line).toBe('none');
      return;
    }
    // Z-07 (Valentin, 2026-12-22: "Übernehmen: … Z-07"): blue only measures or
    // selects; the bread names and their dotted line are ink.
    expect(decoration).toEqual({ line: 'underline', style: 'dotted', color: 'rgb(10, 10, 10)' });
    const bread = overview.locator('.overview-bread', { hasText: 'Landbrot' });
    await bread.locator('a').hover();
    await expect(bread.locator('[data-overview-photo] img')).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(bread.locator('[data-overview-photo]')).toBeHidden();
  });
});
