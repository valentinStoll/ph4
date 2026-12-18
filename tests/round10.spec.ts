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
  const CRUMBS: [string, string][] = [
    ['br-01-weizenbrot', 'src/assets/photos/weizenbrot-krume-quadrat.jpg'],
    ['br-02-vollkornbrot', 'src/assets/photos/vollkornbrot-krume.jpg'],
    ['br-05-sauerteig-toast', 'src/assets/photos/toastscheibe.jpg'],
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
        await open(page, `rezepte/${slug}/`);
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

  test('BR-01 crumb is square and uncut; the file is used as delivered', async ({
    page,
  }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'the crumb frame is desktop only');
    expect(jpegRatio('src/assets/photos/weizenbrot-krume-quadrat.jpg')).toBe(1);
    await open(page, 'rezepte/br-01-weizenbrot/');
    const img = page.locator('.recipe-aside__crumb:visible img');
    await img.scrollIntoViewIfNeeded();
    const box = (await img.boundingBox())!;
    expect(Math.abs(box.width - box.height)).toBeLessThanOrEqual(1);
  });

  test('hero photos in their own ratio', async ({ page }) => {
    await open(page, 'rezepte/br-01-weizenbrot/');
    const ratio = jpegRatio('src/assets/photos/weizenbrot.jpg');
    const img = page.locator('.recipe-hero__photo img.recipe-hero__img:visible');
    const box = (await img.boundingBox())!;
    expect(Math.abs(box.width / box.height - ratio)).toBeLessThan(0.01);
  });

  test('overview popup shows the Landbrot photo whole (square)', async ({ page }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'no photo popup on touch');
    await open(page, '');
    await page.locator('#mehl-uebersicht summary').click();
    const bread = page.locator('.overview-bread', { hasText: 'Landbrot' });
    await bread.locator('a').hover();
    const img = bread.locator('[data-overview-photo] img');
    await expect(img).toBeVisible();
    const box = (await img.boundingBox())!;
    expect(Math.abs(box.width - box.height)).toBeLessThanOrEqual(1);
  });
});

