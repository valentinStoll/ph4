// Runs after `astro build`: renders the pages under dist/og/ and writes
//   dist/og/<slug>.png       link previews, 1200 x 630 (SPEC §10)
//   dist/favicon.ico         16/32/48 (PNG-compressed entries)
//   dist/favicon.svg         stencil mark with the font embedded
//   dist/apple-touch-icon.png (180) and dist/icon-512.png
// Like scripts/build-pdfs.mjs, the built site is served to Chromium through
// request interception (scripts/serve-dist.mjs); no HTTP server.
// Fails (exit 1) when a card is missing or its text overflows the layout.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(PROJECT_ROOT, '.playwright-browsers');

const { chromium } = await import('@playwright/test');
const { default: sharp } = await import('sharp');
const { CHROMIUM_ARGS, ORIGIN, basePath, serveDist } = await import('./serve-dist.mjs');

const DIST = join(PROJECT_ROOT, 'dist');
const OG_DIR = join(DIST, 'og');
const OG_SIZE = { width: 1200, height: 630 };
const ICON_SIZE = { width: 512, height: 512 };
const ICO_SIZES = [16, 32, 48];
const CONCRETE = '#b7b5b0';
const SPRITE_FILE = join(PROJECT_ROOT, 'public/assets/stipple-sprite.png');
const INK = '#111111';
const FONT_FILE = join(
  PROJECT_ROOT,
  'node_modules/@fontsource/big-shoulders-stencil-display/files/big-shoulders-stencil-display-latin-900-normal.woff2',
);

const slugs = readdirSync(OG_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
if (!slugs.includes('icon') || !slugs.includes('default')) {
  console.error('build-icons: dist/og/ lacks the icon or default page; did astro build run?');
  process.exit(1);
}

/** Opens one og page in a fresh browser (single-process Chromium dies with its context). */
async function withPage(slug, viewport, work) {
  const browser = await chromium.launch({ args: CHROMIUM_ARGS });
  try {
    const context = await browser.newContext({ baseURL: ORIGIN, viewport, deviceScaleFactor: 1 });
    await serveDist(context);
    const page = await context.newPage();
    await page.goto(`${basePath()}og/${slug}/`, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    return await work(page);
  } finally {
    await browser.close();
  }
}

/** ICO container with PNG-compressed entries. */
function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(entries.length, 4);
  let offset = 6 + 16 * entries.length;
  const directory = entries.map(({ size, png }) => {
    const entry = Buffer.alloc(16);
    entry[0] = size;
    entry[1] = size;
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });
  return Buffer.concat([header, ...directory, ...entries.map(({ png }) => png)]);
}

/** Last frame of the stipple sprite (12 stacked frames) as a small palette PNG. */
async function loafFrame() {
  const sprite = sharp(SPRITE_FILE);
  const { width, height } = await sprite.metadata();
  const frame = Math.round(height / 12);
  return sprite
    .extract({ left: 0, top: height - frame, width, height: frame })
    .resize(160)
    .png({ palette: true, colors: 16 })
    .toBuffer();
}

/** Square SVG (variant i of the mockup): concrete tone, faded loaf, stencil mark; font and loaf embedded. */
async function buildSvg() {
  const font = readFileSync(FONT_FILE).toString('base64');
  const loaf = (await loafFrame()).toString('base64');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
<title>pH4</title>
<style>@font-face{font-family:'pH4 Stencil';src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:900}</style>
<rect width="64" height="64" fill="${CONCRETE}"/>
<image x="3.84" y="14.08" width="56.32" height="36.36" opacity="0.45" style="mix-blend-mode:multiply" href="data:image/png;base64,${loaf}"/>
<text x="32" y="44.5" text-anchor="middle" font-family="'pH4 Stencil','Big Shoulders Stencil Display',Impact,sans-serif" font-weight="900" font-size="35.8" letter-spacing="-0.7" fill="${INK}">PH4</text>
</svg>
`;
}

const failures = [];

for (const slug of slugs.filter((name) => name !== 'icon')) {
  try {
    await withPage(slug, OG_SIZE, async (page) => {
      const overflow = await page.evaluate(() => {
        const title = document.querySelector('[data-og-title]');
        const meta = document.querySelector('[data-og-meta]');
        if (!title || !meta) return 'card elements not found';
        if (title.scrollWidth > title.clientWidth)
          return `title wider than its column (${title.scrollWidth} > ${title.clientWidth})`;
        const titleBox = title.getBoundingClientRect();
        const metaBox = meta.getBoundingClientRect();
        const loafBox = document.querySelector('.og__loaf')?.getBoundingClientRect();
        if (titleBox.bottom > metaBox.top - 16) return 'title runs into the meta line';
        // Measure the text itself: an unbreakable string overflows the element box.
        const range = document.createRange();
        range.selectNodeContents(meta);
        const textRight = Math.max(metaBox.right, range.getBoundingClientRect().right);
        if (meta.scrollWidth > meta.clientWidth)
          return `meta line wider than its column (${meta.scrollWidth} > ${meta.clientWidth})`;
        // Visible loaf area starts at its left edge; keep the meta clear of it.
        if (loafBox && textRight > loafBox.left - 24) return 'meta line reaches the loaf';
        return '';
      });
      if (overflow) throw new Error(overflow);
      writeFileSync(join(OG_DIR, `${slug}.png`), await page.screenshot({ type: 'png' }));
    });
    console.log(`build-icons: og/${slug}.png`);
  } catch (error) {
    failures.push(`${slug}: ${error instanceof Error ? error.message : error}`);
  }
}

try {
  const artwork = await withPage('icon', ICON_SIZE, (page) => page.screenshot({ type: 'png' }));
  const resized = (size) =>
    sharp(artwork).resize(size, size, { kernel: 'lanczos3' }).png().toBuffer();
  const ico = await Promise.all(
    ICO_SIZES.map(async (size) => ({ size, png: await resized(size) })),
  );
  writeFileSync(join(DIST, 'favicon.ico'), buildIco(ico));
  writeFileSync(join(DIST, 'apple-touch-icon.png'), await resized(180));
  writeFileSync(join(DIST, 'icon-512.png'), artwork);
  writeFileSync(join(DIST, 'favicon.svg'), await buildSvg());
  console.log('build-icons: favicon.ico, favicon.svg, apple-touch-icon.png, icon-512.png');
} catch (error) {
  failures.push(`icon: ${error instanceof Error ? error.message : error}`);
}

if (failures.length > 0) {
  console.error(`build-icons failed:\n  ${failures.join('\n  ')}`);
  process.exit(1);
}
