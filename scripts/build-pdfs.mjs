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
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { FONT_FACES } from './font-check.mjs';
import { DIST, PROJECT_ROOT, reportFailures, withDistPage } from './render-dist.mjs';

const { default: sharp } = await import('sharp');

const PDF_DIR = join(DIST, 'pdf');
/** A4 at 96 dpi; the print page is laid out at exactly this size. */
const PAGE = { width: 794, height: 1123 };
/** Placeholder in the recipe page that receives the PDF file size. */
const SIZE_MARKER = '__PDF_SIZE__';
/** Print-only concrete texture for the sidebar (the web one is 2048 px, ~540 kb in a PDF). */
const CONCRETE_SOURCE = join(PROJECT_ROOT, 'public/assets/concrete-a.jpg');
const CONCRETE_PRINT = { file: join(PDF_DIR, 'concrete-print.jpg'), size: 1024, quality: 70 };
const PRINT_FONTS = [
  FONT_FACES.stencil,
  FONT_FACES.display,
  FONT_FACES.body,
  FONT_FACES.mono,
  FONT_FACES.hand,
  FONT_FACES.pdfHand,
];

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

/** Preview width from the <img> of the built recipe page (PDF_PREVIEW in src/config.ts). */
function previewWidth(recipeHtml) {
  const tag = recipeHtml.match(/<img[^>]*class="[^"]*recipe-pdf__img[^"]*"[^>]*>/)?.[0];
  const width = Number(tag?.match(/\swidth="(\d+)"/)?.[1]);
  if (!width) throw new Error('preview <img> with a width attribute not found on the recipe page');
  return width;
}

/**
 * Reports content that `.sheet-a4 { overflow: hidden }` would clip silently:
 * the notes column, any sidebar child below the sheet bottom, and the notes
 * text running into the absolutely positioned signature. Returns '' when fine.
 */
function findOverflow() {
  const sheet = document.querySelector('[data-pdf-sheet]');
  const side = sheet?.querySelector('.side');
  const notes = sheet?.querySelector('.notes');
  const signature = sheet?.querySelector('.signature');
  if (!sheet || !side || !notes || !signature) return 'print sheet not found';
  const sheetBottom = sheet.getBoundingClientRect().bottom;
  const problems = [];
  if (notes.scrollHeight > notes.clientHeight)
    problems.push(`notes overflow by ${notes.scrollHeight - notes.clientHeight}px`);
  if (side.scrollHeight > side.clientHeight)
    problems.push(`sidebar overflows by ${side.scrollHeight - side.clientHeight}px`);
  for (const child of side.children) {
    const bottom = child.getBoundingClientRect().bottom;
    if (bottom > sheetBottom) {
      problems.push(
        `sidebar .${child.className.split(' ')[0] || child.tagName} ends ${Math.round(bottom - sheetBottom)}px below the sheet`,
      );
    }
  }
  const signatureTop = signature.getBoundingClientRect().top;
  const lastBottom = Math.max(
    ...[...notes.children]
      .filter((child) => child !== signature)
      .map((child) => child.getBoundingClientRect().bottom),
  );
  if (lastBottom > signatureTop)
    problems.push(`notes run ${Math.round(lastBottom - signatureTop)}px into the signature`);
  return problems.join('; ');
}

const recipeSlugs = listDirs(join(DIST, 'rezepte'));
const printSlugs = listDirs(PDF_DIR);
const missing = recipeSlugs.filter((slug) => !printSlugs.includes(slug));
if (recipeSlugs.length === 0 || missing.length > 0) {
  console.error(`build-pdfs: no print page for recipes: ${missing.join(', ') || '(no recipes)'}`);
  process.exit(1);
}

// Smaller sidebar texture for the PDFs only; the print page links to this file.
mkdirSync(PDF_DIR, { recursive: true });
await sharp(CONCRETE_SOURCE)
  .resize(CONCRETE_PRINT.size, CONCRETE_PRINT.size)
  .jpeg({ quality: CONCRETE_PRINT.quality, mozjpeg: true })
  .toFile(CONCRETE_PRINT.file);

const failures = [];
for (const slug of printSlugs) {
  try {
    await withDistPage(
      { path: `pdf/${slug}/`, viewport: PAGE, deviceScaleFactor: 2, fonts: PRINT_FONTS },
      async ({ page, context }) => {
        const overflow = await page.evaluate(findOverflow);
        if (overflow) throw new Error(`sheet content does not fit A4: ${overflow}`);

        const recipePage = join(DIST, 'rezepte', slug, 'index.html');
        const recipeHtml = readFileSync(recipePage, 'utf8');
        if (!recipeHtml.includes(SIZE_MARKER)) {
          throw new Error(
            `${SIZE_MARKER} not found in the recipe page (already filled or removed?)`,
          );
        }
        const width = previewWidth(recipeHtml);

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
          .resize({ width })
          .webp({ quality: 82 })
          .toFile(join(PDF_DIR, `${slug}-preview.webp`));

        // Fill the file size into the recipe page ("pdf · 240 kb").
        const kb = Math.max(1, Math.round(statSync(pdfFile).size / 1024));
        writeFileSync(recipePage, recipeHtml.replaceAll(SIZE_MARKER, `${kb} kb`));
        console.log(`build-pdfs: ${slug}.pdf (${kb} kb, 1 page) + preview`);
      },
    );
  } catch (error) {
    failures.push(`${slug}: ${error instanceof Error ? error.message : error}`);
  }
}

reportFailures('build-pdfs', failures);
