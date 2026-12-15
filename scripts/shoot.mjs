// Full-page screenshots of every built route for desktop/mobile, normal and
// reduced motion. Usage: node scripts/shoot.mjs <task-id> [--routes=/,/x/] [--include-test]
// Output: .shots/<task-id>/<viewport>[-reduced]/<route-slug>.png
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
// Must be set before Playwright loads, hence the dynamic import below.
process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(PROJECT_ROOT, '.playwright-browsers');

const { chromium } = await import('@playwright/test');
const { CHROMIUM_ARGS, ORIGIN, serveDist, discoverRoutes, routeSlug } =
  await import('./serve-dist.mjs');

const args = process.argv.slice(2);
const taskId = args.find((arg) => !arg.startsWith('--'));
if (!taskId) {
  console.error('Usage: node scripts/shoot.mjs <task-id> [--routes=/,/x/] [--include-test]');
  process.exit(1);
}
const includeTest = args.includes('--include-test');
const routesArg = args.find((arg) => arg.startsWith('--routes='));
const routes = routesArg
  ? routesArg.slice('--routes='.length).split(',').filter(Boolean)
  : discoverRoutes({ includeTest });

const VIEWPORTS = [
  { name: 'desktop', viewport: { width: 1280, height: 800 } },
  {
    name: 'mobile',
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  },
];
const SETTLE_MS = 1500;
const SETTLE_REDUCED_MS = 300;

/** Scrolls through the page so lazy images load, then returns to the top. */
async function loadLazyImages(page) {
  await page.evaluate(async () => {
    const step = window.innerHeight;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    window.scrollTo(0, 0);
    // decode() settles once the image is loaded; broken images just reject.
    await Promise.allSettled(Array.from(document.images).map((image) => image.decode()));
  });
}

// One browser per variant: in single-process mode (see CHROMIUM_ARGS) closing
// a context takes the whole browser down, so contexts are never reused.
let failures = 0;
for (const { name, ...contextOptions } of VIEWPORTS) {
  for (const reduced of [false, true]) {
    const variant = reduced ? `${name}-reduced` : name;
    const outDir = join(PROJECT_ROOT, '.shots', taskId, variant);
    mkdirSync(outDir, { recursive: true });
    const browser = await chromium.launch({ args: CHROMIUM_ARGS });
    try {
      const context = await browser.newContext({
        ...contextOptions,
        reducedMotion: reduced ? 'reduce' : 'no-preference',
      });
      await serveDist(context);
      const page = await context.newPage();
      for (const route of routes) {
        const response = await page.goto(ORIGIN + route, { waitUntil: 'load' });
        if (response?.status() !== 200) {
          failures++;
          console.warn(`warn: ${route} returned ${response?.status()}`);
        }
        await page.evaluate(() => document.fonts.ready);
        await loadLazyImages(page);
        await page.waitForTimeout(reduced ? SETTLE_REDUCED_MS : SETTLE_MS);
        const file = join(outDir, `${routeSlug(route)}.png`);
        await page.screenshot({ path: file, fullPage: true });
        console.log(`shot ${variant} ${route} -> ${file}`);
      }
    } finally {
      await browser.close();
    }
  }
}
if (failures) process.exitCode = 1;
