// Dev-only Astro integration: `astro dev` has no build step, so the files
// that scripts/build-pdfs.mjs writes (dist/pdf/<sheet>.pdf for every plan ×
// amount factor, <slug>-preview.webp) do not exist. This middleware renders
// them on demand, under the same names, from the running dev server's print
// page /pdf/<sheet>/ with Playwright and caches them for a minute. The dev
// server injects the Astro dev toolbar into every page; it is removed before
// printing, so neither the PDF nor the preview shows it (B-077). The sheet
// (src/components/pdf/DrawingSheet.astro) is white paper without textures.
// Fallbacks when Chromium is unavailable: the PDF URL redirects to the print
// page (which opens fine in the browser), the preview is a plain SVG frame.
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PAGE = { width: 794, height: 1123 };
/** Same as PDF_PREVIEW.width in src/config.ts (tests/pdf.spec.ts checks they match). */
export const PREVIEW_WIDTH = 794;
const CACHE_MS = 60_000;
const ROOT = fileURLToPath(new URL('..', import.meta.url));

/** Dev-only UI that the dev server injects into pages; never part of a PDF or preview. */
export const DEV_UI_SELECTOR = 'astro-dev-toolbar';

/**
 * Matches `<base>pdf/<sheet>.pdf` or `<base>pdf/<slug>-preview.webp` (names
 * from src/lib/pdfAssets.ts); null otherwise.
 */
export function matchPdfAsset(pathname, base) {
  const prefix = base.endsWith('/') ? base : `${base}/`;
  if (!pathname.startsWith(`${prefix}pdf/`)) return null;
  const match = pathname.slice(prefix.length).match(/^pdf\/([a-z0-9-]+?)(-preview\.webp|\.pdf)$/);
  if (!match) return null;
  return { sheet: match[1], kind: match[2] === '.pdf' ? 'pdf' : 'preview' };
}

function placeholderSvg() {
  const width = PREVIEW_WIDTH;
  const height = Math.round((width * PAGE.height) / PAGE.width);
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">` +
    `<rect width="100%" height="100%" fill="#ece6d8"/><rect x="8" y="8" width="${width - 16}" height="${height - 16}" fill="none" stroke="#1a1a1a" stroke-width="2"/>` +
    `<text x="50%" y="50%" text-anchor="middle" font-family="monospace" font-size="16" fill="#1a1a1a">pdf-vorschau (nur im Build)</text></svg>`
  );
}

/**
 * Removes the dev toolbar from the page and keeps it hidden should the dev
 * client add it again.
 * @param {import('@playwright/test').Page} page
 */
export async function hideDevUi(page) {
  await page.addStyleTag({ content: `${DEV_UI_SELECTOR} { display: none !important; }` });
  await page.evaluate((selector) => {
    document.querySelectorAll(selector).forEach((element) => element.remove());
  }, DEV_UI_SELECTOR);
}

/**
 * Renders the open print page (794 x 1123 viewport) to the PDF and the preview
 * image, once the sheet is fitted (`data-sheet-fitted`, src/pages/pdf/[sheet].astro).
 * Same CDP call as scripts/build-pdfs.mjs: `printBackground` keeps the ink
 * fields, and page.pdf() fails in the sandboxed Chromium.
 * @param {import('@playwright/test').Page} page
 * @param {import('@playwright/test').BrowserContext} context
 * @param {(input: Buffer) => import('sharp').Sharp} sharp
 */
export async function renderPrintAssets(page, context, sharp) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector('[data-sheet-fitted]', { state: 'attached' });
  await hideDevUi(page);
  const session = await context.newCDPSession(page);
  const { data } = await session.send('Page.printToPDF', {
    printBackground: true,
    preferCSSPageSize: true,
    transferMode: 'ReturnAsBase64',
  });
  const png = await page.screenshot({ type: 'png' });
  const preview = await sharp(png)
    .resize({ width: PREVIEW_WIDTH })
    .webp({ quality: 82 })
    .toBuffer();
  return { pdf: Buffer.from(data, 'base64'), preview };
}

export default function devPdf() {
  let base = '/';
  const cache = new Map();

  async function render(sheet, origin) {
    const hit = cache.get(sheet);
    if (hit && Date.now() - hit.at < CACHE_MS) return hit.files;
    const files = (async () => {
      process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(ROOT, '.playwright-browsers');
      const { chromium } = await import('@playwright/test');
      const { default: sharp } = await import('sharp');
      const browser = await chromium.launch();
      try {
        const context = await browser.newContext({ viewport: PAGE, deviceScaleFactor: 2 });
        const page = await context.newPage();
        const response = await page.goto(`${origin}${base}pdf/${sheet}/`, {
          waitUntil: 'networkidle',
        });
        // Unknown slugs hit the 404 page: never serve that as a PDF.
        if (!response?.ok())
          throw new Error(`print page /pdf/${sheet}/ answered ${response?.status()}`);
        return await renderPrintAssets(page, context, sharp);
      } finally {
        await browser.close();
      }
    })();
    cache.set(sheet, { at: Date.now(), files });
    files.catch(() => cache.delete(sheet));
    return files;
  }

  return {
    name: 'ph4-dev-pdf',
    hooks: {
      'astro:config:setup': ({ config }) => {
        base = config.base;
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use(async (req, res, next) => {
          const url = new URL(req.url ?? '/', 'http://localhost');
          const asset = matchPdfAsset(url.pathname, base);
          if (!asset) return next();
          try {
            const address = server.httpServer?.address();
            if (!address || typeof address === 'string')
              throw new Error('dev server address unknown');
            const files = await render(asset.sheet, `http://localhost:${address.port}`);
            const isPdf = asset.kind === 'pdf';
            res.setHeader('Content-Type', isPdf ? 'application/pdf' : 'image/webp');
            res.end(isPdf ? files.pdf : files.preview);
          } catch (error) {
            console.warn(
              `[ph4-dev-pdf] ${asset.sheet}: ${error instanceof Error ? error.message : error}`,
            );
            if (asset.kind === 'pdf') {
              res.statusCode = 302;
              res.setHeader('Location', `${base}pdf/${asset.sheet}/`);
              res.end();
            } else {
              res.setHeader('Content-Type', 'image/svg+xml');
              res.end(placeholderSvg());
            }
          }
        });
      },
    },
  };
}
