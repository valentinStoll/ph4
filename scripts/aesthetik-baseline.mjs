// Deterministic pixel baseline of a built site (aesthetics round, agent 20;
// docs/aesthetik/20-basis.md). The checker (agent 28) runs it again against
// dist-aesthetik/ with no switch and compares with scripts/aesthetik-compare.mjs.
//
// Usage:
//   PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers \
//     node scripts/aesthetik-baseline.mjs <output-folder> [serve-root, default dist] [--only=<regex>]
//
// Captures every page viewport by viewport (scrollTo k * innerHeight, one
// viewport screenshot per step, no fullPage) at laptop 1512x860, desktop
// 1280x800 and phone 390x844 (isMobile, hasTouch, dsf 2):
// - home, starter, datenschutz, 404;
// - every published recipe, without parameter and with every `?variante=`
//   of recipes that have more than one variant;
// - the default print page `/pdf/<slug>/` of every recipe on screen;
// - menu open (home and BR-01, all widths), parts sheet open (BR-01, phone);
// - every print page under dist/pdf/ (one per PDF) at A4 in print media, as
//   scripts/build-pdfs.mjs renders them.
// Writes <out>/shots/<name>-<width>-<k>.png, <out>/shots.json (scroll
// positions), <out>/console.json (errors per capture) and
// <out>/dist-manifest.json (every file of the serve root with size and sha256).
//
// Determinism: reduced motion, fixed clock, locale and time zone; fonts,
// network and images awaited; videos paused at frame 0; running animations
// finished; one browser per capture, so no state leaks between captures. The
// switch panel of the aesthetics build is hidden through sessionStorage
// before the first script runs (no URL parameter); on dist/ that key does nothing.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(PROJECT_ROOT, '.playwright-browsers');
const { chromium, devices } = await import('@playwright/test');
const { CHROMIUM_ARGS, ORIGIN, serveDist } = await import('./serve-dist.mjs');
const { readRecipeSources } = await import('./recipe-sources.mjs');

const args = process.argv.slice(2);
const [outArg, rootArg = 'dist'] = args.filter((arg) => !arg.startsWith('--'));
const onlyArg = args.find((arg) => arg.startsWith('--only='));
const only = onlyArg ? new RegExp(onlyArg.slice('--only='.length)) : null;
if (!outArg) {
  console.error(
    'Usage: node scripts/aesthetik-baseline.mjs <output-folder> [serve-root] [--only=<regex>]',
  );
  process.exit(1);
}
const OUT = resolve(PROJECT_ROOT, outArg);
const ROOT = resolve(PROJECT_ROOT, rootArg);
const SHOTS = join(OUT, 'shots');
rmSync(SHOTS, { recursive: true, force: true });
mkdirSync(SHOTS, { recursive: true });

// Fixed wall clock: Date.now()/new Date() always return this; timers run.
const FIXED_TIME = new Date('2026-12-21T10:00:00+01:00');

const VIEWPORTS = {
  1512: {
    userAgent: devices['Desktop Chrome'].userAgent,
    viewport: { width: 1512, height: 860 },
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
  },
  1280: {
    userAgent: devices['Desktop Chrome'].userAgent,
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
  },
  390: {
    userAgent: devices['Pixel 7'].userAgent,
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  },
};
// A4 at 96 dpi, as scripts/build-pdfs.mjs renders the sheets.
const A4 = { viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1 };

/** Published recipes with their variant ids, from the content files. */
const RECIPES = readRecipeSources()
  .filter((recipe) => recipe.published)
  .map((recipe) => {
    const front = YAML.parse(recipe.source.split(/^---$/m)[1]);
    return { slug: recipe.id, variants: front.variants.map((variant) => variant.id) };
  });