test.describe('63. handwritten way to the flour overview', () => {
  const SLUGS = [
    'br-01-weizenbrot',
    'br-02-vollkornbrot',
    'br-03-roggenmischbrot',
    'br-05-sauerteig-toast',
  ];

  /** Both ways to the overview: beside the boxes (63) and below the description (round 11, 65). */
  const NOTES = '[data-overview-note] [data-margin-note], [data-flour-overview-note]';

  /** The visible note: its direction, arrow tip and text box, and the last box group. */
  async function measure(page: Page) {
    return page.evaluate((selector) => {
      const candidates = [...document.querySelectorAll<HTMLElement>(selector)].filter(
        (candidate) => candidate.getClientRects().length > 0,
      );
      const note = candidates[0];
      const shaft = note.querySelector<SVGPathElement>('[data-arrow-shaft]')!;
      const end = shaft.getPointAtLength(shaft.getTotalLength());
      const matrix = shaft.getScreenCTM()!;
      const segments = [...document.querySelectorAll('.recipe-toggles__segments')];
      return {
        direction: note.dataset.direction,
        visibleNotes: candidates.length,
        text: note.querySelector('.margin-note__text')!.textContent!.trim(),
        font: getComputedStyle(note.querySelector('.margin-note__text')!).fontFamily,
        tip: {
          x: matrix.a * end.x + matrix.c * end.y + matrix.e,
          y: matrix.b * end.x + matrix.d * end.y + matrix.f,
        },
        boxes: segments[segments.length - 1].getBoundingClientRect().toJSON(),
        textBox: note.querySelector('.margin-note__text')!.getBoundingClientRect().toJSON(),
        others: [
          ...document.querySelectorAll(
            '.recipe-toggles button, .recipe-toggles__label, .recipe-variant-info p:not([hidden]), .page-hero',
          ),
        ].map((element) => element.getBoundingClientRect().toJSON()),
      };
    }, NOTES);
  }

  for (const slug of SLUGS) {
    test(`${slug}: one link note, arrow at the boxes, nothing covered`, async ({
      page,
    }, testInfo) => {
      await open(page, `rezepte/${slug}/`);
      for (const link of await page
        .locator('[data-overview-note], [data-flour-overview-note]')
        .all())
        await expect(link).toHaveAttribute('href', /#mehl-uebersicht$/);
      // The old small link under the boxes is gone.
      await expect(page.locator('.recipe-toggles')).not.toContainText('ergibt welches brot');
      await page.locator('.recipe-toggles').scrollIntoViewIfNeeded();
      await page.evaluate(
        () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
      );
      const note = await measure(page);
      expect(note.visibleNotes).toBe(1);
      expect(note.text).toBe('welches mehl was ergibt? hier lang');
      expect(note.font).toMatch(/Rock Salt/);
      if (isMobile(testInfo.project.name)) expect(note.direction).toBe('up');
      if (note.direction === 'left') {
        // Beside: tip just right of the boxes, in the middle third of their height.
        expect(note.tip.x).toBeGreaterThanOrEqual(note.boxes.right);
        expect(note.tip.x).toBeLessThanOrEqual(note.boxes.right + 40);
        expect(note.tip.y).toBeGreaterThanOrEqual(note.boxes.top + note.boxes.height / 3);
        expect(note.tip.y).toBeLessThanOrEqual(note.boxes.top + (note.boxes.height * 2) / 3);
      } else {
        // Under: tip just below the boxes, in the middle 30 % of their width.
        expect(note.direction).toBe('up');
        expect(note.tip.y).toBeGreaterThanOrEqual(note.boxes.bottom);
        expect(note.tip.y).toBeLessThanOrEqual(note.boxes.bottom + 16);
        expect(note.tip.x).toBeGreaterThanOrEqual(note.boxes.left + note.boxes.width * 0.35);
        expect(note.tip.x).toBeLessThanOrEqual(note.boxes.left + note.boxes.width * 0.65);
      }
      for (const other of note.others) {
        const overlaps =
          other.width > 0 &&
          !(
            other.right <= note.textBox.left ||
            other.left >= note.textBox.right ||
            other.bottom <= note.textBox.top ||
            other.top >= note.textBox.bottom
          );
        expect(overlaps).toBe(false);
      }
      await page.locator(NOTES).locator('visible=true').locator('.margin-note__text').click();
      await expect(page).toHaveURL(/#mehl-uebersicht$/);
    });
  }

  test('beside the boxes at 1512, below the description at 820 (round 11)', async ({
    page,
  }, testInfo) => {
    test.skip(isMobile(testInfo.project.name), 'phones: always under (test above)');
    await page.setViewportSize({ width: 1512, height: 982 });
    await open(page, 'rezepte/br-02-vollkornbrot/');
    await expect.poll(async () => (await measure(page)).direction).toBe('left');
    await page.setViewportSize({ width: 820, height: 1000 });
    await expect.poll(async () => (await measure(page)).direction).toBe('up');
  });
});

test.describe('64. dotted bread names on the home page', () => {
  test('accent dotted underline, hover shows the photo; touch: plain link', async ({
    page,
  }, testInfo) => {
    await open(page, '');
    const overview = page.locator('#mehl-uebersicht');
    await overview.locator('summary').click();
    // The photo symbol of block 60 is gone.
    await expect(overview.locator('svg')).toHaveCount(0);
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
    expect(decoration).toEqual({ line: 'underline', style: 'dotted', color: 'rgb(26, 53, 196)' });
    const bread = overview.locator('.overview-bread', { hasText: 'Landbrot' });
    await bread.locator('a').hover();
    await expect(bread.locator('[data-overview-photo] img')).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(bread.locator('[data-overview-photo]')).toBeHidden();
  });
});
