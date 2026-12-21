// Aesthetics round, builder 27 (area B): screenshots and a contrast audit of
// one page of the aesthetics build, with any `?stil=` / `?thema=` switch.
// Not part of any build. Run in the working copy after `npm run build:aesthetik`:
//
//   PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node scripts/aesthetik-b-shoot.mjs \
//     <out-dir> <name> '<path?query>' [--w=1512,390] [--y=0,1] [--full] [--motion]
//     [--menu] [--parts] [--wait=<ms>] [--eval='<js>'] [--keep] [--contrast] [--dist=<dir>]
//
// `--y` lists screens (multiples of the viewport height); `--full` takes the
// whole page instead, `--keep` one shot where `--eval` left the page. `--contrast` prints every text whose contrast against
// its nearest solid background is below AA (the wall counts with its
// `--concrete` tone; pass `--wall=#rrggbb` to count against a measured tone).
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import { CHROMIUM_ARGS, ORIGIN, serveDist } from './serve-dist.mjs';
import { VIEWPORTS } from './viewports.mjs';

const [outDir, name, target, ...flags] = process.argv.slice(2);
if (!outDir || !name || !target) {
  console.error('usage: aesthetik-b-shoot.mjs <out-dir> <name> <path?query> [flags]');
  process.exit(2);
}
const flag = (key) => {
  const hit = flags.find((entry) => entry === `--${key}` || entry.startsWith(`--${key}=`));
  if (!hit) return null;
  return hit.includes('=') ? hit.slice(hit.indexOf('=') + 1) : '';
};
const widths = (flag('w') ?? '1512,390').split(',').map(Number);
const screens = (flag('y') ?? '0').split(',').map(Number);
const distDir = flag('dist') ?? 'dist-aesthetik';
const withMotion = flag('motion') !== null;
const wall = flag('wall');

mkdirSync(outDir, { recursive: true });

/** Runs in the page: every visible text with a contrast below AA. */
function auditContrast(wallTone) {
  const parse = (text) => {
    const match = /rgba?\(([^)]+)\)/.exec(text);
    if (!match) return null;
    const parts = match[1].split(/[ ,/]+/).map(Number);
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  };
  const hex = (text) => {
    const value = text.trim().replace('#', '');
    return {
      r: parseInt(value.slice(0, 2), 16),
      g: parseInt(value.slice(2, 4), 16),
      b: parseInt(value.slice(4, 6), 16),
      a: 1,
    };
  };
  const luminance = ({ r, g, b }) => {
    const channel = (value) => {
      const unit = value / 255;
      return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
  };
  const over = (top, bottom) => ({
    r: top.r * top.a + bottom.r * (1 - top.a),
    g: top.g * top.a + bottom.g * (1 - top.a),
    b: top.b * top.a + bottom.b * (1 - top.a),
    a: 1,
  });
  const rootStyle = getComputedStyle(document.documentElement);
  const wallColour = wallTone
    ? hex(wallTone)
    : hex(rootStyle.getPropertyValue('--concrete') || '#b7b5b0');
  const background = (element) => {
    const layers = [];
    for (let node = element; node; node = node.parentElement) {
      if (node === document.documentElement) break;
      const colour = parse(getComputedStyle(node).backgroundColor);
      if (colour && colour.a > 0) {
        layers.push(colour);
        if (colour.a === 1) break;
      }
    }
    let result = layers.length && layers[layers.length - 1].a === 1 ? layers.pop() : wallColour;
    while (layers.length) result = over(layers.pop(), result);
    return result;
  };
  const describe = (element) => {
    const parts = [];
    for (let node = element; node && parts.length < 4; node = node.parentElement) {
      const cls = typeof node.className === 'string' ? node.className.trim().split(/\s+/)[0] : '';
      parts.unshift(node.tagName.toLowerCase() + (cls ? `.${cls}` : ''));
    }
    return parts.join(' > ');
  };
  const found = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const text = walker.currentNode.textContent.trim();
    const element = walker.currentNode.parentElement;
    if (!text || !element) continue;
    if (element.closest('.aesthetik-panel, script, style, noscript, [hidden]')) continue;
    const style = getComputedStyle(element);
    if (style.visibility === 'hidden' || style.display === 'none') continue;
    const box = element.getBoundingClientRect();
    if (box.width < 2 || box.height < 2) continue;
    const colour = parse(style.color);
    if (!colour || colour.a === 0) continue;
    const ground = background(element);
    const ink = over(colour, ground);
    const [light, dark] = [luminance(ink), luminance(ground)].sort((a, b) => b - a);
    const ratio = (light + 0.05) / (dark + 0.05);
    const size = parseFloat(style.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
    if (ratio >= (large ? 3 : 4.5)) continue;
    const key = describe(element);
    if (!found.has(key)) {
      found.set(key, `${ratio.toFixed(2)}  ${key}  "${text.slice(0, 30)}"  ${style.color}`);
    }
  }
  return [...found.values()];
}

for (const width of widths) {
  const preset = width <= 500 ? VIEWPORTS.mobile : VIEWPORTS.laptop;
  const browser = await chromium.launch({ args: CHROMIUM_ARGS });
  const context = await browser.newContext({
    ...preset,
    viewport: { width, height: preset.viewport.height },
    reducedMotion: withMotion ? 'no-preference' : 'reduce',
    locale: 'de-DE',
    timezoneId: 'Europe/Berlin',
  });
  await context.addInitScript(() => {
    try {
      sessionStorage.setItem('ph4-aesthetik-panel', 'aus');
    } catch {
      // Storage blocked: the panel stays visible.
    }
  });
  await serveDist(context, { distDir });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto(ORIGIN + target);
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready);
  if (flag('menu') !== null) {
    await page.locator('.morph-nav__toggle').click();
    await page.waitForTimeout(900);
  }
  if (flag('parts') !== null) {
    await page.locator('.parts-bar').click();
    await page.waitForTimeout(900);
  }
  const script = flag('eval');
  if (script) await page.evaluate(script);
  await page.waitForTimeout(Number(flag('wait') ?? 400));
  if (flag('keep') !== null) {
    // Where `--eval` scrolled to.
    await page.screenshot({ path: join(outDir, `${name}-${width}-keep.png`) });
  } else if (flag('full') !== null) {
    await page.screenshot({ path: join(outDir, `${name}-${width}-full.png`), fullPage: true });
  } else {
    for (const screen of screens) {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: 'instant' }),
        Math.round(screen * preset.viewport.height),
      );
      await page.waitForTimeout(250);
      await page.screenshot({ path: join(outDir, `${name}-${width}-${screen}.png`) });
    }
  }
  if (flag('contrast') !== null) {
    const failures = await page.evaluate(auditContrast, wall);
    console.log(`contrast ${name} ${width}: ${failures.length} below AA`);
    for (const line of failures) console.log(`  ${line}`);
  }
  if (errors.length) console.log(`errors ${name} ${width}:`, errors);
  await browser.close();
}
