// Per-page technical check of a built dist folder in Chromium (or WebKit with
// --browser webkit, outside the sandbox). Read-only: changes nothing.
// For every public route at 1280 and 390 it records:
// - bytes by type for the first load and after scrolling to the bottom
//   (text as gzip size, the way GitHub Pages serves it; files read from dist);
// - the LCP element; images: format, natural vs displayed size, width/height attributes;
// - axe violations (WCAG 2.2 AA + best practice);
// - landmarks, heading outline, aria on interactive widgets, canvas elements;
// - the keyboard tab order (up to 120 stops), whether each stop shows a focus
//   indicator (outline or the viewfinder corners in ::after/::before), and traps.
// Usage: PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node scripts/check-pages.mjs [distDir] [--browser webkit] [--only /mehl/] > out.json
import AxeBuilder from '@axe-core/playwright';
import { chromium, webkit } from '@playwright/test';
import { readFileSync, statSync } from 'node:fs';
import { extname } from 'node:path';
import { gzipSync } from 'node:zlib';
import {
  CHROMIUM_ARGS,
  ORIGIN,
  basePath,
  discoverRoutes,
  fileForPathname,
  serveDist,
} from './serve-dist.mjs';
import { VIEWPORTS } from './viewports.mjs';

const args = process.argv.slice(2);
const flag = (name) => {
  const index = args.indexOf(name);
  return index >= 0 ? args.splice(index, 2)[1] : undefined;
};
const browserName = flag('--browser') ?? 'chromium';
const only = flag('--only');
const distDir = args[0] ?? 'dist';
const engine = browserName === 'webkit' ? webkit : chromium;
const launchArgs = browserName === 'webkit' ? [] : CHROMIUM_ARGS;

