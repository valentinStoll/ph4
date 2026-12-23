// Width matrix: shoots every live page at many widths, for the responsive
// pass (night task H, 2026-12-23) and later checks of in-between widths.
// Usage: node scripts/shoot-widths.mjs <out-dir> [--routes=/,/x/] [--sizes=360x780,1280x800] [--first-only] [--dist=dist]
// Output: <out-dir>/<page>/<W>x<H>[-touch].png (full page, reduced motion =
// final stills) and <W>x<H>[-touch]-first.png (first screen, normal motion).
// Recipes with a second plan also get <page>-plan2/. Phones on their side
// open a recipe as the bake mode, so those shots show the bake mode.
import { mkdirSync } from 'node:fs';
import { isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(PROJECT_ROOT, '.playwright-browsers');

const { chromium, devices } = await import('@playwright/test');
const { CHROMIUM_ARGS, ORIGIN, basePath, serveDist, discoverRoutes, routeSlug } =
  await import('./serve-dist.mjs');

/** Upright sizes; widths up to 767 px run as touch phones. */
export const UPRIGHT_SIZES = [
  [360, 780],
  [375, 812],
  [390, 844],
  [414, 896],
  [430, 900],
  [480, 854],
  [540, 800],
  [600, 860],
  [640, 800],
  [700, 800],
  [767, 900],
  [768, 900],
  [800, 800],
  [900, 800],
  [1000, 800],
  [1024, 768],
  [1100, 800],
  [1180, 820],
  [1259, 800],
  [1260, 800],
  [1280, 800],
  [1366, 768],
  [1440, 900],
  [1512, 860],
];
/** Phones on their side and tablets: always touch. */
export const TOUCH_SIZES = [
  [667, 375],
  [844, 390],
  [932, 430],
  [768, 1024],
  [820, 1180],
  [1024, 768],
];
const PHONE_MAX_WIDTH = 767;

const args = process.argv.slice(2);
const outArg = args.find((arg) => !arg.startsWith('--'));
if (!outArg) {
  console.error(
    'Usage: node scripts/shoot-widths.mjs <out-dir> [--routes=] [--sizes=] [--first-only]',
  );
  process.exit(1);
}
const outRoot = isAbsolute(outArg) ? outArg : join(PROJECT_ROOT, outArg);
const option = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const firstOnly = args.includes('--first-only');
const distDir = option('dist') ?? 'dist';
const isLivePage = (route) => !/^\/(pdf|og|test)\//.test(route.slice(basePath().length - 1));
const routes = option('routes')
  ? option('routes')
      .split(',')
      .filter(Boolean)
      .map((route) => basePath() + route.replace(/^\/+/, ''))
  : [...discoverRoutes({ distDir }).filter(isLivePage), `${basePath()}gibt-es-nicht/`];
const upright = ([width, height]) => ({
  width,
  height,
  touch: width <= PHONE_MAX_WIDTH,
  mark: '',
});
const touch = ([width, height]) => ({ width, height, touch: true, mark: '-touch' });
/** `--sizes`: any sizes, "WxH" (a phone up to 767px wide) or "WxHt" (always touch). */
const variants = option('sizes')
  ? option('sizes')
      .split(',')
      .map((size) => {
        const [width, height] = size.replace(/t$/, '').split('x').map(Number);
        return size.endsWith('t') ? touch([width, height]) : upright([width, height]);
      })
  : [...UPRIGHT_SIZES.map(upright), ...TOUCH_SIZES.map(touch)];

const SETTLE_MS = 2200;
const SETTLE_REDUCED_MS = 350;

async function loadLazyImages(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((done) => setTimeout(done, 40));
    }
    window.scrollTo(0, 0);
    await Promise.race([
      Promise.allSettled(Array.from(document.images).map((image) => image.decode())),
      new Promise((done) => setTimeout(done, 4000)),
    ]);
  });
}

const pageName = (route) => (route.endsWith('gibt-es-nicht/') ? '404' : routeSlug(route));

let shots = 0;
const failures = [];
for (const isTouch of [false, true]) {
  for (const reduced of firstOnly ? [false] : [true, false]) {
    const group = variants.filter((variant) => variant.touch === isTouch);
    if (group.length === 0) continue;
    // One browser per context: a single-process Chromium dies with its context.
    const browser = await chromium.launch({ args: CHROMIUM_ARGS });
    try {
      const context = await browser.newContext({
        userAgent: (isTouch ? devices['Pixel 7'] : devices['Desktop Chrome']).userAgent,
        viewport: { width: group[0].width, height: group[0].height },
        deviceScaleFactor: 1,
        isMobile: isTouch,
        hasTouch: isTouch,
        reducedMotion: reduced ? 'reduce' : 'no-preference',
      });
      await serveDist(context, { distDir });
      const page = await context.newPage();
      for (const route of routes) {
        for (const { width, height, mark } of group) {
          const name = `${width}x${height}${mark}`;
          try {
            await page.setViewportSize({ width, height });
            await page.goto(ORIGIN + route, { waitUntil: 'load' });
            await page.evaluate(() => document.fonts.ready);
            const dir = join(outRoot, pageName(route));
            mkdirSync(dir, { recursive: true });
            if (reduced) {
              await loadLazyImages(page);
              await page.waitForTimeout(SETTLE_REDUCED_MS);
              await page.screenshot({ path: join(dir, `${name}.png`), fullPage: true });
              shots++;
              // Second plan, where the recipe has one and the page (not the bake mode) shows.
              const second = page
                .locator('[data-recipe-option="plan"][aria-pressed="false"]')
                .first();
              const bakeModeOpen = (await page.locator('dialog[open]').count()) > 0;
              if (!bakeModeOpen && (await second.count()) > 0 && (await second.isVisible())) {
                await second.click();
                await page.waitForTimeout(SETTLE_REDUCED_MS);
                const planDir = join(outRoot, `${pageName(route)}-plan2`);
                mkdirSync(planDir, { recursive: true });
                await page.screenshot({ path: join(planDir, `${name}.png`), fullPage: true });
                shots++;
              }
            } else {
              await page.waitForTimeout(SETTLE_MS);
              await page.screenshot({ path: join(dir, `${name}-first.png`) });
              shots++;
            }
          } catch (error) {
            failures.push(`${route} ${name}: ${error.message.split('\n')[0]}`);
          }
        }
        console.log(`${isTouch ? 'touch' : 'mouse'} ${reduced ? 'full' : 'first'} ${route}`);
      }
    } finally {
      await browser.close().catch(() => {});
    }
  }
}
console.log(`\n${shots} screenshot(s) in ${outRoot}, ${failures.length} failure(s).`);
for (const failure of failures) console.log(`  - ${failure}`);
if (failures.length) process.exitCode = 1;