/** Every print page of the serve root: one folder per PDF. */
const PRINT_PAGES = readdirSync(join(ROOT, 'pdf'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();

/** { name, path, widths, mode } ; mode: scroll | menu | parts | print */
const CAPTURES = [
  { name: 'home', path: '/' },
  { name: 'starter', path: '/starter/' },
  { name: 'datenschutz', path: '/datenschutz/' },
  { name: '404', path: '/404.html' },
  ...RECIPES.map(({ slug }) => ({ name: slug, path: `/rezepte/${slug}/` })),
  ...RECIPES.filter(({ variants }) => variants.length > 1).flatMap(({ slug, variants }) =>
    variants.map((variant) => ({
      name: `${slug}--${variant}`,
      path: `/rezepte/${slug}/?variante=${variant}`,
    })),
  ),
  ...RECIPES.map(({ slug }) => ({ name: `pdf-${slug}`, path: `/pdf/${slug}/` })),
  { name: 'home-menu', path: '/', mode: 'menu' },
  { name: 'br-01-weizenbrot-menu', path: '/rezepte/br-01-weizenbrot/', mode: 'menu' },
  {
    name: 'br-01-weizenbrot-parts',
    path: '/rezepte/br-01-weizenbrot/',
    mode: 'parts',
    widths: ['390'],
  },
  ...PRINT_PAGES.map((folder) => ({
    name: `print-${folder}`,
    path: `/pdf/${folder}/`,
    mode: 'print',
    widths: ['a4'],
  })),
].filter((capture) => !only || only.test(capture.name));

const IMAGE_DECODE_TIMEOUT_MS = 8000;

/** Brings the page into a still, fully loaded state. */
async function settle(page) {
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  // Pass over the page once so lazy images and the video source load.
  await page.evaluate(async (timeoutMs) => {
    const step = window.innerHeight;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((done) => setTimeout(done, 80));
    }
    window.scrollTo(0, 0);
    await Promise.race([
      Promise.allSettled(Array.from(document.images).map((image) => image.decode())),
      new Promise((done) => setTimeout(done, timeoutMs)),
    ]);
  }, IMAGE_DECODE_TIMEOUT_MS);
  await page.waitForLoadState('networkidle');
  await freeze(page);
}

/** Pauses videos at frame 0 and finishes running animations. */
async function freeze(page) {
  await page.evaluate(async () => {
    for (const video of document.querySelectorAll('video')) {
      video.pause();
      if (video.readyState > 0 && video.currentTime !== 0) video.currentTime = 0;
    }
    for (const animation of document.getAnimations()) {
      try {
        animation.finish();
      } catch {
        animation.pause(); // infinite animations cannot finish
        animation.currentTime = 0;
      }
    }
    await document.fonts.ready;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  });
}

async function shoot(page, file) {
  await page.screenshot({ path: file, animations: 'disabled', caret: 'hide' });
}

const shotsIndex = [];
const consoleLog = {};
const failures = [];
const started = Date.now();

for (const capture of CAPTURES) {
  const widths = capture.widths ?? Object.keys(VIEWPORTS);
  for (const width of widths) {
    const key = `${capture.name}-${width}`;
    const errors = [];
    let browser;
    try {
      browser = await chromium.launch({ args: CHROMIUM_ARGS });
      const options = width === 'a4' ? A4 : VIEWPORTS[width];
      const context = await browser.newContext({
        ...options,
        reducedMotion: 'reduce',
        locale: 'de-DE',
        timezoneId: 'Europe/Berlin',
      });
      // Aesthetics build: hide the switch panel without a URL parameter.
      await context.addInitScript(() => {
        try {
          sessionStorage.setItem('ph4-aesthetik-panel', 'aus');
        } catch {
          // Storage blocked: nothing to hide then.
        }
      });
      await serveDist(context, { distDir: ROOT });
      const page = await context.newPage();
      await page.clock.setFixedTime(FIXED_TIME);
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
      page.on('requestfailed', (request) =>
        errors.push(`requestfailed: ${request.url()} ${request.failure()?.errorText}`),
      );
      page.on('response', (response) => {
        if (response.status() >= 400) errors.push(`http ${response.status()}: ${response.url()}`);
      });
      if (capture.mode === 'print') await page.emulateMedia({ media: 'print' });
      await page.goto(ORIGIN + capture.path, { waitUntil: 'load' });
      await settle(page);

      if (capture.mode === 'menu') {
        await page
          .locator('.morph-nav[data-morph-nav-ready]')
          .first()
          .waitFor({ state: 'attached' });
        await page.locator('[data-morph-nav-toggle]').first().click();
        await page.waitForTimeout(600);
        await freeze(page);
        const file = `${key}-0.png`;
        await shoot(page, join(SHOTS, file));
        shotsIndex.push({
          file,
          path: capture.path,
          mode: 'menu',
          scrollY: await page.evaluate(() => scrollY),
        });
      } else if (capture.mode === 'parts') {
        const bar = page.locator('[data-parts-bar]');
        await bar.waitFor({ state: 'visible', timeout: 5000 });
        await page.waitForTimeout(300);
        await bar.click();
        await page.waitForTimeout(600);
        await freeze(page);
        const file = `${key}-0.png`;
        await shoot(page, join(SHOTS, file));
        shotsIndex.push({
          file,
          path: capture.path,
          mode: 'parts',
          scrollY: await page.evaluate(() => scrollY),
        });
      } else {
        const { innerHeight, scrollHeight } = await page.evaluate(() => ({
          innerHeight: window.innerHeight,
          scrollHeight: document.documentElement.scrollHeight,
        }));
        const steps = Math.max(1, Math.ceil(scrollHeight / innerHeight));
        for (let k = 0; k < steps; k++) {
          await page.evaluate((y) => window.scrollTo(0, y), k * innerHeight);
          await page.waitForTimeout(150);
          await freeze(page);
          const file = `${key}-${k}.png`;
          await shoot(page, join(SHOTS, file));
          shotsIndex.push({
            file,
            path: capture.path,
            mode: capture.mode ?? 'scroll',
            k,
            scrollY: await page.evaluate(() => scrollY),
            scrollHeight,
          });
        }
      }
      console.log(`ok ${key}`);
    } catch (error) {
      failures.push(`${key}: ${error.message}`);
      console.error(`fail ${key}: ${error.message}`);
    } finally {
      await browser?.close();
    }
    // 404.html answers 200 here (requested as a file); any 4xx is reported.
    consoleLog[key] = errors;
  }
}

/** Every file below root with byte size and sha256, sorted by path. */
function manifest(root) {
  const files = [];
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile() && entry.name !== '.DS_Store') {
        files.push({
          path: relative(root, full),
          size: statSync(full).size,
          sha256: createHash('sha256').update(readFileSync(full)).digest('hex'),
        });
      }
    }
  };
  walk(root);
  return files.sort((a, b) => (a.path < b.path ? -1 : 1));
}

const files = manifest(ROOT);
writeFileSync(
  join(OUT, 'dist-manifest.json'),
  JSON.stringify({ root: relative(PROJECT_ROOT, ROOT), files }, null, 1),
);
writeFileSync(join(OUT, 'shots.json'), JSON.stringify(shotsIndex, null, 1));
writeFileSync(join(OUT, 'console.json'), JSON.stringify(consoleLog, null, 1));
const errorCount = Object.values(consoleLog).reduce((count, list) => count + list.length, 0);
const captureCount = Object.keys(consoleLog).length;
const minutes = ((Date.now() - started) / 60000).toFixed(1);
console.log(
  `\n${captureCount} capture(s), ${shotsIndex.length} shot(s), ${errorCount} console/network error(s), ${files.length} file(s) in manifest, ${failures.length} failure(s), ${minutes} min.`,
);
for (const failure of failures) console.log(`  - ${failure}`);
if (failures.length) process.exitCode = 1;
