// Runs after `astro build`: renders every print page dist/pdf/<slug>/ to
// dist/pdf/<slug>.pdf (A4, one page) and a first-page preview image
// dist/pdf/<slug>-preview.webp, then fills the file size into the recipe page.
//
// No server: the built site is served to Chromium through request
// interception (scripts/serve-dist.mjs), like the tests. The preview is a
// screenshot of the very print page the PDF is rendered from (rendering the
// PDF itself to an image would need an extra rasteriser).
// Fails (exit 1) when a recipe has no PDF, a PDF has not exactly one page, or
// the sheet content overflows the A4 page.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(PROJECT_ROOT, '.playwright-browsers');

const { chromium } = await import('@playwright/test');
const { default: sharp } = await import('sharp');
const { CHROMIUM_ARGS, ORIGIN, basePath, serveDist } = await import('./serve-dist.mjs');

const DIST = join(PROJECT_ROOT, 'dist');
const PDF_DIR = join(DIST, 'pdf');
/** A4 at 96 dpi; the print page is laid out at exactly this size. */
const PAGE = { width: 794, height: 1123 };
/** Preview width in px; must match PDF_PREVIEW in src/config.ts. */
const PREVIEW_WIDTH = 480;
/** Placeholder in the recipe page that receives the PDF file size. */
const SIZE_MARKER = '__PDF_SIZE__';

function listDirs(dir) {
  return existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
    : [];
}

/** Counts page objects (`/Type /Page`, not `/Pages`) of an uncompressed page tree. */
function countPdfPages(buffer) {
  return (buffer.toString('latin1').match(/\/Type\s*\/Page(?![A-Za-z])/g) ?? []).length;
}

const recipeSlugs = listDirs(join(DIST, 'rezepte'));
const printSlugs = listDirs(PDF_DIR);
const missing = recipeSlugs.filter((slug) => !printSlugs.includes(slug));
if (recipeSlugs.length === 0 || missing.length > 0) {
  console.error(`build-pdfs: no print page for recipes: ${missing.join(', ') || '(no recipes)'}`);
  process.exit(1);
}

const failures = [];
for (const slug of printSlugs) {
  // One browser per page: a single-process browser dies with its context.
  const browser = await chromium.launch({ args: CHROMIUM_ARGS });
  try {
    const context = await browser.newContext({
      baseURL: ORIGIN,
      viewport: PAGE,
      deviceScaleFactor: 2,
    });
    await serveDist(context);
    const page = await context.newPage();
    await page.goto(`${basePath()}pdf/${slug}/`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);

    const overflow = await page.evaluate(() => {
      const sheet = document.querySelector('[data-pdf-sheet]');
      const notes = sheet?.querySelector('.notes');
      return notes ? notes.scrollHeight - notes.clientHeight : -1;
    });
    if (overflow !== 0) {
      throw new Error(
        overflow < 0 ? 'print sheet not found' : `sheet content overflows A4 by ${overflow}px`,
      );
    }

    const pdfFile = join(PDF_DIR, `${slug}.pdf`);
    // CDP directly with base64 transfer: page.pdf() reads a stream (IO.read),
    // which fails in the sandboxed single-process Chromium.
    const session = await context.newCDPSession(page);
    const { data } = await session.send('Page.printToPDF', {
      printBackground: true,
      preferCSSPageSize: true,
      transferMode: 'ReturnAsBase64',
    });
    writeFileSync(pdfFile, Buffer.from(data, 'base64'));
    const pages = countPdfPages(readFileSync(pdfFile));
    if (pages !== 1) throw new Error(`PDF has ${pages} pages, expected 1`);

    const screenshot = await page.screenshot({ type: 'png' });
    await sharp(screenshot)
      .resize({ width: PREVIEW_WIDTH })
      .webp({ quality: 82 })
      .toFile(join(PDF_DIR, `${slug}-preview.webp`));

    // Fill the file size into the recipe page ("pdf · 240 kb").
    const recipePage = join(DIST, 'rezepte', slug, 'index.html');
    const kb = Math.max(1, Math.round(statSync(pdfFile).size / 1024));
    writeFileSync(recipePage, readFileSync(recipePage, 'utf8').replaceAll(SIZE_MARKER, `${kb} kb`));
    console.log(`build-pdfs: ${slug}.pdf (${kb} kb, 1 page) + preview`);
  } catch (error) {
    failures.push(`${slug}: ${error instanceof Error ? error.message : error}`);
  } finally {
    await browser.close();
  }
}

if (failures.length > 0) {
  console.error(`build-pdfs failed:\n  ${failures.join('\n  ')}`);
  process.exit(1);
}
