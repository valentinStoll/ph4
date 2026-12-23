// Real device sizes (Valentin, 2026-12-23: "Mach außerdem von jeder Seite
// Bilder in echten Gerätegrößen, hoch und quer"): every live page on six
// devices, upright and on its side, at the device's pixel ratio, as a touch
// device with a mobile user agent. Emulated in Chromium (WebKit does not
// launch in the sandbox). Phones on their side open a recipe as the bake
// mode, as the real phone does.
// Usage: node scripts/shoot-devices.mjs <out-dir> [--devices=iphone-12-mini,ipad-mini] [--routes=/,/mehl/]
// Output: <out-dir>/<device>-<hoch|quer>/<page>.png (full page, reduced motion = final stills;
// fixed bars stand where they stand on the first screen). With the bake mode
// open: <page>.png is the screen, <page>-seite.png the page after "zur seite".
import { mkdirSync } from 'node:fs';
import { isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(PROJECT_ROOT, '.playwright-browsers');

const { chromium, devices } = await import('@playwright/test');
const { CHROMIUM_ARGS, ORIGIN, basePath, serveDist, discoverRoutes, routeSlug } =
  await import('./serve-dist.mjs');

/** CSS viewport (upright) and pixel ratio of each device. */
export const DEVICES = {
  'iphone-12-mini': { width: 375, height: 812, scale: 3, ua: devices['iPhone 12 Mini'].userAgent },
  'iphone-15': { width: 393, height: 852, scale: 3, ua: devices['iPhone 15'].userAgent },
  'pixel-7': { width: 412, height: 915, scale: 2.625, ua: devices['Pixel 7'].userAgent },
  'ipad-mini': { width: 768, height: 1024, scale: 2, ua: devices['iPad Mini'].userAgent },
  ipad: { width: 820, height: 1180, scale: 2, ua: devices['iPad (gen 7)'].userAgent },
  'ipad-pro-12-9': { width: 1024, height: 1366, scale: 2, ua: devices['iPad Pro 11'].userAgent },
};

const args = process.argv.slice(2);
const outArg = args.find((arg) => !arg.startsWith('--'));
if (!outArg) {
  console.error('Usage: node scripts/shoot-devices.mjs <out-dir> [--devices=] [--routes=]');
  process.exit(1);
}
const outRoot = isAbsolute(outArg) ? outArg : join(PROJECT_ROOT, outArg);
const option = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const isLivePage = (route) => !/^\/(pdf|og|test)\//.test(route.slice(basePath().length - 1));
const routes = option('routes')
  ? option('routes')
      .split(',')
      .map((route) => basePath() + route.replace(/^\/+/, ''))
  : [...discoverRoutes().filter(isLivePage), `${basePath()}gibt-es-nicht/`];
const deviceNames = option('devices')?.split(',') ?? Object.keys(DEVICES);
const pageName = (route) => (route.endsWith('gibt-es-nicht/') ? '404' : routeSlug(route));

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

let shots = 0;
const failures = [];
for (const deviceName of deviceNames) {
  const device = DEVICES[deviceName];
  for (const turn of ['hoch', 'quer']) {
    const viewport =
      turn === 'hoch'
        ? { width: device.width, height: device.height }
        : { width: device.height, height: device.width };
    // One browser per context: a single-process Chromium dies with its context.
    const browser = await chromium.launch({ args: CHROMIUM_ARGS });
    try {
      const context = await browser.newContext({
        userAgent: device.ua,
        viewport,
        deviceScaleFactor: device.scale,
        isMobile: true,
        hasTouch: true,
        reducedMotion: 'reduce',
      });
      await serveDist(context);
      const page = await context.newPage();
      const dir = join(outRoot, `${deviceName}-${turn}`);
      mkdirSync(dir, { recursive: true });
      for (const route of routes) {
        try {
          await page.goto(ORIGIN + route, { waitUntil: 'load' });
          await page.evaluate(() => document.fonts.ready);
          await loadLazyImages(page);
          await page.waitForTimeout(400);
          // The bake mode (a phone on its side) fills the screen: shot as the screen, then
          // the page itself after "zur seite", as a visitor may read it sideways too.
          const bakeMode = page.locator('dialog[data-bake-mode][open]');
          if (await bakeMode.count()) {
            await page.screenshot({ path: join(dir, `${pageName(route)}.png`) });
            await page.locator('[data-bake-leave]').click();
            await page.waitForTimeout(400);
            // A full-page shot makes the viewport tall for a moment: the page
            // reads that as turned upright and back and opens the bake mode
            // again. A real phone stays on its side, so keep it closed here.
            await page.evaluate(() => {
              const dialog = document.querySelector('dialog[data-bake-mode]');
              if (dialog) dialog.showModal = dialog.show = () => {};
            });
            await page.screenshot({
              path: join(dir, `${pageName(route)}-seite.png`),
              fullPage: true,
            });
            shots += 2;
          } else {
            await page.screenshot({ path: join(dir, `${pageName(route)}.png`), fullPage: true });
            shots++;
          }
        } catch (error) {
          failures.push(`${deviceName}-${turn} ${route}: ${error.message.split('\n')[0]}`);
        }
      }
      console.log(`${deviceName} ${turn}`);
    } finally {
      await browser.close().catch(() => {});
    }
  }
}
console.log(`\n${shots} screenshot(s) in ${outRoot}, ${failures.length} failure(s).`);
for (const failure of failures) console.log(`  - ${failure}`);
if (failures.length) process.exitCode = 1;
