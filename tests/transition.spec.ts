import AxeBuilder from '@axe-core/playwright';
import { mkdirSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { settleAnimations, waitForScrollEnd } from './helpers';
import { basePath } from '../scripts/serve-dist.mjs';

// Page transition (task 3.5): Astro View Transitions + blue wipe
// (src/lib/pageWipe.ts), client-side navigation between home and recipe.
const HOME = basePath();
const BR01 = `${basePath()}rezepte/br-01-weizenbrot/`;
const WIPE = '.page-wipe';
const FRAMES_DIR = '.shots/3.5/frames';

const isReduced = (projectName: string) => projectName.endsWith('-reduced');
const isMobile = (projectName: string) => projectName.startsWith('mobile');

async function openHome(page: Page) {
  await page.goto(HOME);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => ((window as unknown as { __marker: number }).__marker = 1));
}

const sameDocument = (page: Page) =>
  page.evaluate(() => (window as unknown as { __marker?: number }).__marker === 1);

/** Records the wipe panel's covered fraction (`scale`: 1 = full cover, from translateX) and visibility on every frame. */
async function recordWipe(page: Page) {
  await page.evaluate(() => {
    const samples: { scale: number; visible: boolean }[] = [];
    (window as unknown as { __wipe: typeof samples }).__wipe = samples;
    const tick = () => {
      const panel = document.querySelector('.page-wipe');
      if (panel) {
        const style = getComputedStyle(panel);
        samples.push({
          scale: 1 - Math.min(1, Math.abs(new DOMMatrixReadOnly(style.transform).e) / innerWidth),
          visible: style.visibility === 'visible',
        });
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

const wipeSamples = (page: Page) =>
  page.evaluate(
    () => (window as unknown as { __wipe: { scale: number; visible: boolean }[] }).__wipe,
  );

/** The wipe panel is gone (never created under reduced motion) or hidden. */
const waitForWipeGone = (page: Page) =>
  expect
    .poll(() =>
      page.evaluate(() => {
        const panel = document.querySelector('.page-wipe');
        return !panel || getComputedStyle(panel).visibility === 'hidden';
      }),
    )
    .toBe(true);

/** A row of the recipe list: this one way is "the row opens" (src/lib/rowOpens.ts), without the wipe. */
async function clickRecipe(page: Page) {
  await page.locator(`[data-recipe-row][href$="rezepte/br-01-weizenbrot/"]`).click();
}

/** The same recipe through its link in the MorphNav: every way but a list row is the wipe. */
async function followNavLink(page: Page) {
  const toggle = page.locator('[data-morph-nav-toggle]');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.locator('[role="dialog"] .morph-nav__link', { hasText: 'Weizenbrot' }).first().click();
}

test('home to recipe and back without reload; the wipe covers and uncovers', async ({
  page,
}, testInfo) => {
  const reduced = isReduced(testInfo.project.name);
  await openHome(page);
  await recordWipe(page);
  await followNavLink(page);
  await expect(page).toHaveURL(BR01);
  await expect(page.locator('h1#recipe-title')).toBeVisible();
  expect(await sameDocument(page)).toBe(true);

  // Wait until the wipe (if any) is over.
  await waitForWipeGone(page);
  const samples = await wipeSamples(page);
  if (reduced) {
    expect(samples.filter((sample) => sample.visible)).toHaveLength(0);
    expect(await page.locator(WIPE).count()).toBe(0);
  } else {
    const visible = samples.filter((sample) => sample.visible);
    expect(visible.length).toBeGreaterThan(10);
    expect(Math.max(...visible.map((sample) => sample.scale))).toBeGreaterThan(0.99);
    // Mid-wipe frames exist on the way in and out.
    expect(
      visible.filter((sample) => sample.scale > 0.05 && sample.scale < 0.95).length,
    ).toBeGreaterThan(4);
    // Gone afterwards: hidden, no running animation.
    expect(await page.locator(WIPE).evaluate((el) => getComputedStyle(el).visibility)).toBe(
      'hidden',
    );
    expect(await page.locator(WIPE).evaluate((el) => el.getAnimations().length)).toBe(0);
  }

  await page.goBack();
  await expect(page).toHaveURL(HOME);
  await expect(page.locator('[data-recipe-row]').first()).toBeVisible();
  expect(await sameDocument(page)).toBe(true);
});

test('reveal headings and starter jar work after client-side navigation', async ({
  page,
}, testInfo) => {
  const reduced = isReduced(testInfo.project.name);
  await openHome(page);
  await clickRecipe(page);
  await expect(page).toHaveURL(BR01);
  const title = page.locator('h1#recipe-title');
  await expect(title).toHaveAttribute('data-revealed', '');
  await expect(title).toHaveAttribute('data-reveal-done', '', { timeout: 6000 });
  if (!reduced) {
    expect(
      await page.evaluate(() => document.documentElement.classList.contains('reveal-armed')),
    ).toBe(true);
  }
  expect(
    await page.evaluate(() => document.documentElement.hasAttribute('data-reveal-ready')),
  ).toBe(true);

  await page.goBack();
  await expect(page).toHaveURL(HOME);
  // Mobile shows a static compact starter box instead of the animated jar.
  const jar = page.locator('[data-starter-jar]:visible').first();
  if (reduced || isMobile(testInfo.project.name)) return;
  await jar.scrollIntoViewIfNeeded();
  // The stippled jar (N2-01b, Valentin 2026-12-22) starts again on the returned page.
  const state = () => jar.locator('[data-stipple-film]').getAttribute('data-film-state');
  await expect.poll(state, { timeout: 8000 }).toMatch(/^(playing|done)$/);
  // The wordmark revealed again on the returned page.
  await expect(page.locator('[data-reveal="load"]').first()).toHaveAttribute(
    'data-reveal-done',
    '',
    { timeout: 6000 },
  );
});

test('recipe toggles work on a recipe page reached client-side', async ({ page }) => {
  await openHome(page);
  await clickRecipe(page);
  await expect(page).toHaveURL(BR01);
  const overnight = page.getByRole('button', { name: 'Über Nacht' });
  const oneDay = page.getByRole('button', { name: 'An einem Tag' });
  await expect(overnight).toHaveAttribute('aria-pressed', 'true');
  await oneDay.click();
  await expect(oneDay).toHaveAttribute('aria-pressed', 'true');
  await expect(overnight).toHaveAttribute('aria-pressed', 'false');
  expect(await sameDocument(page)).toBe(true);
});

test('mobile: parts sheet works after client-side navigation', async ({ page }, testInfo) => {
  test.skip(!isMobile(testInfo.project.name), 'mobile only');
  await openHome(page);
  await clickRecipe(page);
  await expect(page).toHaveURL(BR01);
  await expect(page.locator('[data-recipe]')).toHaveAttribute('data-parts-sheet', 'on');
  const bar = page.locator('[data-parts-bar]');
  await expect(bar).toBeVisible();
  await expect(page.locator('.recipe-aside .parts-list')).toBeHidden();
  await bar.tap();
  await expect(bar).toHaveAttribute('aria-expanded', 'true');
  expect(
    await page.evaluate(() => (document.querySelector('#parts-sheet') as HTMLDialogElement).open),
  ).toBe(true);
});

test('MorphNav link navigates client-side and the nav is closed on the new page', async ({
  page,
}) => {
  await openHome(page);
  const toggle = page.locator('[data-morph-nav-toggle]');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.locator('[role="dialog"] .morph-nav__link', { hasText: 'Weizenbrot' }).first().click();
  await expect(page).toHaveURL(BR01);
  expect(await sameDocument(page)).toBe(true);
  await expect(page.locator('[data-morph-nav-toggle]')).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('[role="dialog"][aria-modal="true"]')).toHaveCount(0);
  // Focus is not stuck on a removed element; the skip link is the next stop.
  expect(
    await page.evaluate(
      () => document.activeElement === document.body || !!document.activeElement?.isConnected,
    ),
  ).toBe(true);
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  // Scrolled to the top.
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test('axe is clean on a page reached client-side', async ({ page }) => {
  await openHome(page);
  await clickRecipe(page);
  await expect(page).toHaveURL(BR01);
  await waitForWipeGone(page);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test('capture mid-wipe frames', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'frames from the desktop project only');
  mkdirSync(FRAMES_DIR, { recursive: true });
  await openHome(page);
  await page.evaluate(() => document.fonts.ready);
  await followNavLink(page);
  const hold = (ms: number) =>
    page.evaluate((time) => {
      for (const animation of document.querySelector('.page-wipe')!.getAnimations()) {
        animation.pause();
        animation.currentTime = time;
      }
    }, ms);
  await page.waitForFunction(() => document.querySelector('.page-wipe')?.getAnimations().length);
  await hold(120);
  await page.screenshot({ path: `${FRAMES_DIR}/1-cover-120ms.png` });
  await hold(300);
  await page.screenshot({ path: `${FRAMES_DIR}/2-cover-300ms.png` });
  // Finish the cover; the page swaps, the uncover starts after the hold.
  await page.evaluate(() => {
    for (const animation of document.querySelector('.page-wipe')!.getAnimations()) {
      animation.finish();
    }
  });
  await expect(page).toHaveURL(BR01);
  await page.waitForFunction(() => {
    const animations = document.querySelector('.page-wipe')!.getAnimations();
    const uncover = animations.find((animation) => animation.playState === 'running');
    if (!uncover) return false;
    uncover.pause();
    uncover.currentTime = 210;
    return true;
  });
  await page.screenshot({ path: `${FRAMES_DIR}/3-uncover-210ms.png` });
});

// B-068: polish of the wipe (transform-only, no FOUC, one wipe, clean state).
test('no FOUC: fonts are loaded and the new page is styled when the uncover starts', async ({
  page,
}, testInfo) => {
  test.skip(isReduced(testInfo.project.name), 'no wipe under reduced motion');
  await openHome(page);
  await page.evaluate(() => {
    (window as unknown as { __atUncover?: unknown }).__atUncover = undefined;
    const tick = () => {
      const panel = document.querySelector('.page-wipe');
      const leaving = panel
        ?.getAnimations()
        .some(
          (a) => (a.effect as KeyframeEffect).getKeyframes()[0].transform === 'translateX(0px)',
        );
      if (leaving && location.pathname.includes('weizenbrot')) {
        const title = document.querySelector('h1#recipe-title');
        (window as unknown as { __atUncover: unknown }).__atUncover = {
          fonts: document.fonts.status,
          family: title ? getComputedStyle(title).fontFamily : '',
          size: title ? parseFloat(getComputedStyle(title).fontSize) : 0,
          hold: document.documentElement.classList.contains('wipe-hold'),
        };
        return;
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await followNavLink(page);
  await expect(page).toHaveURL(BR01);
  await waitForWipeGone(page);
  const seen = (await page.evaluate(
    () => (window as unknown as { __atUncover: unknown }).__atUncover,
  )) as { fonts: string; family: string; size: number; hold: boolean };
  expect(seen.fonts).toBe('loaded');
  expect(seen.family).toMatch(/\S/);
  expect(seen.size).toBeGreaterThan(40);
  // Reveals were released together with the uncover.
  expect(await page.evaluate(() => document.documentElement.classList.contains('wipe-hold'))).toBe(
    false,
  );
});

test('only one wipe per navigation, transform-only', async ({ page }, testInfo) => {
  test.skip(isReduced(testInfo.project.name), 'no wipe under reduced motion');
  await openHome(page);
  await page.evaluate(() => {
    const seen = { panels: 0, covers: 0, nonTransform: 0 };
    (window as unknown as { __once: typeof seen }).__once = seen;
    let covered = false;
    const tick = () => {
      const panels = document.querySelectorAll('.page-wipe');
      seen.panels = Math.max(seen.panels, panels.length);
      for (const a of panels[0]?.getAnimations() ?? []) {
        const frames = (a.effect as KeyframeEffect).getKeyframes();
        if (
          frames.some((f) =>
            Object.keys(f).some(
              (k) => !['transform', 'easing', 'offset', 'composite', 'computedOffset'].includes(k),
            ),
          )
        )
          seen.nonTransform++;
      }
      const visible = panels[0] && getComputedStyle(panels[0]).visibility === 'visible';
      if (visible && !covered) seen.covers++;
      covered = !!visible;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  await followNavLink(page);
  await expect(page).toHaveURL(BR01);
  await waitForWipeGone(page);
  await page.waitForTimeout(300);
  const seen = await page.evaluate(
    () =>
      (window as unknown as { __once: { panels: number; covers: number; nonTransform: number } })
        .__once,
  );
  expect(seen).toEqual({ panels: 1, covers: 1, nonTransform: 0 });
});

test('rapid double navigation ends in a clean state', async ({ page }) => {
  await openHome(page);
  await followNavLink(page);
  await page.waitForTimeout(150);
  // Second navigation while the first wipe is still covering.
  await page.evaluate(() => {
    const link = document.querySelector<HTMLAnchorElement>('a.home-starter__button');
    link?.click();
  });
  await expect(page).toHaveURL(/br-01-|\/starter\//);
  await waitForWipeGone(page);
  await page.waitForTimeout(300);
  expect(await sameDocument(page)).toBe(true);
  expect(await page.locator('.page-wipe').count()).toBeLessThanOrEqual(1);
  expect(await page.evaluate(() => document.documentElement.classList.contains('wipe-hold'))).toBe(
    false,
  );
  await expect(page.locator('main h1').first()).toBeVisible();
});

// "Die Zeile geht auf" (src/lib/rowOpens.ts): from a row of the recipe list to
// its recipe page the rules of the row part and the name walks into the recipe
// head; back runs backwards. Every other page change stays the blue wipe.
test.describe('the row opens', () => {
  const ROW = '.recipe-list__item:nth-child(3) .recipe-row';
  const RECIPE = /\/rezepte\/br-03-weizenroggenbrot\/$/;

  interface PieceSample {
    name: string;
    /** Horizontal and vertical scale of the travelling piece. */
    scaleX: number;
    scaleY: number;
    /** Where the view transition shows the piece, and where it stands in the head. */
    x: number;
    y: number;
    homeX: number;
    homeY: number;
    text: string;
    fontSize: number;
    /** `name`, `code` or `hyphen` (the hyphen the head sets at a broken word). */
    part: string;
    opacity: number;
  }
  interface Letter {
    left: number;
    right: number;
    top: number;
  }
  interface Trace {
    rules: number;
    ruleShift: number[];
    wipeSeen: boolean;
    runs: string[];
    pieces: PieceSample[];
    headFontSizes: number[];
    /** Top edge of the recipe head's name, frame by frame. */
    headTops: number[];
    /** The letters of the chosen row's name, as they stood in the last frame of the list. */
    rowLetters: Letter[];
  }

  /** Records, frame by frame, what the page change shows; survives the client-side swap. */
  async function openListAndRecord(page: Page, row = ROW) {
    await page.goto(HOME);
    await page.evaluate(() => document.fonts.ready);
    await page
      .locator(row)
      .evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await waitForScrollEnd(page);
    await page.evaluate(() => {
      const trace: Trace = {
        rules: 0,
        ruleShift: [0, 0],
        wipeSeen: false,
        runs: [],
        pieces: [],
        headFontSizes: [],
        headTops: [],
        rowLetters: [],
      };
      const state = window as unknown as { __trace: Trace; __marker: number };
      state.__trace = trace;
      state.__marker = 1;
      const tick = () => {
        const rules = [...document.querySelectorAll('.row-opens-rule')];
        trace.rules = Math.max(trace.rules, rules.length);
        rules.forEach((rule, index) => {
          const y = new DOMMatrixReadOnly(getComputedStyle(rule).transform).f;
          if (Math.abs(y) > Math.abs(trace.ruleShift[index])) trace.ruleShift[index] = y;
        });
        document.querySelectorAll('.page-wipe').forEach((panel) => {
          if (getComputedStyle(panel).visibility === 'visible') trace.wipeSeen = true;
        });
        const run = document.documentElement.getAttribute('data-row-opens');
        if (run && !trace.runs.includes(run)) trace.runs.push(run);
        document.querySelectorAll<HTMLElement>('.row-opens-piece').forEach((piece) => {
          const name = piece.style.viewTransitionName;
          const group = getComputedStyle(
            document.documentElement,
            `::view-transition-group(${name})`,
          ).transform;
          if (!group || group === 'none') return;
          const matrix = new DOMMatrixReadOnly(group);
          const opacity = Number(
            getComputedStyle(document.documentElement, `::view-transition-group(${name})`).opacity,
          );
          trace.pieces.push({
            part: piece.dataset.rowOpensPiece ?? '',
            opacity,
            name,
            scaleX: matrix.a,
            scaleY: matrix.d,
            x: matrix.e,
            y: matrix.f,
            homeX: piece.getBoundingClientRect().left,
            homeY: piece.getBoundingClientRect().top,
            text: piece.textContent ?? '',
            fontSize: parseFloat(getComputedStyle(piece).fontSize),
          });
        });
        const rowName = document.querySelector('.row-opens-chosen .recipe-row__name');
        if (rowName) {
          const letters: Letter[] = [];
          const walker = document.createTreeWalker(rowName, NodeFilter.SHOW_TEXT);
          const range = document.createRange();
          for (let node = walker.nextNode(); node; node = walker.nextNode()) {
            const text = node.textContent ?? '';
            for (let offset = 0; offset < text.length; offset += 1) {
              if (!text[offset].trim()) continue;
              range.setStart(node, offset);
              range.setEnd(node, offset + 1);
              const box = [...range.getClientRects()].filter((rect) => rect.width > 0).at(-1);
              if (box) letters.push({ left: box.left, right: box.right, top: box.top });
            }
          }
          trace.rowLetters = letters;
        }
        const head = document.querySelector('.page-hero__name');
        if (head) trace.headFontSizes.push(parseFloat(getComputedStyle(head).fontSize));
        if (head) trace.headTops.push(head.getBoundingClientRect().top);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  const trace = (page: Page) =>
    page.evaluate(() => (window as unknown as { __trace: Trace }).__trace);
  /** The page change is over: nothing of it is left on the page. */
  async function expectClean(page: Page) {
    await expect(page.locator('.row-opens-rule, .row-opens-piece')).toHaveCount(0);
    await expect(page.locator('html')).not.toHaveAttribute('data-row-opens');
    await expect(page.locator('html')).not.toHaveClass(/wipe-hold/);
    await waitForWipeGone(page);
  }

  test('the row opens without blue, the name travels, back closes on the same row', async ({
    page,
  }, testInfo) => {
    test.skip(isReduced(testInfo.project.name), 'reduced motion changes the page at once');
    await openListAndRecord(page);
    const scrollBefore = await page.evaluate(() => window.scrollY);
    const viewport = page.viewportSize()!;
    const rowBox = (await page.locator(ROW).locator('xpath=..').boundingBox())!;
    await page.locator(ROW).click();
    await page.waitForURL(RECIPE);
    await expectClean(page);
    expect(await sameDocument(page)).toBe(true);
    let seen = await trace(page);
    expect(seen.rules).toBe(2);
    // The rules travel to the upper and the lower edge of the screen (phones:
    // the row may have unfolded its photo since it was measured).
    expect(seen.ruleShift[0]).toBeLessThanOrEqual(-rowBox.y);
    const toLowerEdge = viewport.height - rowBox.y - rowBox.height - 4;
    expect(seen.ruleShift[1]).toBeGreaterThanOrEqual(
      isMobile(testInfo.project.name) ? 1 : toLowerEdge,
    );
    expect(seen.wipeSeen).toBe(false);
    expect(seen.runs).toEqual(['open']);
    // The title is the element that travelled: it does not sweep in again.
    await expect(page.locator('.page-hero__name')).toHaveAttribute('data-reveal-done', '');
    await expect(page.locator('.page-hero__name')).toBeVisible();

    await page.goBack();
    await page.waitForURL((url) => url.pathname === HOME);
    await expect.poll(async () => (await trace(page)).runs).toEqual(['open', 'close']);
    await expectClean(page);
    seen = await trace(page);
    expect(seen.wipeSeen).toBe(false);
    // The list stands on the row one left, and nothing of the opening is left on it.
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scrollBefore);
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            document.querySelectorAll(
              '[style*="translateY"], [style*="view-transition-name"], [style*="transparent"], .row-opens-chosen, .row-opens-still, .row-opens-rule, .row-opens-piece',
            ).length,
        ),
      )
      .toBe(0);
  });

  // Valentin (2026-12-19): the name must only look as if it walked to its
  // place; its type must not jump in size or shape on the way.
  for (const [label, row, recipe] of [
    ['a name that stays on one line', '.recipe-list__item:nth-child(1) .recipe-row', /br-01-/],
    ['a name the recipe head breaks', '.recipe-list__item:nth-child(2) .recipe-row', /br-02-/],
  ] as const) {
    test(`the type of the name does not jump on the way: ${label}`, async ({ page }, testInfo) => {
      test.skip(isReduced(testInfo.project.name), 'reduced motion changes the page at once');
      await openListAndRecord(page, row);
      const rowFontSize = await page
        .locator(`${row} .recipe-row__name`)
        .evaluate((name) => parseFloat(getComputedStyle(name).fontSize));
      await page.locator(row).click();
      await page.waitForURL(recipe);
      await expectClean(page);
      const seen = await trace(page);
      const headFontSize = await page
        .locator('.page-hero__name')
        .evaluate((name) => parseFloat(getComputedStyle(name).fontSize));
      // The recipe head never changes its own font size.
      expect(new Set(seen.headFontSizes)).toEqual(new Set([headFontSize]));
      const names = [...new Set(seen.pieces.map((piece) => piece.name))];
      const lines = Math.round(
        await page.locator('.page-hero__name').evaluate((name) => {
          const style = getComputedStyle(name);
          return name.getBoundingClientRect().height / parseFloat(style.lineHeight);
        }),
      );
      const partOf = (name: string) => seen.pieces.find((piece) => piece.name === name)!.part;
      const lineNames = names.filter((name) => partOf(name) === 'name');
      const hyphenNames = names.filter((name) => partOf(name) === 'hyphen');
      // The code, one piece per line of the name, and the hyphen of every broken word.
      expect(names.filter((name) => partOf(name) === 'code')).toHaveLength(1);
      expect(lineNames).toHaveLength(lines);
      const nameTexts = lineNames.map((name) =>
        seen.pieces.find((piece) => piece.name === name)!.text.replace(/\u00AD/g, ''),
      );
      // Valentin's text pass (2026-12-22): the longer names carry soft hyphens.
      const headText = (await page.locator('.page-hero__name').innerText()).replace(
        /[\s\u00AD]/g,
        '',
      );
      expect(nameTexts.join('').replace(/\s/g, '').toLowerCase()).toBe(headText.toLowerCase());
      // Valentin (2026-12-19, Einbau 22): a name the head breaks breaks on the
      // way, at the pace of the whole movement. Every line starts on its own
      // letters in the row (the first frame is one frame into the travel) ...
      const letterAt = (line: number) =>
        nameTexts.slice(0, line).join('').replace(/\s/g, '').length;
      expect(seen.rowLetters.length).toBe(headText.length);
      const samplesOf = (name: string) => seen.pieces.filter((piece) => piece.name === name);
      /** How far below the first line a line stands in the head. */
      const finalDrop = (name: string) =>
        samplesOf(name).at(-1)!.y - samplesOf(lineNames[0]).at(-1)!.y;
      lineNames.forEach((name, line) => {
        const first = samplesOf(name)[0];
        const letter = seen.rowLetters[letterAt(line)];
        expect(Math.abs(first.x - letter.left), `line ${line} starts on its letter`).toBeLessThan(
          12,
        );
        expect(Math.abs(first.y - letter.top), `line ${line} starts on its letter`).toBeLessThan(
          12 + 0.4 * Math.abs(finalDrop(name)),
        );
      });
      // ... and the break takes the whole travel: the line below drops and
      // comes in to the margin steadily (a carriage return), never in one step,
      // and it is under the line above before it runs into its letters.
      for (const name of lineNames.slice(1)) {
        const above = samplesOf(lineNames[lineNames.indexOf(name) - 1]);
        const line = samplesOf(name);
        expect(line.length).toBe(above.length);
        const drops = line.map((sample, frame) => (sample.y - above[frame].y) / sample.scaleY);
        const insets = line.map((sample, frame) => (sample.x - above[frame].x) / sample.scaleX);
        const fullDrop = drops.at(-1)! - drops[0];
        expect(fullDrop).toBeGreaterThan(20);
        for (let frame = 1; frame < line.length; frame += 1) {
          expect(drops[frame] - drops[frame - 1]).toBeGreaterThanOrEqual(-0.01);
          expect(drops[frame] - drops[frame - 1], 'no abrupt break').toBeLessThan(0.5 * fullDrop);
          if (insets[0] > insets.at(-1)! + 1) {
            expect(insets[frame] - insets[frame - 1]).toBeLessThanOrEqual(0.01);
            // Still beside the line above (less than a tenth of the way in),
            // or already most of a line below it.
            const comeIn = (insets[0] - insets[frame]) / (insets[0] - insets.at(-1)!);
            if (comeIn > 0.1) expect(drops[frame] / fullDrop).toBeGreaterThan(0.75);
          }
        }
      }
      // A hyphen is not in the row: it starts invisible behind the last letter
      // of its line and comes in over the whole travel.
      const rawHead = (await page.locator('.page-hero__name').innerText())
        .replace(/\u00AD/g, '')
        .toLowerCase();
      const brokenWords = nameTexts.filter((text, line) => {
        const next = nameTexts[line + 1];
        const joined = `${text.trim()}${next?.trim() ?? ''}`.toLowerCase();
        return next !== undefined && !text.trim().endsWith('-') && rawHead.includes(joined);
      });
      expect(hyphenNames).toHaveLength(brokenWords.length);
      for (const name of hyphenNames) {
        const samples = seen.pieces.filter((piece) => piece.name === name);
        expect(samples[0].opacity).toBeLessThan(0.2);
        expect(samples.at(-1)!.opacity).toBeGreaterThan(0.95);
        for (let frame = 1; frame < samples.length; frame += 1) {
          expect(samples[frame].opacity - samples[frame - 1].opacity).toBeGreaterThanOrEqual(-1e-6);
          expect(samples[frame].opacity - samples[frame - 1].opacity).toBeLessThan(0.3);
        }
      }
      // ... and the head stands still from the frame it appears in: nothing
      // moves a second time once the name has arrived.
      const headTop = await page
        .locator('.page-hero__name')
        .evaluate((name) => name.getBoundingClientRect().top);
      for (const top of seen.headTops) expect(Math.abs(top - headTop)).toBeLessThan(0.5);
      for (const name of names) {
        const samples = seen.pieces.filter((piece) => piece.name === name);
        expect(samples.length).toBeGreaterThan(5);
        // Uniform scale on every frame: the letters keep their shape.
        for (const sample of samples) expect(sample.scaleX).toBeCloseTo(sample.scaleY, 5);
        // One steady walk from the size of the row to the size of the head, no step.
        const scales = samples.map((sample) => sample.scaleX);
        const grows = scales.at(-1)! >= scales[0];
        for (let index = 1; index < scales.length; index += 1) {
          const step = scales[index] - scales[index - 1];
          expect(grows ? step : -step).toBeGreaterThanOrEqual(-1e-6);
          expect(Math.abs(step)).toBeLessThan(0.12);
        }
        expect(scales.at(-1)!).toBeCloseTo(1, 1);
        // One movement to the place in the head: every step goes the same way
        // (no overshoot) and the last frame stands on the head.
        // (A line below the first makes its carriage return inside the block: see above.)
        const inBlock = !lineNames.slice(1).includes(name) && !hyphenNames.slice(1).includes(name);
        for (const axis of inBlock ? (['x', 'y'] as const) : []) {
          const way = samples.map((sample) => sample[axis]);
          const direction = Math.sign(way.at(-1)! - way[0]);
          for (let index = 1; index < way.length; index += 1) {
            expect((way[index] - way[index - 1]) * direction).toBeGreaterThanOrEqual(-0.01);
          }
        }
        const last = samples.at(-1)!;
        expect(Math.abs(last.x - last.homeX)).toBeLessThan(2);
        expect(Math.abs(last.y - last.homeY)).toBeLessThan(2);
      }
      // All lines of the name share one scale on every frame: the block travels as one.
      const nameSamples = seen.pieces.filter((piece) => piece.fontSize === headFontSize);
      const perName = names.map((name) => nameSamples.filter((sample) => sample.name === name));
      const lineSets = perName.filter((samples) => samples.length > 0);
      for (let frame = 0; frame < lineSets[0].length; frame += 1) {
        for (const samples of lineSets) {
          if (samples[frame])
            expect(samples[frame].scaleX).toBeCloseTo(lineSets[0][frame].scaleX, 5);
        }
      }
      // The name starts at the row's size: head size times the first scale.
      const nameLine = seen.pieces.find((piece) => piece.fontSize === headFontSize)!;
      expect(nameLine.scaleX * headFontSize).toBeGreaterThan(rowFontSize * 0.9);
      expect(nameLine.scaleX * headFontSize).toBeLessThan(
        Math.max(rowFontSize, headFontSize) * 1.02,
      );
    });
  }

  test('every other page change keeps the blue wipe', async ({ page }, testInfo) => {
    test.skip(isReduced(testInfo.project.name), 'no wipe under reduced motion');
    await openListAndRecord(page);
    await page.locator('.home-starter__button').click();
    await page.waitForURL(/\/starter\/$/);
    await expectClean(page);
    const seen = await trace(page);
    expect(seen.rules).toBe(0);
    expect(seen.wipeSeen).toBe(true);
    expect(seen.runs).toEqual([]);
  });

  test('phones: the list comes back as it was left, no row jumps on the way', async ({
    page,
  }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile', 'phones only');
    await page.goto(HOME);
    await page.evaluate(() => document.fonts.ready);
    await page
      .locator('[data-recipe-list]')
      .evaluate((list) => list.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await expect(page.locator('[data-recipe-row][data-active]')).toHaveCount(1);
    await settleAnimations(page);

    /** Scroll position, place of every row, and the row that shows its photo. */
    const listState = () =>
      page.evaluate(() => ({
        scroll: Math.round(window.scrollY),
        tops: [...document.querySelectorAll('[data-recipe-row]')].map((row) =>
          Math.round(row.getBoundingClientRect().top),
        ),
        photos: [...document.querySelectorAll<HTMLElement>('[data-recipe-row]')].map(
          (row) => row.querySelector<HTMLElement>('.recipe-row__photo')!.offsetHeight > 0,
        ),
      }));
    const left = await listState();
    expect(left.photos.filter(Boolean)).toHaveLength(1);

    await page.locator(ROW).tap();
    await page.waitForURL(RECIPE);
    await expectClean(page);
    // Watch the list from the first frame of the way back: no second photo may open.
    await page.evaluate(() => {
      const seen = { mostPhotos: 0 };
      (window as unknown as { __photos: typeof seen }).__photos = seen;
      const watch = () => {
        const open = [...document.querySelectorAll<HTMLElement>('.recipe-row__photo')].filter(
          (photo) => photo.offsetHeight > 0,
        ).length;
        seen.mostPhotos = Math.max(seen.mostPhotos, open);
        requestAnimationFrame(watch);
      };
      requestAnimationFrame(watch);
    });
    await page.goBack();
    await page.waitForURL((url) => url.pathname === HOME);
    await expect(page.locator('.row-opens-rule')).toHaveCount(1 + 1);
    await expect(page.locator('.row-opens-rule')).toHaveCount(0);
    await expect(
      page.locator('.row-opens-still, .row-opens-active, .row-opens-chosen'),
    ).toHaveCount(0);
    const mostPhotos = await page.evaluate(
      () => (window as unknown as { __photos: { mostPhotos: number } }).__photos.mostPhotos,
    );
    expect(mostPhotos).toBe(1);
    await expect.poll(listState).toEqual(left);
    await expect(page.locator('[data-recipe-row][data-active]')).toHaveCount(1);
  });

  test('reduced motion changes the page at once', async ({ page }, testInfo) => {
    test.skip(!isReduced(testInfo.project.name), 'reduced motion only');
    await openListAndRecord(page);
    await page.locator(ROW).click();
    await page.waitForURL(RECIPE);
    await expectClean(page);
    const seen = await trace(page);
    expect(seen).toMatchObject({ rules: 0, wipeSeen: false, runs: [], pieces: [] });
    await expect(page.locator('.page-hero__name')).toBeVisible();
  });
});
