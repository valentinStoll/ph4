// Jump sweep: narrows the window in small steps and reports every element
// that moves, resizes, appears or disappears suddenly between two neighbouring
// widths (night task H, 2026-12-23: "wenn man das Fenster langsam kleiner zieht").
// Usage: node scripts/jump-sweep.mjs <out.json> [--routes=/,/x/] [--from=1512] [--to=360] [--step=4] [--jump=40] [--dist=dist]
// Prints, per page, each width where something jumps, and writes all of it as JSON.
import { writeFileSync } from 'node:fs';
import { isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(PROJECT_ROOT, '.playwright-browsers');

const { chromium, devices } = await import('@playwright/test');
const { CHROMIUM_ARGS, ORIGIN, basePath, serveDist, discoverRoutes, routeSlug } =
  await import('./serve-dist.mjs');

const args = process.argv.slice(2);
const outArg = args.find((arg) => !arg.startsWith('--'));
if (!outArg) {
  console.error(
    'Usage: node scripts/jump-sweep.mjs <out.json> [--routes=] [--from=] [--to=] [--step=] [--jump=] [--dist=]',
  );
  process.exit(1);
}
const option = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const from = Number(option('from') ?? 1512);
const to = Number(option('to') ?? 360);
const step = Number(option('step') ?? 4);
const jump = Number(option('jump') ?? 40);
const distDir = option('dist') ?? 'dist';
const HEIGHT = 800;
const isLivePage = (route) => !/^\/(pdf|og|test)\//.test(route.slice(basePath().length - 1));
const routes = option('routes')
  ? option('routes')
      .split(',')
      .filter(Boolean)
      .map((route) => basePath() + route.replace(/^\/+/, ''))
  : [...discoverRoutes({ distDir }).filter(isLivePage), `${basePath()}gibt-es-nicht/`];

/** Boxes of the key elements: headings, media, and every component root (a class without "__"). */
function measure() {
  const seen = new Map();
  const boxes = {};
  const overflow = document.documentElement.scrollWidth - window.innerWidth;
  for (const element of document.querySelectorAll('body *')) {
    const tag = element.tagName.toLowerCase();
    if (element.closest('dialog, [hidden], svg') && tag !== 'svg') continue;
    const block = [...element.classList].find(
      (name) => !name.includes('__') && !name.includes('--'),
    );
    const isKey =
      /^(h1|h2|h3|svg|img|video|table|nav|footer|aside)$/.test(tag) ||
      (block && element.classList[0] === block);
    if (!isKey) continue;
    if (tag === 'svg' && element.parentElement?.closest('svg')) continue;
    const base = `${tag}${element.classList[0] ? `.${element.classList[0]}` : ''}`;
    const index = seen.get(base) ?? 0;
    seen.set(base, index + 1);
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    const shown =
      rect.width > 0 && rect.height > 0 && style.visibility !== 'hidden' && style.opacity !== '0';
    boxes[`${base}#${index}`] = shown
      ? [rect.left, rect.top + window.scrollY, rect.width, rect.height].map(Math.round)
      : null;
  }
  return { boxes, overflow };
}

const report = {};
for (const route of routes) {
  // One browser per page: a single-process Chromium dies with its context.
  const browser = await chromium.launch({ args: CHROMIUM_ARGS });
  const name = route.endsWith('gibt-es-nicht/') ? '404' : routeSlug(route);
  try {
    const context = await browser.newContext({
      userAgent: devices['Desktop Chrome'].userAgent,
      viewport: { width: from, height: HEIGHT },
      reducedMotion: 'reduce',
    });
    await serveDist(context, { distDir });
    const page = await context.newPage();
    await page.goto(ORIGIN + route, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    const jumps = [];
    const overflows = [];
    let previous = null;
    for (let width = from; width >= to; width -= step) {
      await page.setViewportSize({ width, height: HEIGHT });
      await page.evaluate(
        () =>
          new Promise((done) =>
            requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done, 30))),
          ),
      );
      const { boxes, overflow } = await page.evaluate(measure);
      if (overflow > 0) overflows.push([width, overflow]);
      if (previous) {
        const found = [];
        for (const [key, box] of Object.entries(boxes)) {
          const before = previous[key];
          if (before === undefined) continue;
          if (!box && !before) continue;
          if (!box || !before) {
            found.push({ key, change: box ? 'appears' : 'disappears', box: box ?? before });
            continue;
          }
          const delta = box.map((value, index) => value - before[index]);
          // Sideways moves and size changes count; a pure shift down is the
          // text above wrapping, listed only when the element also changed.
          // A taller box alone is mostly a container around such text, so
          // height only counts for drawings, photos and films.
          const isMedia = /^(svg|img|video)/.test(key);
          if (
            Math.abs(delta[0]) > jump ||
            Math.abs(delta[2]) > jump ||
            (isMedia && Math.abs(delta[3]) > jump)
          ) {
            found.push({ key, change: 'jumps', delta, box });
          }
        }
        if (found.length) jumps.push({ width, found });
      }
      previous = boxes;
    }
    report[name] = { jumps, overflows };
    console.log(`\n== ${name}`);
    if (overflows.length) {
      console.log(
        `  sideways scroll at: ${overflows.map(([width, by]) => `${width} (+${by})`).join(', ')}`,
      );
    }
    for (const { width, found } of jumps) {
      console.log(`  ${width + step} -> ${width}: ${found.length} element(s)`);
      for (const { key, change, delta, box } of found.slice(0, 24)) {
        console.log(
          `     ${change.padEnd(10)} ${key}  ${delta ? `d[x,y,w,h]=${delta}` : ''} box=${box}`,
        );
      }
      if (found.length > 24) console.log(`     … ${found.length - 24} more`);
    }
  } catch (error) {
    console.error(`fail ${route}: ${error.message.split('\n')[0]}`);
    process.exitCode = 1;
  } finally {
    await browser.close().catch(() => {});
  }
}
const outFile = isAbsolute(outArg) ? outArg : join(PROJECT_ROOT, outArg);
writeFileSync(outFile, JSON.stringify(report, null, 1));
console.log(`\nwritten ${outFile}`);
