import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { devices, type Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { findTextCollisions, type OverlapFinding, type OverlapOptions } from './overlap-detector';

// Overlap and overflow sweep (Valentin, 2026-12-23, after two bugs on real
// devices: a variant name running into the eye on the iPad mini, a flour name
// running out of its label at 1100px). Every page, every width from 360 to
// 1512px, with the parts a visitor can open: no text may overlap another
// text, an icon or a rule, run out of its box or be cut off. The detector
// itself is tests/overlap-detector.ts.
//
// Widths: every breakpoint of the built CSS (both sides) plus a grid; the
// default grid steps 48px so the suite stays quick, PH4_UE_FULL=1 steps 8px
// (the full sweep, about an hour). PH4_UE_REPORT=<file> writes every finding
// as JSON instead of failing (for the review boards).
//
// Two kinds of device per width: a mouse (hover, fine pointer) from 360 to
// 1512px and a touch device (no hover, coarse pointer: the eyes of the flour
// finder, the phone layouts) from 360 to 1366px. Phones on their side get the
// bake mode, swept separately.
//
// The home FAQ: every answer in the full run, every fifth in the default run.

const FULL = process.env.PH4_UE_FULL === '1';
const REPORT = process.env.PH4_UE_REPORT;
/** PH4_UE_SHOTS=<dir>: a cut-out of the first sighting of every finding, the spot outlined. */
const SHOTS = process.env.PH4_UE_SHOTS;
const STEP = FULL ? 8 : 48;
/** The opened states (equipment sheets, answers, variants …) step coarser in the default suite. */
const STATE_STEP = FULL ? 8 : 112;
const MIN_WIDTH = 360;
const MAX_WIDTH = 1512;
const MAX_TOUCH_WIDTH = 1366;

/** Things that overlap on purpose. Each entry says why. */
const ALLOW: string[] = [
  // Hand notes are written over drawings and photos (MarginNote, SPEC "Randnotiz").
  '.margin-note',
  '.hand-note',
  // Stamps and tags pressed onto photos and drawings ("foto folgt", draft stamp).
  '.photo-pending-tag',
  '.draft-tag',
  // Decorative texture and paper layers carry no text of their own.
  '[data-texture]',
  // The skip link sits off-screen until it is focused.
  '.skip-link',
];

/** Boxes whose text runs past their edge on purpose. */
const ALLOW_OVERFLOW: string[] = [
  // The schedule's short evening day: its label ("vorabend") hangs on past the narrow day, under the tick.
  '.sh__day--short',
];

/** Pairs that may touch: [text inside, other party]. */
const ALLOW_PAIRS: [string, string][] = [];

/** Every width a media query of the built pages switches at, both sides of it. */
function breakpoints(): number[] {
  const dist = join(process.cwd(), 'dist');
  const files = [
    ...readdirSync(join(dist, '_astro'))
      .filter((name) => name.endsWith('.css'))
      .map((name) => join(dist, '_astro', name)),
    ...PAGES.filter((path) => !path.includes('gibt-es-nicht')).map((path) =>
      join(dist, path, 'index.html'),
    ),
  ];
  const found = new Set<number>();
  for (const file of files) {
    const text = readFileSync(file, 'utf8');
    for (const media of text.matchAll(/@media[^{]{0,200}/g)) {
      for (const match of media[0].matchAll(
        /(min-width:|max-width:|width\s*(?:<=|>=|<|>))\s*(\d+(?:\.\d+)?)px/g,
      )) {
        const px = Math.round(Number(match[2]));
        const operator = match[1].replace(/\s/g, '');
        if (operator === 'max-width:' || operator === 'width<=' || operator === 'width>')
          found.add(px).add(px + 1);
        else found.add(px - 1).add(px);
      }
    }
  }
  return [...found];
}

function widths(max: number, step = STEP): number[] {
  const all = new Set<number>();
  for (let width = MIN_WIDTH; width <= max; width += step) all.add(width);
  all.add(max);
  for (const width of breakpoints()) if (width >= MIN_WIDTH && width <= max) all.add(width);
  // The widths of the two bugs that started this sweep.
  for (const width of [768, 1100]) if (width <= max) all.add(width);
  return [...all].sort((a, b) => a - b);
}

const PAGES = [
  '/',
  '/mehl/',
  '/starter/',
  '/rezepte/br-01-weizenbrot/',
  '/rezepte/br-02-halbvollkornbrot/',
  '/rezepte/br-03-weizenroggenbrot/',
  '/rezepte/br-04-saatenbrot/',
  '/rezepte/br-05-sauerteig-toast/',
  '/rezepte/br-06-focaccia/',
  '/rezepte/br-07-ciabatta/',
  '/impressum/',
  '/datenschutz/',
  '/gibt-es-nicht/',
];

interface State {
  name: string;
  /** Brings the page into the state; returns the overlay to scope to, if any. */
  enter: (page: Page) => Promise<string | null | void>;
  /** Run again after every resize (the state may be undone by a layout change). */
  sticky?: boolean;
}

/**
 * Waits until the layout stands still: two frames, then until a sample of
 * element positions is the same twice, 80ms and two frames apart (some
 * layouts follow a resize with a script a little later), at most about 2s.
 */
const settle = (page: Page) =>
  page.evaluate(async () => {
    const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
    const pause = () => new Promise((resolve) => setTimeout(resolve, 80));
    const elements = [...document.querySelectorAll('body *')];
    const sample = elements.filter((_, index) => index % 7 === 0);
    const signature = () =>
      [
        document.documentElement.scrollHeight,
        ...sample.map((element) => {
          const rect = element.getBoundingClientRect();
          return `${Math.round(rect.left)},${Math.round(rect.top)},${Math.round(rect.width)}`;
        }),
      ].join('|');
    await frame();
    await frame();
    let last = signature();
    for (let round = 0; round < 18; round += 1) {
      // A pause and two whole frames: a ResizeObserver runs only after a
      // frame's layout, and a busy machine draws frames late.
      await pause();
      await frame();
      await frame();
      const now = signature();
      if (now === last) return;
      last = now;
    }
  });

async function openDisclosures(page: Page) {
  await page.evaluate(() => {
    document.querySelectorAll('details').forEach((details) => (details.open = true));
    document
      .querySelectorAll<HTMLButtonElement>(
        'button[aria-expanded="false"]:not([data-morph-nav-toggle]):not([aria-haspopup])',
      )
      .forEach((button) => {
        if (button.closest('.home-lessons, [data-tool-sheet]')) return;
        if (button.checkVisibility()) button.click();
      });
  });
}

async function statesFor(page: Page, path: string, touch: boolean): Promise<State[]> {
  const states: State[] = [
    { name: 'default', enter: async () => {} },
    { name: 'opened', enter: openDisclosures },
    {
      name: 'menu',
      enter: async (p) => {
        const toggle = p.locator('[data-morph-nav-toggle]').first();
        if (!(await toggle.isVisible())) return null;
        await toggle.click();
        return '#morph-nav-panel';
      },
    },
  ];
  if (path === '/') {
    const tools = await page.locator('.tool-wall__piece').count();
    for (let index = 0; index < tools; index += 1) {
      states.push({
        name: `equipment-${index + 1}`,
        enter: (p) => p.locator('.tool-wall__piece').nth(index).click(),
      });
    }
    const picks = await page
      .locator('.home-lessons [data-lessons-pick]')
      .evaluateAll((lines) => lines.map((line) => line.getAttribute('data-lessons-pick')!));
    for (const pick of picks.filter((_, index) => FULL || index % 5 === 0)) {
      states.push({
        name: `faq-${pick}`,
        enter: (p) =>
          p.evaluate((id) => {
            const line = document.querySelector<HTMLElement>(`[data-lessons-pick="${id}"]`)!;
            // Its topic first, when the line sits in a closed group.
            const group = line.closest('[data-lessons-off]');
            if (group) {
              const tab = document.querySelector<HTMLElement>(
                `.home-lessons [role="tab"][aria-controls="${group.id}"]`,
              );
              tab?.click();
            }
            line.click();
          }, pick),
      });
    }
  }
  if (path === '/mehl/') {
    const bags = await page
      .locator('[data-flour-finder] [data-bag]')
      .evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).value));
    const choose = (values: string[]) => (p: Page) =>
      p.evaluate((wanted) => {
        document
          .querySelectorAll<HTMLInputElement>('[data-flour-finder] [data-bag]')
          .forEach((input) => {
            if (input.checked !== wanted.includes(input.value)) input.click();
          });
      }, values);
    for (const bag of bags) states.push({ name: `flour-${bag}`, enter: choose([bag]) });
    states.push({ name: 'flour-all', enter: choose(bags) });
    if (touch) {
      states.push({
        name: 'photo-overlay',
        enter: async (p) => {
          const eye = p.locator('[data-photo-eye]:visible').first();
          if (!(await eye.count())) return null;
          await eye.click();
          return '[data-photo-overlay]';
        },
      });
    }
  }
  if (path.startsWith('/rezepte/')) {
    const options = await page.evaluate(() => {
      const values = (kind: string) => [
        ...new Set(
          [...document.querySelectorAll<HTMLElement>(`[data-recipe-option="${kind}"]`)].map(
            (button) => button.dataset.value!,
          ),
        ),
      ];
      return { variants: values('variant'), plans: values('plan'), factors: values('factor') };
    });
    const variants = options.variants.length ? options.variants : [''];
    const pick = (kind: string, value: string) => (p: Page) =>
      p.evaluate(
        ([k, v]) =>
          document
            .querySelector<HTMLButtonElement>(`[data-recipe-option="${k}"][data-value="${v}"]`)
            ?.click(),
        [kind, value],
      );
    for (const variant of variants) {
      for (const plan of options.plans) {
        states.push({
          name: `variant-${variant || 'one'}-${plan}`,
          enter: async (p) => {
            if (variant) await pick('variant', variant)(p);
            await pick('plan', plan)(p);
            await openDisclosures(p);
          },
        });
      }
    }
    for (const factor of options.factors.filter((value) => value !== '1')) {
      states.push({
        name: `factor-${factor}`,
        enter: async (p) => {
          await pick('factor', factor)(p);
          await openDisclosures(p);
        },
      });
    }
  }
  return states;
}

