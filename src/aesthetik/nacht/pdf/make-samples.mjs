// Prints the sample PDFs of the test page /aesthetik/nacht/pdf/ and the
// pictures beside them. Run in a build copy after `npm run build` and
// `npm run build:aesthetik`:
//
//   node src/aesthetik/nacht/pdf/make-samples.mjs
//
// - samples/<name>.pdf: every sheet of the page ([data-sample]) alone on an A4
//   page, through Chromium's printToPDF, as scripts/build-pdfs.mjs does it.
//   Fails when a sheet overflows its page or a PDF has more than one page.
// - assets/heute-<sheet>.webp: today's sheets, from dist/pdf/<sheet>/.
// - assets/pruef-*.webp: the pictures of the check (part 1 of the page): cut-outs
//   of today's sheets and of the recipe page beside them.
// - .shots/nacht/pdf/<name>.png: the samples as pictures, for looking at.
// It also prints how much of each sheet is ink (mean darkness of the page).
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { CHROMIUM_ARGS, ORIGIN, PROJECT_ROOT, serveDist } from '../../../../scripts/serve-dist.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SHOTS = join(PROJECT_ROOT, '.shots', 'nacht', 'pdf');
const PAGE = { width: 794, height: 1123 };
const TODAY = ['br-01-weizenbrot', 'br-04-saatenbrot-nacht-2x', 'br-07-ciabatta'];
mkdirSync(join(HERE, 'samples'), { recursive: true });
mkdirSync(join(HERE, 'assets'), { recursive: true });
mkdirSync(SHOTS, { recursive: true });

/** One Chromium per page: a single-process browser dies with its context. */
async function withPage(distDir, path, work) {
  const browser = await chromium.launch({ args: CHROMIUM_ARGS });
  try {
    const context = await browser.newContext({
      baseURL: ORIGIN,
      viewport: PAGE,
      deviceScaleFactor: 2,
      reducedMotion: 'reduce',
    });
    await serveDist(context, { distDir });
    const page = await context.newPage();
    await page.goto(path, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    return await work(page, context);
  } finally {
    await browser.close();
  }
}

const names = await withPage('dist-aesthetik', '/aesthetik/nacht/pdf/', (page) =>
  page.evaluate(() =>
    [...document.querySelectorAll('[data-sample]')].map((el) => el.dataset.sample),
  ),
);
const only = process.argv[2];
const failures = [];
for (const name of names.filter((candidate) => !only || candidate.includes(only))) {
  await withPage('dist-aesthetik', '/aesthetik/nacht/pdf/', async (page, context) => {
    // The sheet alone on the page: everything else of the test page goes.
    const overflow = await page.evaluate((sample) => {
      const sheet = document.querySelector(`[data-sample="${sample}"]`).firstElementChild;
      const style = document.createElement('style');
      style.textContent =
        '@page{size:A4;margin:0}html,body{margin:0!important;padding:0!important;background:#fff!important;min-height:0!important}' +
        'body::before,body::after,html::before,html::after{display:none!important}' +
        '*{-webkit-print-color-adjust:exact;print-color-adjust:exact}';
      document.head.append(style);
      document.body.replaceChildren(sheet);
      // What the sheet would clip: any box that ends outside of its parent zone.
      const problems = [];
      for (const zone of sheet.querySelectorAll('[data-fit-zone]')) {
        if (zone.scrollHeight > zone.clientHeight + 1)
          problems.push(
            `${zone.dataset.fitZone} overflows by ${zone.scrollHeight - zone.clientHeight}px`,
          );
        if (zone.scrollWidth > zone.clientWidth + 1)
          problems.push(
            `${zone.dataset.fitZone} is ${zone.scrollWidth - zone.clientWidth}px too wide`,
          );
      }
      return problems.join('; ');
    }, name);
    if (overflow) failures.push(`${name}: ${overflow}`);
    await page.evaluate(() => document.fonts.ready);
    const session = await context.newCDPSession(page);
    const { data } = await session.send('Page.printToPDF', {
      printBackground: true,
      preferCSSPageSize: true,
      transferMode: 'ReturnAsBase64',
    });
    const pdf = Buffer.from(data, 'base64');
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page(?![A-Za-z])/g) ?? []).length;
    if (pages !== 1) failures.push(`${name}: ${pages} pages`);
    writeFileSync(join(HERE, 'samples', `${name}.pdf`), pdf);
    await page.screenshot({ path: join(SHOTS, `${name}.png`), clip: { x: 0, y: 0, ...PAGE } });
    console.log(`${name}.pdf (${Math.round(pdf.length / 1024)} kb)${overflow ? ' OVERFLOW' : ''}`);
  });
}

