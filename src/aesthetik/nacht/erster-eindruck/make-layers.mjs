// Cuts parts of the real, built pages out on a clear ground, as layers for
// the drawn boards of this test page (assets/*.webp). What a draft leaves as
// it is comes from here and is therefore the real thing, pixel for pixel.
//
// Run in a build copy of the repo that has dist/ (never in the repo itself):
//   PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers \
//   node src/aesthetik/nacht/erster-eindruck/make-layers.mjs <out dir> [layer name …]
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { serveDist, ORIGIN, CHROMIUM_ARGS } from '../../../../scripts/serve-dist.mjs';

const [outDir, ...onlyThese] = process.argv.slice(2);
const DESKTOP = [1280, 800];
const PHONE = [390, 844];
const BR02 = '/rezepte/br-02-vollkornbrot/';
const BR05 = '/rezepte/br-05-sauerteig-toast/';

/**
 * A job: viewport, page, name, then either `selector` (cut that element, with
 * `pad` px around it) or `clip` (cut that part of the first screen). `hide`
 * lists selectors that are taken out before the cut.
 */
const jobs = [
  { size: DESKTOP, path: BR02, name: 'tag-br-02', selector: '.page-hero__tag', pad: 14 },
  {
    size: DESKTOP,
    path: BR05,
    name: 'tag-br-05',
    selector: '.page-hero__tag',
    pad: 14,
    hide: ['.page-hero figure'],
  },
  { size: DESKTOP, path: '/starter/', name: 'tag-st-00', selector: '.page-hero__tag', pad: 14 },
  {
    size: PHONE,
    path: BR02,
    name: 'tag-br-02-phone',
    selector: '[class*="object-tag"]',
    pad: 14,
    hide: ['.photo-placeholder', '.dimension-line'],
  },
  { size: PHONE, path: BR05, name: 'tag-br-05-phone', selector: '[class*="object-tag"]', pad: 14 },
  { size: DESKTOP, path: '/mehl/', name: 'sieve', selector: '.sieve-diagram', pad: 14 },
  { size: DESKTOP, path: '/mehl/', name: 'flour-intro', selector: '.flour-page__intro' },
  { size: DESKTOP, path: '/mehl/', name: 'flour-index', selector: '.flour-page__index' },
  { size: PHONE, path: '/mehl/', name: 'flour-intro-phone', selector: '.flour-page__intro' },
  { size: PHONE, path: '/mehl/', name: 'flour-index-phone', selector: '.flour-page__index' },
  { size: DESKTOP, path: '/mehl/', name: 'flour-rest', clip: [0, 560, 1280, 240] },
  { size: PHONE, path: '/mehl/', name: 'flour-rest-phone', clip: [0, 496, 390, 348] },
  {
    size: DESKTOP,
    path: BR02,
    name: 'base-br-02',
    clip: [0, 0, 1280, 800],
    hide: ['.page-hero figure'],
  },
  {
    size: PHONE,
    path: BR02,
    name: 'base-br-02-phone',
    clip: [0, 0, 390, 844],
    hide: ['.page-hero figure', '[class*="object-tag"]'],
  },
  { size: DESKTOP, path: BR05, name: 'strip-br-05', clip: [0, 578, 1280, 222] },
  { size: PHONE, path: BR05, name: 'bar-br-05-phone', clip: [0, 786, 390, 58] },
  {
    size: DESKTOP,
    path: '/404.html',
    name: 'base-404',
    clip: [0, 0, 1280, 800],
    hide: ['.not-found__loaf'],
  },
  {
    size: PHONE,
    path: '/404.html',
    name: 'base-404-phone',
    clip: [0, 0, 390, 844],
    hide: ['.not-found__loaf', '.site-footer'],
  },
  {
    size: DESKTOP,
    path: '/datenschutz/',
    name: 'legal-sections',
    selector: '.legal-page__sections',
  },
  {
    size: PHONE,
    path: '/datenschutz/',
    name: 'legal-sections-phone',
    selector: '.legal-page__sections',
  },
  { size: DESKTOP, path: '/datenschutz/', name: 'base-legal', clip: [0, 0, 1280, 240] },
  { size: PHONE, path: '/datenschutz/', name: 'base-legal-phone', clip: [0, 0, 390, 150] },
];

const CLEAR_GROUND =
  'html,body{background:transparent!important}' +
  'body::before,body::after,html::before,html::after{display:none!important}';

for (const job of jobs) {
  if (onlyThese.length > 0 && !onlyThese.includes(job.name)) continue;
  const [width, height] = job.size;
  // The sandbox runs Chromium in one process: a new browser per context.
  const browser = await chromium.launch({ args: CHROMIUM_ARGS });
  try {
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 2,
      reducedMotion: 'reduce',
      isMobile: width < 600,
      hasTouch: width < 600,
    });
    await serveDist(context, { distDir: 'dist', includeTest: true });
    const page = await context.newPage();
    await page.goto(ORIGIN + job.path, { waitUntil: 'load' });
    const hidden = (job.hide ?? []).map((selector) => `${selector}{visibility:hidden!important}`);
    await page.addStyleTag({ content: CLEAR_GROUND + hidden.join('') });
    await page.waitForTimeout(700);
    let clip;
    if (job.clip) {
      const [x, y, w, h] = job.clip;
      clip = { x, y, width: w, height: h };
    } else {
      const matches = page.locator(job.selector);
      let target;
      for (let index = 0; index < (await matches.count()); index += 1) {
        if (await matches.nth(index).isVisible()) {
          target = matches.nth(index);
          break;
        }
      }
      if (!target) throw new Error(`nothing visible for ${job.selector}`);
      const box = await target.boundingBox();
      const pad = job.pad ?? 0;
      clip = {
        x: box.x - pad,
        y: box.y - pad,
        width: box.width + 2 * pad,
        height: box.height + 2 * pad,
      };
    }
    const shot = await page.screenshot({ omitBackground: true, clip });
    const written = await sharp(shot).webp({ quality: 86 }).toFile(`${outDir}/${job.name}.webp`);
    console.log(
      job.name,
      `${written.width / 2} × ${written.height / 2}`,
      `${Math.round(written.size / 1024)} kB`,
      `at ${Math.round(clip.x)}, ${Math.round(clip.y)}`,
    );
  } catch (error) {
    console.log('FAILED', job.name, error.message);
  }
  await browser.close().catch(() => {});
}
