import AxeBuilder from '@axe-core/playwright';
import { mkdirSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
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

async function clickRecipe(page: Page) {
  await page.locator(`[data-recipe-row][href$="rezepte/br-01-weizenbrot/"]`).click();
}

test('home to recipe and back without reload; the wipe covers and uncovers', async ({
  page,
}, testInfo) => {
  const reduced = isReduced(testInfo.project.name);
  await openHome(page);
  await recordWipe(page);
  await clickRecipe(page);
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
  const level = () => jar.getAttribute('data-level');
  const first = await level();
  await expect.poll(level, { timeout: 8000 }).not.toBe(first);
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
  await clickRecipe(page);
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
  await clickRecipe(page);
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
  await clickRecipe(page);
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
  await clickRecipe(page);
  await page.waitForTimeout(150);
  // Second navigation while the first wipe is still covering.
  await page.evaluate(() => {
    const link = document.querySelector<HTMLAnchorElement>(
      'a[href$="rezepte/br-02-vollkornbrot/"]',
    );
    link?.click();
  });
  await expect(page).toHaveURL(/br-0[12]-/);
  await waitForWipeGone(page);
  await page.waitForTimeout(300);
  expect(await sameDocument(page)).toBe(true);
  expect(await page.locator('.page-wipe').count()).toBeLessThanOrEqual(1);
  expect(await page.evaluate(() => document.documentElement.classList.contains('wipe-hold'))).toBe(
    false,
  );
  await expect(page.locator('main h1').first()).toBeVisible();
});
