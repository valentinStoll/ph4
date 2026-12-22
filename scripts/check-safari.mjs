// WebKit (Safari engine) check against Chromium. Read-only: changes nothing in src/.
// Needs the Playwright WebKit build, which cannot start inside the Claude sandbox
// (its XPC helper processes are refused). Run it in your own terminal:
//   npm run build
//   PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers npx playwright install webkit
//   PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node scripts/check-safari.mjs webkit
//   PLAYWRIGHT_BROWSERS_PATH=.playwright-browsers node scripts/check-safari.mjs chromium
// For home, a recipe, starter and flour at 1512 (desktop Safari) and 390 (iPhone 15
// profile, also with reduced motion) it saves a full-page and a first-screen shot to
// .shots/technik/safari/<engine>/ and prints a JSON probe per page:
// fonts (status of every face, missing glyph fallbacks for the hand), CSS support
// (:has, mask, dvh, range media queries, view transitions), the canvas loaf
// (raw -> baking -> baked), the hanging tags (running animations), MorphNav
// open/close, the FAQ filter (:has driven) and sticky elements.
// Emulation is not a real iPhone: no Safari UI bars, no real touch, no iOS font stack.
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(PROJECT_ROOT, '.playwright-browsers');
const { chromium, webkit, devices } = await import('@playwright/test');
const { CHROMIUM_ARGS, ORIGIN, basePath, serveDist } = await import('./serve-dist.mjs');

const engineName = process.argv[2] === 'chromium' ? 'chromium' : 'webkit';
const engine = engineName === 'webkit' ? webkit : chromium;
const launchArgs = engineName === 'webkit' ? [] : CHROMIUM_ARGS;
const outDir = join(PROJECT_ROOT, '.shots/technik/safari', engineName);
mkdirSync(outDir, { recursive: true });

const ROUTES = {
  home: '',
  recipe: 'rezepte/br-01-weizenbrot/',
  starter: 'starter/',
  mehl: 'mehl/',
};
const PROFILES = {
  1512: {
    viewport: { width: 1512, height: 860 },
    deviceScaleFactor: 2,
    isMobile: false,
    hasTouch: false,
  },
  390:
    engineName === 'webkit'
      ? { ...devices['iPhone 15'], viewport: { width: 390, height: 664 } }
      : {
          viewport: { width: 390, height: 664 },
          deviceScaleFactor: 3,
          isMobile: true,
          hasTouch: true,
        },
};

async function probe(page) {
  return page.evaluate(async () => {
    await document.fonts.ready;
    const faces = [...document.fonts].map(
      (face) => `${face.family} ${face.weight} ${face.style}: ${face.status}`,
    );
    const handText = [...document.querySelectorAll('[class*="margin-note"], [class*="hand"]')]
      .map((el) => el.textContent ?? '')
      .join('')
      .slice(0, 2000);
    const handReady = document.fonts.check("16px 'Leonie Handschrift'", handText || 'abc');
    const supports = {
      has: CSS.supports('selector(:has(a))'),
      mask: CSS.supports('mask-image', 'linear-gradient(#000,#000)'),
      webkitMask: CSS.supports('-webkit-mask-image', 'linear-gradient(#000,#000)'),
      dvh: CSS.supports('height', '100dvh'),
      rangeMediaQuery: matchMedia('(width >= 1px)').matches,
      viewTransitions: typeof document.startViewTransition === 'function',
      textWrapBalance: CSS.supports('text-wrap', 'balance'),
      ascentOverride: (() => {
        try {
          return new FontFace('x', 'url(x)', { ascentOverride: '78%' }).ascentOverride === '78%';
        } catch {
          return false;
        }
      })(),
    };
    const hand = document.querySelector('.margin-note, [class*="margin-note"]');
    const handBox = hand
      ? (() => {
          const rect = hand.getBoundingClientRect();
          const style = getComputedStyle(hand);
          return {
            lineHeight: style.lineHeight,
            fontSize: style.fontSize,
            height: Math.round(rect.height),
          };
        })()
      : null;
    const stickies = [...document.querySelectorAll('*')]
      .filter((el) => ['sticky', 'fixed'].includes(getComputedStyle(el).position))
      .map(
        (el) =>
          `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${getComputedStyle(el).position}`,
      );
    return {
      faces,
      handReady,
      handBox,
      supports,
      stickies,
      animations: document.getAnimations().length,
    };
  });
}

const results = [];
for (const [name, path] of Object.entries(ROUTES)) {
  for (const [width, profile] of Object.entries(PROFILES)) {
    for (const reduced of width === '390' ? [false, true] : [false]) {
      const browser = await engine.launch({ args: launchArgs });
      const context = await browser.newContext({
        ...profile,
        reducedMotion: reduced ? 'reduce' : 'no-preference',
      });
      await serveDist(context);
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', (error) => errors.push(String(error).slice(0, 200)));
      page.on(
        'console',
        (message) => message.type() === 'error' && errors.push(message.text().slice(0, 200)),
      );
      await page.goto(`${ORIGIN}${basePath()}${path}`, { waitUntil: 'load' });
      await page.waitForTimeout(2500);
      const tag = `${name}-${width}${reduced ? '-reduced' : ''}`;
      await page.screenshot({ path: join(outDir, `${tag}-first-screen.png`) });
      const result = { page: name, width: Number(width), reduced, ...(await probe(page)) };

      const loaf = page.locator('[data-oven-spring-loaf]').first();
      if (await loaf.count()) {
        await loaf.scrollIntoViewIfNeeded();
        const states = [];
        for (let index = 0; index < 8; index += 1) {
          states.push(await loaf.getAttribute('data-loaf-state'));
          await page.waitForTimeout(500);
        }
        result.loafStates = [...new Set(states)];
        await loaf.screenshot({ path: join(outDir, `${tag}-loaf.png`) });
      }
      const tagCard = page.locator('.object-tag').first();
      if (await tagCard.count()) {
        result.tagAnimations = await tagCard.evaluate((el) =>
          el
            .getAnimations({ subtree: true })
            .map(
              (animation) =>
                `${animation.animationName ?? animation.constructor.name} ${animation.playState}`,
            ),
        );
      }
      const toggle = page.locator('.morph-nav__toggle');
      if (await toggle.isVisible().catch(() => false)) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await toggle.click();
        await page.waitForTimeout(900);
        result.navOpen = await page.locator('.morph-nav__frame').getAttribute('class');
        await page.screenshot({ path: join(outDir, `${tag}-nav-open.png`) });
        await page.keyboard.press('Escape');
        await page.waitForTimeout(700);
        result.navClosed = await page.locator('.morph-nav__frame').getAttribute('class');
      }
      const filter = page.locator('[data-faq-filter] input').nth(1);
      if (await filter.count()) {
        const before = await page.locator('.home-lessons__topic:visible').count();
        await filter.check({ force: true }).catch(() => {});
        await page.waitForTimeout(300);
        result.faqFilter = {
          topicsBefore: before,
          topicsAfter: await page.locator('.home-lessons__topic:visible').count(),
        };
      }
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight) {
          window.scrollTo(0, y);
          await new Promise((done) => setTimeout(done, 80));
        }
        window.scrollTo(0, 0);
      });
      await page.waitForTimeout(1200);
      await page.screenshot({ path: join(outDir, `${tag}-full.png`), fullPage: true });
      result.errors = errors;
      results.push(result);
      process.stderr.write(`ok ${tag}\n`);
      await browser.close();
    }
  }
}
console.log(JSON.stringify({ engine: engineName, results }, null, 2));