if (!only) {
  for (const sheet of TODAY) {
    await withPage('dist', `/pdf/${sheet}/`, async (page) => {
      const shot = await page.screenshot({ type: 'png' });
      writeFileSync(join(SHOTS, `heute-${sheet}.png`), shot);
      await sharp(shot)
        .resize({ width: 1000 })
        .webp({ quality: 80 })
        .toFile(join(HERE, 'assets', `heute-${sheet}.webp`));
      console.log(`heute-${sheet}.webp`);
    });
  }
}

/** Mean darkness of a picture in percent: what a printer has to cover. */
async function coverage(png) {
  const { channels } = await sharp(png).greyscale().stats();
  return Math.round((1 - channels[0].mean / 255) * 1000) / 10;
}

if (!only) {
  const cut = (name, shot) =>
    sharp(shot)
      .webp({ quality: 82 })
      .toFile(join(HERE, 'assets', `pruef-${name}.webp`));
  // Today's sheets: cut-outs in CSS px of the 794 × 1123 print page.
  const SHEET_CUTS = [
    {
      sheet: 'br-01-weizenbrot',
      name: 'wand-blatt',
      clip: { x: 0, y: 700, width: 260, height: 170 },
    },
    {
      sheet: 'br-01-weizenbrot',
      name: 'liste-blatt',
      clip: { x: 10, y: 168, width: 240, height: 226 },
    },
    {
      sheet: 'br-01-weizenbrot',
      name: 'hand-blatt',
      clip: { x: 270, y: 20, width: 524, height: 300 },
    },
    {
      sheet: 'br-07-ciabatta',
      name: 'ziffern-blatt',
      clip: { x: 290, y: 466, width: 440, height: 72 },
    },
    {
      sheet: 'br-07-ciabatta',
      name: 'ziffern-behoben',
      clip: { x: 290, y: 466, width: 440, height: 72 },
      css: '.notes{font-feature-settings:"calt" 0}',
    },
    {
      sheet: 'br-04-saatenbrot-nacht-2x',
      name: 'schaetzung-blatt',
      clip: { x: 270, y: 690, width: 524, height: 190 },
    },
  ];
  for (const { sheet, name, clip, css } of SHEET_CUTS) {
    await withPage('dist', `/pdf/${sheet}/`, async (page) => {
      if (css) await page.addStyleTag({ content: css });
      await cut(name, await page.screenshot({ clip }));
    });
  }
  // The recipe page as it is now, at 1280.
  const boxOf = (page, selector) =>
    page.evaluate((query) => {
      const element = [...document.querySelectorAll(query)].find((el) => el.offsetParent !== null);
      const box = element.getBoundingClientRect();
      return { x: box.x + scrollX, y: box.y + scrollY, width: box.width, height: box.height };
    }, selector);
  const SITE_CUTS = [
    {
      name: 'wand-seite',
      selector: '.parts-list__table',
      frame: () => ({ x: 40, y: 1560, width: 260, height: 170 }),
    },
    {
      name: 'liste-seite',
      selector: '.parts-list__table',
      frame: (b) => ({ x: b.x - 12, y: b.y - 72, width: b.width + 24, height: b.height + 124 }),
    },
    {
      name: 'anhaenger-seite',
      selector: '.object-tag',
      frame: (b) => ({ x: b.x - 30, y: b.y - 40, width: b.width + 60, height: b.height + 60 }),
    },
    {
      name: 'hand-seite',
      selector: '.work-plan__note',
      frame: (b) => ({ x: 470, y: b.y - 110, width: 770, height: 230 }),
    },
    {
      name: 'kasten-seite',
      selector: '.step-carousel__box',
      frame: (b) => ({ x: b.x - 14, y: b.y - 14, width: b.width + 28, height: b.height + 28 }),
    },
    {
      name: 'zeitplan-seite',
      selector: '.schedule__horizontal',
      frame: (b) => ({ x: 20, y: b.y - 10, width: 1240, height: b.height + 20 }),
    },
  ];
  for (const { name, selector, frame } of SITE_CUTS) {
    const browser = await chromium.launch({ args: CHROMIUM_ARGS });
    try {
      const context = await browser.newContext({
        baseURL: ORIGIN,
        viewport: { width: 1280, height: 800 },
        deviceScaleFactor: 2,
        reducedMotion: 'reduce',
      });
      await serveDist(context, { distDir: 'dist' });
      const page = await context.newPage();
      await page.goto('/rezepte/br-01-weizenbrot/', { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(800);
      const clip = frame(await boxOf(page, selector));
      await cut(name, await page.screenshot({ clip, fullPage: true }));
      console.log(`pruef-${name}.webp`);
    } finally {
      await browser.close();
    }
  }
  for (const name of [...TODAY.map((sheet) => `heute-${sheet}`), ...names]) {
    console.log(`ink ${name}: ${await coverage(join(SHOTS, `${name}.png`))} %`);
  }
}

if (failures.length > 0) {
  console.error(`make-samples failed:\n  ${failures.join('\n  ')}`);
  process.exitCode = 1;
}
