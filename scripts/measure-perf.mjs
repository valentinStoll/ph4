// Performance proxies without Lighthouse (it cannot run in the sandbox).
// Loads home and BR-01 from dist/ at 390x844 with 4x CPU throttling and
// reports transferred bytes by type (raw and gzip, as GitHub Pages serves
// text compressed), LCP, total blocking time and CLS over the first 5 s.
// Network throttling is not possible here: requests are fulfilled by route
// interception, which bypasses Network.emulateNetworkConditions.
// Usage: PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node scripts/measure-perf.mjs
import { chromium } from '@playwright/test';
import { gzipSync } from 'node:zlib';
import { CHROMIUM_ARGS, ORIGIN, serveDist } from './serve-dist.mjs';

const ROUTES = ['/', '/rezepte/br-01-weizenbrot/'];
const OBSERVE_MS = 5000;
const RUNS = 3;

const TYPE_BY_RESOURCE = {
  script: 'js',
  stylesheet: 'css',
  font: 'fonts',
  image: 'images',
  document: 'html',
};

const OBSERVERS = `
  window.__perf = { lcp: 0, tbt: 0, cls: 0, longTasks: [] };
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) window.__perf.lcp = e.startTime;
  }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) {
      window.__perf.longTasks.push(Math.round(e.duration));
      window.__perf.tbt += e.duration - 50;
    }
  }).observe({ type: 'longtask', buffered: true });
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) if (!e.hadRecentInput) window.__perf.cls += e.value;
  }).observe({ type: 'layout-shift', buffered: true });
`;

async function measure(route) {
  const browser = await chromium.launch({ args: CHROMIUM_ARGS });
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  });
  await serveDist(context);
  const page = await context.newPage();
  const bytes = {};
  const files = [];
  page.on('response', async (response) => {
    try {
      const body = await response.body();
      const type = TYPE_BY_RESOURCE[response.request().resourceType()] ?? 'other';
      const text = ['js', 'css', 'html'].includes(type);
      const wire = text ? gzipSync(body).length : body.length;
      bytes[type] = (bytes[type] ?? 0) + wire;
      files.push({ url: response.url().replace(ORIGIN, ''), type, wire });
    } catch {
      // aborted or redirected responses have no body
    }
  });
  await page.addInitScript(OBSERVERS);
  const cdp = await context.newCDPSession(page);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.goto(ORIGIN + route, { waitUntil: 'load' });
  await page.waitForTimeout(OBSERVE_MS);
  const perf = await page.evaluate(() => window.__perf);
  await browser.close();
  return { bytes, files, perf };
}

const median = (values) => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

for (const route of ROUTES) {
  const runs = [];
  for (let i = 0; i < RUNS; i += 1) runs.push(await measure(route));
  const kb = (n) => (n / 1024).toFixed(1);
  const sum = (r) => Object.values(r.bytes).reduce((a, b) => a + b, 0);
  console.log(`\n== ${route} (median of ${RUNS}, 390x844, 4x CPU)`);
  console.log(
    `LCP ${Math.round(median(runs.map((r) => r.perf.lcp)))} ms | TBT ${Math.round(median(runs.map((r) => r.perf.tbt)))} ms | CLS ${median(runs.map((r) => r.perf.cls)).toFixed(4)}`,
  );
  const last = runs[runs.length - 1];
  console.log(
    'KB on the wire: ' +
      ['html', 'js', 'css', 'fonts', 'images', 'other']
        .map((t) => `${t} ${kb(last.bytes[t] ?? 0)}`)
        .join(' | ') +
      ` | total ${kb(sum(last))}`,
  );
  console.log('long tasks (ms, run 1):', runs[0].perf.longTasks.join(', ') || 'none');
  if (process.env.PERF_FILES)
    for (const f of last.files)
      console.log(`  ${f.type.padEnd(6)} ${kb(f.wire).padStart(7)}  ${f.url}`);
}