interface Hit extends OverlapFinding {
  page: string;
  device: string;
  state: string;
  width: number;
}

async function sweep(
  page: Page,
  path: string,
  device: string,
  sizes: [number, number][],
  stateSizes: [number, number][],
  touch: boolean,
) {
  const hits: Hit[] = [];
  await page.setViewportSize({ width: sizes[0][0], height: sizes[0][1] });
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  const states = await statesFor(page, path, touch);
  for (const state of states) {
    await page.setViewportSize({ width: sizes[0][0], height: sizes[0][1] });
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await settle(page);
    let scope = (await state.enter(page)) ?? null;
    if (state.name === 'menu' && !scope) continue;
    for (const [width, height] of state.name === 'default' ? sizes : stateSizes) {
      await page.setViewportSize({ width, height });
      await settle(page);
      if (state.sticky) scope = (await state.enter(page)) ?? scope;
      const options: OverlapOptions = {
        allow: ALLOW,
        allowPairs: ALLOW_PAIRS,
        allowOverflow: ALLOW_OVERFLOW,
        scope,
      };
      const found = await page.evaluate(findTextCollisions, options);
      for (const finding of found) await shoot(page, path, device, state.name, width, finding);
      found.forEach((finding) => {
        hits.push({ ...finding, page: path, device, state: state.name, width });
      });
    }
  }
  return hits;
}

