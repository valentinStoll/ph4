// Renders a postal address into the image the Impressum shows instead of text
// (Valentin, 2026-12-22: "die Adresse als Bild statt als Text").
//
//   npm run impressum:anschrift -- "Vorname Nachname" "Straße 1" "12345 Ort"
//
// Each argument is one line. The lines are set in the site's body type
// (Schibsted Grotesk 400, 19px, line height 1.45, ink #0a0a0a) on a
// transparent background at 2x, and written to src/assets/imprint/anschrift.png
// (or the file named by --out). Then set IMPRINT_ADDRESS_IMAGE in
// src/config.ts to the file name and commit both. Nothing is sent anywhere:
// Chromium renders a local page and the address only ends up in the PNG.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { CHROMIUM_ARGS, PROJECT_ROOT } from './serve-dist.mjs';

process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(PROJECT_ROOT, '.playwright-browsers');
const { chromium } = await import('@playwright/test');

const args = process.argv.slice(2);
const outIndex = args.indexOf('--out');
const out =
  outIndex >= 0
    ? join(PROJECT_ROOT, args.splice(outIndex, 2)[1])
    : join(PROJECT_ROOT, 'src/assets/imprint/anschrift.png');
const lines = args.map((line) => line.trim()).filter(Boolean);

if (lines.length === 0) {
  console.error('Usage: npm run impressum:anschrift -- "Line 1" "Line 2" [...] [--out path.png]');
  process.exit(1);
}

const require = createRequire(import.meta.url);
const fontFile = (subset) =>
  pathToFileURL(
    require.resolve(
      `@fontsource/schibsted-grotesk/files/schibsted-grotesk-${subset}-400-normal.woff2`,
    ),
  ).href;
const escapeHtml = (text) =>
  text.replace(
    /[&<>"]/g,
    (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char],
  );

// Same faces and unicode ranges as @fontsource (latin first, latin-ext for the rest).
const html = `<!doctype html><meta charset="utf-8"><style>
  @font-face { font-family: Body; src: url('${fontFile('latin')}') format('woff2');
    unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }
  @font-face { font-family: Body; src: url('${fontFile('latin-ext')}') format('woff2');
    unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF; }
  html, body { margin: 0; background: transparent; }
  #address { display: inline-block; padding: 2px 1px; font: 400 19px/1.45 Body; color: #0a0a0a;
    white-space: pre; font-kerning: normal; }
</style><div id="address">${lines.map(escapeHtml).join('<br>')}</div>`;

const workDir = mkdtempSync(join(tmpdir(), 'ph4-imprint-'));
const browser = await chromium.launch({ args: CHROMIUM_ARGS });
try {
  const page = await browser.newPage({
    deviceScaleFactor: 2,
    viewport: { width: 1200, height: 600 },
  });
  // A file page (not setContent) so Chromium may load the font files next to it.
  const htmlFile = join(workDir, 'address.html');
  writeFileSync(htmlFile, html);
  await page.goto(pathToFileURL(htmlFile).href);
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() => document.fonts.check('19px Body'));
  if (!loaded) throw new Error('Schibsted Grotesk did not load; is node_modules installed?');
  mkdirSync(dirname(out), { recursive: true });
  await page.locator('#address').screenshot({ path: out, omitBackground: true });
  const size = await page.locator('#address').boundingBox();
  console.log(
    `Wrote ${out} (${Math.round(size.width)} x ${Math.round(size.height)} CSS px at 2x).`,
  );
  console.log(`Next: set IMPRINT_ADDRESS_IMAGE = '${out.split('/').pop()}' in src/config.ts.`);
} finally {
  await browser.close();
  rmSync(workDir, { recursive: true, force: true });
}