const ROUTES = [
  ...discoverRoutes({ distDir }).filter((route) => !/\/(pdf|og)\//.test(route)),
  `${basePath()}404.html`,
].filter((route) => !only || route.endsWith(only));
const SIZES = { 1280: VIEWPORTS.desktop, 390: VIEWPORTS.mobile };
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const TEXT = new Set([
  '.html',
  '.css',
  '.js',
  '.mjs',
  '.svg',
  '.json',
  '.xml',
  '.txt',
  '.webmanifest',
]);
const sizeCache = new Map();

/** Bytes GitHub Pages would send for a dist path (gzip for text). */
function wireBytes(pathname) {
  if (sizeCache.has(pathname)) return sizeCache.get(pathname);
  const match = fileForPathname(pathname, distDir);
  let bytes = 0;
  if (match?.file) {
    bytes = TEXT.has(extname(match.file))
      ? gzipSync(readFileSync(match.file)).length
      : statSync(match.file).size;
  }
  sizeCache.set(pathname, bytes);
  return bytes;
}

function typeOf(url, resourceType) {
  const ext = extname(new URL(url).pathname).toLowerCase();
  if (resourceType === 'font' || /\.woff2?$/.test(ext)) return 'fonts';
  if (resourceType === 'image' || /\.(avif|webp|jpe?g|png|gif|svg|ico)$/.test(ext)) return 'images';
  if (resourceType === 'script' || ext === '.js') return 'js';
  if (resourceType === 'stylesheet' || ext === '.css') return 'css';
  if (resourceType === 'document') return 'html';
  if (resourceType === 'media' || ext === '.mp4') return 'media';
  return 'other';
}

const sum = (list) => {
  const out = { total: 0 };
  for (const item of list) {
    out[item.type] = (out[item.type] ?? 0) + item.bytes;
    out.total += item.bytes;
  }
  for (const key of Object.keys(out)) out[key] = Math.round(out[key] / 102.4) / 10; // KB
  return out;
};

const LCP_OBSERVER = `
  window.__lcp = null;
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      const el = entry.element;
      window.__lcp = {
        ms: Math.round(entry.startTime),
        size: entry.size,
        url: entry.url || null,
        element: el ? el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\\s+/).slice(0, 2).join('.') : '') : null,
        text: el ? (el.textContent || '').trim().slice(0, 40) : null,
      };
    }
  }).observe({ type: 'largest-contentful-paint', buffered: true });
`;

async function inspect(route, width) {
  const browser = await engine.launch({ args: launchArgs });
  const context = await browser.newContext({
    ...SIZES[width],
    ...(browserName === 'webkit' ? { userAgent: undefined } : {}),
  });
  await serveDist(context, { distDir });
  const page = await context.newPage();
  const requests = [];
  page.on('requestfinished', (request) => {
    const url = request.url();
    if (!url.startsWith(ORIGIN)) return;
    requests.push({
      url,
      type: typeOf(url, request.resourceType()),
      bytes: wireBytes(new URL(url).pathname),
      at: Date.now(),
    });
  });
  if (browserName === 'chromium') await page.addInitScript(LCP_OBSERVER);
  await page.goto(ORIGIN + route, { waitUntil: 'load' });
  await page.waitForTimeout(2500);
  const lcp = browserName === 'chromium' ? await page.evaluate(() => window.__lcp) : null;
  const firstLoad = sum(requests);
  const firstLoadImages = requests
    .filter((item) => item.type === 'images' || item.type === 'media')
    .sort((a, b) => b.bytes - a.bytes)
    .slice(0, 4)
    .map((item) => ({ path: new URL(item.url).pathname, kb: Math.round(item.bytes / 1024) }));

  // Scroll down in steps so lazy images load.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.8) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 120));
    }
  });
  await page.waitForTimeout(1500);
  const afterScroll = sum(requests);

  const images = await page.evaluate(() => {
    const dpr = window.devicePixelRatio;
    return [...document.images]
      .filter((img) => img.getClientRects().length > 0 && img.clientWidth > 0)
      .map((img) => {
        const src = img.currentSrc || img.src;
        return {
          src: decodeURIComponent(new URL(src, location.href).pathname).split('/').pop(),
          natural: `${img.naturalWidth}x${img.naturalHeight}`,
          shown: `${img.clientWidth}x${img.clientHeight}`,
          oversize:
            img.naturalWidth && img.clientWidth
              ? Math.round((img.naturalWidth / (img.clientWidth * dpr)) * 100) / 100
              : null,
          widthAttr: img.getAttribute('width'),
          heightAttr: img.getAttribute('height'),
          loading: img.getAttribute('loading'),
          alt: img.getAttribute('alt'),
        };
      });
  });

  const outline = await page.evaluate(() => {
    const describe = (el) => {
      const role = el.getAttribute('role');
      const label = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || '';
      return `${el.tagName.toLowerCase()}${role ? `[role=${role}]` : ''}${label ? ` "${label.slice(0, 40)}"` : ''}`;
    };
    const visible = (el) => el.getClientRects().length > 0;
    const landmarks = [
      ...document.querySelectorAll(
        'header, nav, main, aside, footer, section[aria-label], section[aria-labelledby], [role=banner], [role=navigation], [role=main], [role=complementary], [role=contentinfo], [role=region], [role=search], form[aria-label]',
      ),
    ]
      .filter((el) => !el.closest('template'))
      .map((el) => describe(el) + (visible(el) ? '' : ' (hidden)'));
    const headings = [...document.querySelectorAll('h1, h2, h3, h4, h5, h6')]
      .filter(visible)
      .map(
        (el) =>
          `${el.tagName.toLowerCase()} ${(el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 50)}`,
      );
    const widgets = [
      ...document.querySelectorAll(
        '[aria-expanded], [aria-pressed], [aria-selected], [aria-checked], [role=tab], [role=switch], [role=radio], [role=dialog], [role=img], canvas, summary, input, select, [aria-live], [aria-hidden=true] canvas, svg[role]',
      ),
    ]
      .filter((el) => !el.closest('template'))
      .map((el) => {
        const attrs = [...el.attributes]
          .filter(
            (attr) =>
              attr.name.startsWith('aria-') ||
              attr.name === 'role' ||
              attr.name === 'type' ||
              attr.name === 'name' ||
              attr.name === 'hidden' ||
              attr.name === 'tabindex',
          )
          .map((attr) => `${attr.name}=${attr.value.slice(0, 40)}`)
          .join(' ');
        const hiddenAncestor = el.closest('[aria-hidden=true]') ? ' (in aria-hidden)' : '';
        return `${el.tagName.toLowerCase()} ${attrs}${hiddenAncestor} :: ${(el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30)}`;
      });
    const imagesWithoutAlt = [...document.images].filter((img) => !img.hasAttribute('alt')).length;
    const svgsWithoutName = [...document.querySelectorAll('svg')].filter(
      (svg) =>
        svg.getAttribute('aria-hidden') !== 'true' &&
        !svg.closest('[aria-hidden=true]') &&
        svg.getAttribute('role') !== 'presentation' &&
        !svg.getAttribute('aria-label') &&
        !svg.getAttribute('aria-labelledby') &&
        !svg.querySelector('title') &&
        svg.getClientRects().length > 0 &&
        svg.clientWidth > 24,
    ).length;
    return {
      title: document.title,
      lang: document.documentElement.lang,
      landmarks,
      headings,
      widgets,
      imagesWithoutAlt,
      svgsWithoutName,
    };
  });

  let axe = null;
  if (browserName === 'chromium') {
    const result = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
    axe = {
      violations: result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
        example: v.nodes[0]?.target.join(' '),
      })),
      incomplete: [...new Set(result.incomplete.map((v) => v.id))],
    };
  }

  // Keyboard: start at the top, Tab through the page.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.mouse.click(1, 1).catch(() => {});
  await page.evaluate(() =>
    document.activeElement instanceof HTMLElement ? document.activeElement.blur() : null,
  );
  const tabStops = [];
  let trap = null;
  for (let index = 0; index < 120; index += 1) {
    await page.keyboard.press('Tab');
    const stop = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const own = getComputedStyle(el);
      const after = getComputedStyle(el, '::after');
      const before = getComputedStyle(el, '::before');
      const pseudo = (style) =>
        style.content !== 'none' &&
        style.content !== 'normal' &&
        (style.backgroundImage !== 'none' ||
          style.borderTopStyle !== 'none' ||
          style.outlineStyle !== 'none');
      const rect = el.getBoundingClientRect();
      const name = (
        el.getAttribute('aria-label') ||
        el.textContent ||
        el.getAttribute('title') ||
        ''
      )
        .trim()
        .replace(/\s+/g, ' ')
        .slice(0, 32);
      return {
        key:
          el.tagName.toLowerCase() +
          '|' +
          name +
          '|' +
          Math.round(rect.top + scrollY) +
          '|' +
          Math.round(rect.left),
        label: `${el.tagName.toLowerCase()}${el.getAttribute('href') ? `[${el.getAttribute('href').slice(0, 40)}]` : ''} ${name}`,
        indicator:
          (own.outlineStyle !== 'none' && parseFloat(own.outlineWidth) > 0) ||
          pseudo(after) ||
          pseudo(before) ||
          own.boxShadow !== 'none',
        inView: rect.bottom > 0 && rect.top < innerHeight && rect.width > 0 && rect.height > 0,
        size: `${Math.round(rect.width)}x${Math.round(rect.height)}`,
      };
    });
    if (!stop) {
      tabStops.push({ label: '(body / left the page)' });
      break;
    }
    if (tabStops.some((item) => item.key === stop.key)) {
      const first = tabStops.findIndex((item) => item.key === stop.key);
      if (first > 0) trap = { at: stop.label, cycleLength: tabStops.length - first };
      tabStops.push({ ...stop, repeat: true });
      break;
    }
    tabStops.push(stop);
  }
  await browser.close();
  return {
    route,
    width,
    firstLoad,
    afterScroll,
    requestsFirst: requests.length,
    lcp,
    firstLoadImages,
    images,
    ...outline,
    axe,
    tab: {
      stops: tabStops.length,
      withoutIndicator: tabStops
        .filter((item) => item.indicator === false)
        .map((item) => item.label),
      notInView: tabStops.filter((item) => item.inView === false).map((item) => item.label),
      trap,
      order: tabStops.map((item) => item.label),
    },
  };
}

const results = [];
for (const route of ROUTES)
  for (const width of [1280, 390]) {
    try {
      results.push(await inspect(route, width));
      process.stderr.write(`ok ${route} ${width}\n`);
    } catch (error) {
      results.push({ route, width, error: String(error).slice(0, 300) });
      process.stderr.write(`FAIL ${route} ${width}: ${error}\n`);
    }
  }
console.log(JSON.stringify({ browser: browserName, distDir, results }, null, 2));