const shotKeys = new Set<string>();
async function shoot(
  page: Page,
  path: string,
  device: string,
  state: string,
  width: number,
  finding: OverlapFinding,
) {
  if (!SHOTS) return;
  const key = `${path}|${device}|${finding.kind}|${finding.where}|${finding.text}|${finding.other}`;
  if (shotKeys.has(key)) return;
  shotKeys.add(key);
  const [x, y, w, h] = finding.at;
  await page.evaluate(([left, top, boxWidth, boxHeight]) => {
    const mark = document.createElement('div');
    mark.id = 'ue-mark';
    Object.assign(mark.style, {
      position: 'absolute',
      left: `${left - 3}px`,
      top: `${top - 3}px`,
      width: `${boxWidth + 6}px`,
      height: `${boxHeight + 6}px`,
      outline: '2px solid #f0f',
      zIndex: '2147483647',
      pointerEvents: 'none',
    });
    document.body.append(mark);
  }, finding.at);
  const margin = 80;
  const clip = {
    x: Math.max(0, x - margin),
    y: Math.max(0, y - margin),
    width: w + 2 * margin,
    height: Math.min(h + 2 * margin, 1200),
  };
  const name = `${slug(path)}-${device}-${shotKeys.size}-${finding.kind}-${width}-${state}`.replace(
    /[^\w.-]+/g,
    '_',
  );
  mkdirSync(SHOTS, { recursive: true });
  writeFileSync(join(SHOTS, `${name}.txt`), JSON.stringify(finding, null, 1));
  await page.screenshot({ path: join(SHOTS, `${name}.png`), clip, fullPage: true }).catch(() => {});
  await page.evaluate(() => document.getElementById('ue-mark')?.remove());
}

