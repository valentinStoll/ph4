// Full-page screenshots of every built route for desktop/laptop/mobile, normal and
// reduced motion. Usage: node scripts/shoot.mjs <task-id> [--routes=/,/x/] [--include-test] [--open-nav] [--open-parts]
// Output: .shots/<task-id>/<viewport>[-reduced]/<route-slug>.png
// --open-nav also saves a viewport shot with the MorphNav panel open
// (<route-slug>-nav-open.png) on pages that have the nav.
// --open-parts also saves a viewport shot with the mobile parts sheet open
// (<route-slug>-parts-open.png) where the bottom bar is visible.
// The task folder is cleared first. Exits non-zero if any route failed.
import { mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
// Must be set before Playwright loads, hence the dynamic imports below.
process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(PROJECT_ROOT, '.playwright-browsers');

const { chromium } = await import('@playwright/test');
const { CHROMIUM_ARGS, ORIGIN, basePath, serveDist, discoverRoutes, routeSlug } =
  await import('./serve-dist.mjs');
const { VIEWPORTS } = await import('./viewports.mjs');

const USAGE =
  'Usage: node scripts/shoot.mjs <task-id> [--routes=/,/x/] [--include-test] [--open-nav] [--open-parts]';
const args = process.argv.slice(2);
const taskId = args.find((arg) => !arg.startsWith('--'));
if (!taskId) {
  console.error(USAGE);
  process.exit(1);
}
if (!/^[\w.-]+$/.test(taskId) || taskId.startsWith('..')) {
  console.error(`Invalid task id "${taskId}": use letters, digits, ".", "_" or "-".`);
  process.exit(1);
}
const includeTest = args.includes('--include-test');
const openNav = args.includes('--open-nav');
const openParts = args.includes('--open-parts');
const routesArg = args.find((arg) => arg.startsWith('--routes='));
// Explicit routes are site paths ("/", "/rezepte/x/"); prefix them with the
// base path like discovered routes.
const routes = routesArg
  ? routesArg
      .slice('--routes='.length)
      .split(',')
      .filter(Boolean)
      .map((route) => basePath() + route.replace(/^\/+/, ''))
  : discoverRoutes({ includeTest });

const SETTLE_MS = 1500;
const SETTLE_REDUCED_MS = 300;
/** MorphNav morph (.5s) plus image fade. */
const NAV_SETTLE_MS = 900;
const IMAGE_DECODE_TIMEOUT_MS = 5000;

/** Scrolls through the page so lazy images load, then returns to the top. */
async function loadLazyImages(page) {
  await page.evaluate(async (decodeTimeoutMs) => {
    const step = window.innerHeight;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
    window.scrollTo(0, 0);
    // decode() settles once the image is loaded; broken images just reject.
    // The timeout keeps an image that never settles from hanging the run.
    await Promise.race([
      Promise.allSettled(Array.from(document.images).map((image) => image.decode())),
      new Promise((resolve) => setTimeout(resolve, decodeTimeoutMs)),
    ]);
  }, IMAGE_DECODE_TIMEOUT_MS);
}

const taskDir = join(PROJECT_ROOT, '.shots', taskId);
rmSync(taskDir, { recursive: true, force: true });

// One browser per variant: in single-process mode (see CHROMIUM_ARGS) closing
// a context takes the whole browser down, so contexts are never reused.
const failures = [];
let shots = 0;
for (const [name, contextOptions] of Object.entries(VIEWPORTS)) {
  for (const reduced of [false, true]) {
    const variant = reduced ? `${name}-reduced` : name;
    const outDir = join(taskDir, variant);
    mkdirSync(outDir, { recursive: true });
    let browser;
    try {
      browser = await chromium.launch({ args: CHROMIUM_ARGS });
      const context = await browser.newContext({
        ...contextOptions,
        reducedMotion: reduced ? 'reduce' : 'no-preference',
      });
      await serveDist(context);
      const page = await context.newPage();
      for (const route of routes) {
        try {
          const response = await page.goto(ORIGIN + route, { waitUntil: 'load' });
          if (response?.status() !== 200) {
            throw new Error(`HTTP ${response?.status()}`);
          }
          await page.evaluate(() => document.fonts.ready);
          await loadLazyImages(page);
          await page.waitForTimeout(reduced ? SETTLE_REDUCED_MS : SETTLE_MS);
          const file = join(outDir, `${routeSlug(route)}.png`);
          await page.screenshot({ path: file, fullPage: true });
          shots++;
          console.log(`shot ${variant} ${route} -> ${file}`);
          const navToggle = page.locator('[data-morph-nav-toggle]');
          if (openNav && (await navToggle.count()) > 0) {
            // Clicking before the nav script ran would do nothing.
            await page
              .locator('.morph-nav[data-morph-nav-ready]')
              .first()
              .waitFor({ state: 'attached' });
            await navToggle.click();
            await page.waitForTimeout(reduced ? SETTLE_REDUCED_MS : NAV_SETTLE_MS);
            const navFile = join(outDir, `${routeSlug(route)}-nav-open.png`);
            await page.screenshot({ path: navFile });
            shots++;
            console.log(`shot ${variant} ${route} (nav open) -> ${navFile}`);
          }
          const partsBar = page.locator('[data-parts-bar]');
          if (openParts && (await partsBar.isVisible())) {
            await partsBar.click();
            await page.waitForTimeout(reduced ? SETTLE_REDUCED_MS : NAV_SETTLE_MS);
            const partsFile = join(outDir, `${routeSlug(route)}-parts-open.png`);
            await page.screenshot({ path: partsFile });
            shots++;
            console.log(`shot ${variant} ${route} (parts sheet open) -> ${partsFile}`);
          }
        } catch (error) {
          failures.push(`${variant} ${route}: ${error.message}`);
          console.error(`fail ${variant} ${route}: ${error.message}`);
        }
      }
    } catch (error) {
      failures.push(`${variant} (all routes): ${error.message}`);
      console.error(`fail ${variant}: ${error.message}`);
    } finally {
      await browser?.close();
    }
  }
}

console.log(`\n${shots} screenshot(s) in ${taskDir}, ${failures.length} failure(s).`);
for (const failure of failures) console.log(`  - ${failure}`);
if (failures.length) process.exitCode = 1;
