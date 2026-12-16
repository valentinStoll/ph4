import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { FONT_FACES, assertFontsLoaded } from '../scripts/font-check.mjs';
import { splitRingedValues, toSheetLines } from '../src/lib/pdfLines';
import { PDF_SIZE_MARKER, pdfMetaText } from '../src/lib/pdfAssets';
import { PREVIEW_WIDTH, matchPdfAsset } from '../scripts/dev-pdf.mjs';
import { PDF_PREVIEW } from '../src/config';

const slugs = readdirSync('dist/rezepte', { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

test.describe('PDF files', () => {
  for (const slug of slugs) {
    test(`${slug}: one A4 page and a preview image`, ({}, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
      expect(existsSync(`dist/pdf/${slug}-preview.webp`)).toBe(true);
      const pdf = readFileSync(`dist/pdf/${slug}.pdf`).toString('latin1');
      expect(pdf.startsWith('%PDF')).toBe(true);
      expect(pdf.match(/\/Type\s*\/Page(?![A-Za-z])/g)).toHaveLength(1);
      // A4 in points (595 x 842).
      expect(pdf).toMatch(/\/MediaBox\s*\[\s*0 0 59[45]\.\d+ 841\.\d+\s*\]/);
    });
  }
});

test.describe('PDF content helpers', () => {
  test('dev preview width equals PDF_PREVIEW.width', ({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
    expect(PREVIEW_WIDTH).toBe(PDF_PREVIEW.width);
  });

  test('rings only the first percentage value; groups dayparts', () => {
    const lines = toSheetLines([
      { part: 'mittags', text: 'stockgare bis +50 % (4–5 h)' },
      { part: 'mittags', text: 'noch 30 % mehr' },
      { part: 'abends', text: 'formen' },
    ]);
    expect(lines.map((line) => line.partLabel)).toEqual(['mittags', undefined, 'abends']);
    expect(lines.every((line) => Math.abs(line.tilt) <= 0.6)).toBe(true);
    const segments = splitRingedValues(lines.map((line) => line.text));
    expect(segments[0].filter((s) => s.ringed).map((s) => s.text)).toEqual(['+50 %']);
    expect(segments[1].some((s) => s.ringed)).toBe(false);
  });
});

for (const slug of slugs) {
  test(`print page ${slug}: fonts, sidebar width and A4 size`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'fixed A4 layout, runs once per recipe');
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.goto(`${basePath()}pdf/${slug}/`);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.locator('nav, footer, script[src]')).toHaveCount(0);
    await assertFontsLoaded(page, [
      FONT_FACES.pdfHand,
      FONT_FACES.hand,
      FONT_FACES.stencil,
      FONT_FACES.display,
      FONT_FACES.body,
      FONT_FACES.mono,
    ]);
    await expect(page.getByRole('heading', { level: 2, name: "So mach ich's:" })).toBeVisible();
    const sidebar = await page.locator('.side').boundingBox();
    expect(sidebar?.width).toBe(260);
    const sheet = await page.locator('[data-pdf-sheet]').boundingBox();
    expect([sheet?.width, sheet?.height]).toEqual([794, 1123]);
    // B-003: no URL line unless PH4_SITE names a real address.
    if (process.env.PH4_SITE) {
      await expect(page.locator('.side__url')).toContainText(new URL(process.env.PH4_SITE).host);
    } else {
      await expect(page.locator('.side__url')).toHaveCount(0);
      await expect(page.locator('body')).not.toContainText('example.org');
    }
  });
}

test('recipe page: PDF block sits between schedule and FAQ with a loading preview', async ({
  page,
}) => {
  const slug = slugs[0];
  await page.goto(`${basePath()}rezepte/${slug}/`);
  const link = page.locator('a', { hasText: 'Rezept als PDF' });
  await expect(link).toHaveCount(1);
  await expect(link).toHaveAttribute('href', `${basePath()}pdf/${slug}.pdf`);
  await expect(link).toHaveAttribute('download', '');
  await expect(page.locator('.recipe-pdf__meta')).toHaveText(/^pdf · \d+ kb$/);

  const order = await page.evaluate(() => {
    const top = (selector: string) => document.querySelector(selector)!.getBoundingClientRect().top;
    return [top('.recipe-schedule'), top('.recipe-pdf'), top('.recipe-faq')];
  });
  expect(order[0]).toBeLessThan(order[1]);
  expect(order[1]).toBeLessThan(order[2]);

  // B-009: the preview is part of the download, without a second tab stop.
  const previewLink = page.locator('a.recipe-pdf__preview-link');
  await expect(previewLink).toHaveAttribute('href', `${basePath()}pdf/${slug}.pdf`);
  await expect(previewLink).toHaveAttribute('download', '');
  await expect(previewLink).toHaveAttribute('tabindex', '-1');
  await expect(previewLink).toHaveAttribute('aria-hidden', 'true');
  await expect(previewLink.locator('.recipe-pdf__img')).toHaveCount(1);

  const img = page.locator('.recipe-pdf__img');
  await expect(img).toHaveAttribute('loading', 'lazy');
  await expect(img).toHaveAttribute('alt', /^Vorschau: erste Seite des Rezept-PDFs /);
  await img.scrollIntoViewIfNeeded();
  await expect
    .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth))
    .toBe(480);
});

test.describe('PDF dev fallbacks', () => {
  test('size label never shows the build marker in dev', () => {
    expect(pdfMetaText(true)).toBe('pdf');
    expect(pdfMetaText(false)).toBe(`pdf · ${PDF_SIZE_MARKER}`);
  });

  test('dev middleware matches only PDF assets below the base', () => {
    expect(matchPdfAsset('/pdf/br-01-weizenbrot.pdf', '/')).toEqual({
      slug: 'br-01-weizenbrot',
      kind: 'pdf',
    });
    expect(matchPdfAsset('/ph4/pdf/br-01-weizenbrot-preview.webp', '/ph4/')).toEqual({
      slug: 'br-01-weizenbrot',
      kind: 'preview',
    });
    expect(matchPdfAsset('/pdf/br-01-weizenbrot/', '/')).toBeNull();
    expect(matchPdfAsset('/pdf/concrete-print.jpg', '/')).toBeNull();
    expect(matchPdfAsset('/pdf/x.pdf', '/ph4/')).toBeNull();
  });
});