/** One line per finding, the widths folded into ranges. */
function summarise(hits: Hit[]): string[] {
  const groups = new Map<string, number[]>();
  for (const hit of hits) {
    const key = `${hit.page} [${hit.device}/${hit.state}] ${hit.kind}: ${hit.where} "${hit.text}" ↔ ${hit.other}`;
    groups.set(key, [...(groups.get(key) ?? []), hit.width]);
  }
  return [...groups].map(([key, list]) => {
    const sorted = [...new Set(list)].sort((a, b) => a - b);
    return `${key} @ ${sorted[0]}–${sorted.at(-1)}px (${sorted.length} widths)`;
  });
}

function record(name: string, hits: Hit[]) {
  if (!REPORT) return;
  const file = REPORT.replace(/\.json$/, `-${name}.json`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(hits, null, 1));
}

const slug = (path: string) => path.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'home';

test.describe('overlap detector', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'runs once, in the desktop project');
  });
  // The sweep passes only if the detector still sees: one planted fault of
  // each kind on a quiet page.
  test('finds a planted fault of every kind', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 900 });
    await page.goto('/impressum/');
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => {
      const planted = document.createElement('div');
      planted.style.cssText = 'position: absolute; left: 0; top: 0; font: 16px/1.2 serif';
      planted.innerHTML = `
        <p id="text-a" style="position: absolute; left: 20px; top: 300px; margin: 0">overlap one</p>
        <p id="text-b" style="position: absolute; left: 40px; top: 304px; margin: 0">overlap two</p>
        <div id="boxed" style="position: absolute; left: 20px; top: 400px; width: 60px; border: 1px solid; white-space: nowrap">much too long label</div>
        <div id="cut" style="position: absolute; left: 20px; top: 500px; width: 60px; overflow: hidden; white-space: nowrap">clipped label text</div>
        <div style="position: absolute; left: 20px; top: 600px">icon<svg style="position: absolute; left: 10px; top: 0" width="20" height="20"><circle cx="10" cy="10" r="9" /></svg></div>
        <div style="position: absolute; left: 20px; top: 700px">struck<div style="position: absolute; left: 0; right: 0; top: 9px; height: 1px; background: #000"></div></div>`;
      document.body.append(planted);
    });
    const findings = await page.evaluate(findTextCollisions, {
      allow: [],
      allowPairs: [],
      allowOverflow: [],
      scope: null,
    });
    const seen = (kind: string, text: string) =>
      findings.some((finding) => finding.kind === kind && finding.text.includes(text));
    expect(seen('text-text', 'overlap one')).toBe(true);
    expect(seen('overflow', 'much too long label')).toBe(true);
    expect(seen('clipped', 'clipped label text')).toBe(true);
    expect(seen('text-icon', 'icon')).toBe(true);
    expect(seen('text-line', 'struck')).toBe(true);
  });
});

