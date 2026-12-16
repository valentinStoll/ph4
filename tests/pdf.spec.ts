import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { FONT_FACES, assertFontsLoaded } from '../scripts/font-check.mjs';
import { splitRingedValues, toSheetLines } from '../src/lib/pdfLines';
import { PDF_SIZE_MARKER, pdfMetaText } from '../src/lib/pdfAssets';
import { PREVIEW_WIDTH, matchPdfAsset, renderPrintAssets } from '../scripts/dev-pdf.mjs';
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
      // Concrete and millimetre-paper textures are embedded (B-072).
      expect(pdf.match(/\/Subtype\s*\/Image/g)?.length ?? 0).toBeGreaterThanOrEqual(2);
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

test('recipe page: PDF section sits between schedule and FAQ with a loading preview', async ({
  page,
}) => {
  const slug = slugs[0];
  await page.goto(`${basePath()}rezepte/${slug}/`);
  const link = page.locator('a', { hasText: 'PDF laden' });
  await expect(link).toHaveCount(1);
  await expect(link).toHaveAttribute('href', `${basePath()}pdf/${slug}.pdf`);
  await expect(link).toHaveAttribute('download', '');
  await expect(page.locator('.recipe-pdf__meta')).toHaveText(/^a4 · 1 seite · \d+ kb$/);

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
    .toBe(PDF_PREVIEW.width);
});

test.describe('PDF dev fallbacks', () => {
  test('size label never shows the build marker in dev', () => {
    expect(pdfMetaText(true)).toBe('a4 · 1 seite');
    expect(pdfMetaText(false)).toBe(`a4 · 1 seite · ${PDF_SIZE_MARKER}`);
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

test.describe('dev PDF route (B-072)', () => {
  test('renderPrintAssets of the dev integration yields a one-page PDF with textures', async ({
    page,
    context,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'fixed A4 layout, runs once');
    const { default: sharp } = await import('sharp');
    const failed: string[] = [];
    page.on('response', (response) => {
      if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`);
    });
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.goto(`${basePath()}pdf/br-01-weizenbrot/`, { waitUntil: 'networkidle' });
    const { pdf, preview } = await renderPrintAssets(page, context, sharp);
    expect(failed).toEqual([]);
    const text = pdf.toString('latin1');
    expect(text.startsWith('%PDF')).toBe(true);
    expect(text.match(/\/Type\s*\/Page(?![A-Za-z])/g)).toHaveLength(1);
    expect(text.match(/\/Subtype\s*\/Image/g)?.length ?? 0).toBeGreaterThanOrEqual(2);
    expect((await sharp(preview).metadata()).width).toBe(PREVIEW_WIDTH);
  });
});

test.describe('PDF sheet content is derived from the recipe (B-072)', () => {
  test('BR-01 print page lists steps per daypart and a tip, without TODO lines', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'fixed A4 layout, runs once');
    await page.goto(`${basePath()}pdf/br-01-weizenbrot/`);
    const notes = page.locator('.notes');
    await expect(notes).not.toContainText('TODO');
    await expect(page.locator('.underline')).toHaveText([
      'vorabend',
      'morgens',
      'mittags',
      'nachmittags',
      'abends',
      'tag 2',
    ]);
    await expect(page.locator('.ring')).toHaveCount(1);
    await expect(page.locator('.tip')).toContainText('tipp: ');
  });
});

// B-075: the PDF section is a section of its own after the Beispiel-Zeitplan.
test('recipe page: PDF section layout, preview ratio, one-line button, real file size', async ({
  page,
}, testInfo) => {
  const slug = slugs[0];
  const mobile = testInfo.project.name.startsWith('mobile');
  await page.goto(`${basePath()}rezepte/${slug}/`);
  const section = page.locator('section.recipe-pdf');
  await expect(
    section.getByRole('heading', { name: 'Rezept zum Mitnehmen', level: 2 }),
  ).toHaveCount(1);
  // Exactly one PDF entry point (button); the preview link is aria-hidden.
  await expect(page.locator('a', { hasText: 'Rezept als PDF' })).toHaveCount(0);
  const after = await page.evaluate(
    () =>
      !!(
        document
          .querySelector('#zeitplan')!
          .closest('section')!
          .compareDocumentPosition(document.querySelector('section.recipe-pdf')!) &
        Node.DOCUMENT_POSITION_FOLLOWING
      ),
  );
  expect(after).toBe(true);

  const img = page.locator('.recipe-pdf__img');
  await img.scrollIntoViewIfNeeded();
  await expect
    .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth))
    .toBe(PDF_PREVIEW.width);
  const natural = await img.evaluate((el: HTMLImageElement) => el.naturalHeight / el.naturalWidth);
  expect(Math.abs(natural / (297 / 210) - 1)).toBeLessThan(0.02);
  const box = await page.locator('.recipe-pdf__sheet').evaluate((el) => {
    const rect = el.getBoundingClientRect();
    const sectionRect = el.closest('section')!.getBoundingClientRect();
    return { width: rect.width, section: sectionRect.width };
  });
  if (!mobile) expect(box.width / box.section).toBeGreaterThan(0.38);
  const angle = await page.locator('.recipe-pdf__sheet').evaluate((el) => {
    const m = new DOMMatrix(getComputedStyle(el).transform);
    return (Math.atan2(m.b, m.a) * 180) / Math.PI;
  });
  if (mobile) {
    expect(angle).toBeLessThan(0);
    expect(angle).toBeGreaterThanOrEqual(-2.01);
  } else {
    expect(angle).toBeCloseTo(-3, 1);
  }

  const button = section.locator('a.button');
  await expect(button).toHaveText('PDF laden');
  const metrics = await button.evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      whiteSpace: style.whiteSpace,
      height: el.getBoundingClientRect().height,
      fontSize: parseFloat(style.fontSize),
      width: el.getBoundingClientRect().width,
      parent: el.parentElement!.getBoundingClientRect().width,
    };
  });
  expect(metrics.whiteSpace).toBe('nowrap');
  expect(metrics.height).toBeGreaterThanOrEqual(44);
  expect(metrics.height).toBeLessThan(metrics.fontSize * 3);
  // Full width minus the 2 x 10px room for the viewfinder corners.
  if (mobile) expect(metrics.width).toBeGreaterThanOrEqual(metrics.parent - 21);

  const kb = Number(
    (await page.locator('.recipe-pdf__meta').textContent())!.match(/(\d+) kb$/)![1],
  );
  const bytes = statSync(join('dist', 'pdf', `${slug}.pdf`)).size;
  expect(kb).toBe(Math.max(1, Math.round(bytes / 1024)));
});
