// Night round N8: the picture "heute" of N8-04. Page one of the real recipe
// page as a browser lays it out for print today (A4 at 96 dpi, print media,
// with the backgrounds a browser prints when "Hintergrundgrafiken" is on).
// Chrome prints the page on nine sheets of A4. Run in a build copy after
// `npm run build`:  node src/aesthetik/nacht/equipment/make-print-today.mjs
// Rerun when the recipe page changes.
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { CHROMIUM_ARGS, ORIGIN, serveDist } from '../../../../scripts/serve-dist.mjs';

const A4 = { width: 794, height: 1123 };
const out = fileURLToPath(new URL('./assets/print-heute.jpg', import.meta.url));

const browser = await chromium.launch({ args: CHROMIUM_ARGS });
const context = await browser.newContext({ viewport: A4, reducedMotion: 'reduce' });
await serveDist(context, { distDir: 'dist' });
const page = await context.newPage();
await page.goto(`${ORIGIN}/rezepte/br-01-weizenbrot/`, { waitUntil: 'load' });
await page.emulateMedia({ media: 'print' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);
const sheets = await page.evaluate(
  (height) => Math.ceil(document.documentElement.scrollHeight / height),
  A4.height,
);
await page.screenshot({ path: out, type: 'jpeg', quality: 74, clip: { x: 0, y: 0, ...A4 } });
console.log(`print-heute.jpg written; the page is ${sheets} sheets long at this width`);
await browser.close();