test.describe('overlap sweep', () => {
  // One run per page and device; the sweep has its own widths.
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'runs once, in the desktop project');
  });
  test.describe.configure({ mode: 'parallel' });
  test.use({ contextOptions: { reducedMotion: 'reduce' } });

  for (const path of PAGES) {
    test(`mouse: ${path}`, async ({ page }) => {
      test.setTimeout(FULL ? 3_600_000 : 600_000);
      const size = (width: number): [number, number] => [width, 900];
      const hits = await sweep(
        page,
        path,
        'mouse',
        widths(MAX_WIDTH).map(size),
        widths(MAX_WIDTH, STATE_STEP).map(size),
        false,
      );
      record(`mouse-${slug(path)}`, hits);
      if (!REPORT) expect(summarise(hits)).toEqual([]);
    });
  }
});

test.describe('overlap sweep, touch', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'runs once, in the desktop project');
  });
  test.describe.configure({ mode: 'parallel' });
  test.use({
    userAgent: devices['Pixel 7'].userAgent,
    // Touch without the mobile viewport: the detector briefly sets turned
    // text upright, and a mobile Chromium widens its layout viewport for
    // anything that sticks out meanwhile (and keeps it wide). hasTouch alone
    // gives the touch media queries (hover: none, pointer: coarse).
    isMobile: false,
    hasTouch: true,
    deviceScaleFactor: 1,
    contextOptions: { reducedMotion: 'reduce' },
  });

  for (const path of PAGES) {
    test(`touch: ${path}`, async ({ page }) => {
      test.setTimeout(FULL ? 3_600_000 : 600_000);
      // Upright: phones and tablets; tall enough never to be a phone on its side.
      const size = (width: number): [number, number] => [width, Math.max(900, width + 200)];
      const hits = await sweep(
        page,
        path,
        'touch',
        widths(MAX_TOUCH_WIDTH).map(size),
        widths(MAX_TOUCH_WIDTH, STATE_STEP).map(size),
        true,
      );
      record(`touch-${slug(path)}`, hits);
      if (!REPORT) expect(summarise(hits)).toEqual([]);
    });
  }

  for (const path of PAGES.filter((route) => route.startsWith('/rezepte/'))) {
    test(`phone on its side, bake mode: ${path}`, async ({ page }) => {
      test.setTimeout(600_000);
      const hits: Hit[] = [];
      for (const [width, height] of [
        [568, 320],
        [667, 375],
        [812, 375],
        [844, 390],
        [852, 393],
        [915, 412],
        [932, 430],
      ] as [number, number][]) {
        await page.setViewportSize({ width, height });
        await page.goto(path);
        const dialog = page.locator('[data-bake-mode]');
        if ((await dialog.getAttribute('open')) === null) {
          // Closed earlier on this page ("zur seite"): turn the phone upright and back.
          await page.setViewportSize({ width: height, height: width });
          await settle(page);
          await page.setViewportSize({ width, height });
        }
        await expect(dialog).toHaveAttribute('open', '');
        await settle(page);
        for (let step = 0; step < 40; step += 1) {
          const options: OverlapOptions = {
            allow: ALLOW,
            allowPairs: ALLOW_PAIRS,
            allowOverflow: ALLOW_OVERFLOW,
            scope: '[data-bake-mode]',
          };
          const found = await page.evaluate(findTextCollisions, options);
          for (const finding of found) {
            await shoot(page, path, `side-${width}x${height}`, `bake-${step + 1}`, width, finding);
            hits.push({
              ...finding,
              page: path,
              device: `side-${width}x${height}`,
              state: `bake-${step + 1}`,
              width,
            });
          }
          const next = page.locator('[data-bake-next]');
          const position = await page.locator('[data-bake-pos]').textContent();
          if ((await dialog.getAttribute('open')) === null) break;
          if (!(await next.isVisible()) || (await next.isDisabled())) break;
          await next.click();
          await settle(page);
          if ((await page.locator('[data-bake-pos]').textContent()) === position) break;
        }
      }
      record(`bake-${slug(path)}`, hits);
      if (!REPORT) expect(summarise(hits)).toEqual([]);
    });
  }
});
