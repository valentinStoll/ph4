// Runs after `astro build`: renders every print page dist/pdf/<sheet>/ (one
// per recipe plan × amount factor, and per flour variant for recipes with
// several, see src/lib/pdfAssets.ts) to
// dist/pdf/<sheet>.pdf (A4, one page). The default sheet of a recipe (its
// name is the recipe slug) also gives the first-page preview image
// dist/pdf/<slug>-preview.webp (pdfPreviewName in src/lib/pdfAssets.ts).
//
// No server: the built site is served to Chromium through request
// interception (scripts/serve-dist.mjs), like the tests. Previews therefore
// always come from the production build and never show the Astro dev toolbar
// (B-077). The preview is a screenshot of the very print page the PDF is
// rendered from (rendering the PDF itself to an image would need an extra
// rasteriser).
// Fails (exit 1) when a recipe has no PDF, a PDF has not exactly one page, or
// the sheet content overflows the A4 page.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { FONT_FACES } from './font-check.mjs';
import { DIST, reportFailures, withDistPage } from './render-dist.mjs';

const { default: sharp } = await import('sharp');

const PDF_DIR = join(DIST, 'pdf');
/** A4 at 96 dpi; the print page is laid out at exactly this size. */
const PAGE = { width: 794, height: 1123 };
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
const printSheets = listDirs(PDF_DIR);
const missing = recipeSlugs.filter((slug) => !printSheets.includes(slug));
if (recipeSlugs.length === 0 || missing.length > 0) {
  console.error(`build-pdfs: no print page for recipes: ${missing.join(', ') || '(no recipes)'}`);
  process.exit(1);
}

const failures = [];
const startedAt = Date.now();
let totalBytes = 0;
for (const sheet of printSheets) {
  try {
    await withDistPage(
      { path: `pdf/${sheet}/`, viewport: PAGE, deviceScaleFactor: 2, fonts: PRINT_FONTS },
      async ({ page, context }) => {
        const overflow = await page.evaluate(findOverflow);
        if (overflow) throw new Error(`sheet content does not fit A4: ${overflow}`);

        const pdfFile = join(PDF_DIR, `${sheet}.pdf`);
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
        // Both textures (concrete sidebar, millimetre paper) are embedded images.
        const images = (
          readFileSync(pdfFile)
            .toString('latin1')
            .match(/\/Subtype\s*\/Image/g) ?? []
        ).length;
        if (images < 2) throw new Error(`PDF embeds ${images} images, background textures missing`);

        const bytes = statSync(pdfFile).size;
        totalBytes += bytes;
        const isDefaultSheet = recipeSlugs.includes(sheet);
        if (isDefaultSheet) {
          const recipeHtml = readFileSync(join(DIST, 'rezepte', sheet, 'index.html'), 'utf8');
          const screenshot = await page.screenshot({ type: 'png' });
          await sharp(screenshot)
            .resize({ width: previewWidth(recipeHtml) })
            .webp({ quality: 82 })
            .toFile(join(PDF_DIR, `${sheet}-preview.webp`));
        }
        const kb = Math.max(1, Math.round(bytes / 1024));
        console.log(
          `build-pdfs: ${sheet}.pdf (${kb} kb, 1 page)${isDefaultSheet ? ' + preview' : ''}`,
        );
      },
    );
  } catch (error) {
    failures.push(`${sheet}: ${error instanceof Error ? error.message : error}`);
  }
}

console.log(
  `build-pdfs: ${printSheets.length} PDFs, ${(totalBytes / 1024 / 1024).toFixed(1)} MB, ${Math.round((Date.now() - startedAt) / 1000)} s`,
);
reportFailures('build-pdfs', failures);
