import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// MorphNav (task 2.1) on a page that uses BaseLayout.
const PAGE = `${basePath()}test/components/`;
const TOGGLE = '[data-morph-nav-toggle]';
const FRAME = '.morph-nav__frame';
const DIALOG = '[role="dialog"][aria-modal="true"]';
const PANEL_LINKS = `${DIALOG} .morph-nav__link`;
const OPEN = /morph-nav__frame--open/;
const CLOSED = /morph-nav__frame--closed/;
/** Mid-close: well inside the .5s morph. */
const MID_CLOSE_MS = 150;

async function openWithKeyboard(page: Page) {
  await page.keyboard.press('Tab'); // skip link
  await page.keyboard.press('Tab'); // pill
  await expect(page.locator(TOGGLE)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator(FRAME)).toHaveClass(OPEN);
}

async function isFocusInsideDialog(page: Page) {
  return page.evaluate((selector) => !!document.activeElement?.closest(selector), DIALOG);
}

/** Waits until the React island has hydrated (Astro drops `ssr` then). */
async function waitForHydration(page: Page) {
  await page.locator('astro-island:not([ssr])').first().waitFor({ state: 'attached' });
}

test.beforeEach(async ({ page }) => {
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
  await waitForHydration(page);
});

test('skip link comes first, then the pill', async ({ page }) => {
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator(TOGGLE)).toBeFocused();
  await expect(page.locator(TOGGLE)).toHaveAttribute('aria-expanded', 'false');
});

test('keyboard only: open, trap focus, Esc closes and returns focus', async ({ page }) => {
  await openWithKeyboard(page);
  const toggle = page.locator(TOGGLE);
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(toggle).toHaveAttribute('aria-controls', /.+/);
  const panelId = await toggle.getAttribute('aria-controls');
  await expect(page.locator(`[id="${panelId}"]`)).toBeVisible();

  // Focus moved into the panel (first entry).
  const links = page.locator(PANEL_LINKS);
  const linkCount = await links.count();
  expect(linkCount).toBeGreaterThanOrEqual(2);
  await expect(links.first()).toBeFocused();
  await expect(links.first()).toHaveAttribute('href', /\/starter\/$/);

  // Tab through all links, then the pill ("schließen"), then wrap to the first link.
  for (let index = 1; index < linkCount; index += 1) {
    await page.keyboard.press('Tab');
    await expect(links.nth(index)).toBeFocused();
  }
  await page.keyboard.press('Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(links.first()).toBeFocused();

  // Shift+Tab cycles backwards: first link → pill → last link.
  await page.keyboard.press('Shift+Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(links.last()).toBeFocused();
  for (let step = 0; step < linkCount + 2; step += 1) {
    await page.keyboard.press('Tab');
    expect(await isFocusInsideDialog(page)).toBe(true);
  }

  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator(FRAME)).toHaveClass(CLOSED);
  await expect(page.locator(DIALOG)).toHaveCount(0);
  await expect(page.locator('.morph-nav__panel')).toHaveCount(0);
});

test('"schließen" closes the panel', async ({ page }) => {
  await page.locator(TOGGLE).click();
  await expect(page.locator(FRAME)).toHaveClass(OPEN);
  await expect(page.locator(TOGGLE)).toContainText('schließen');
  await page.locator(TOGGLE).click();
  await expect(page.locator(FRAME)).toHaveClass(CLOSED);
  await expect(page.locator(TOGGLE)).toContainText('rezepte');
});

test('axe: no violations with the panel closed and open', async ({ page }) => {
  const closed = await new AxeBuilder({ page }).analyze();
  expect(closed.violations).toEqual([]);
  await openWithKeyboard(page);
  const open = await new AxeBuilder({ page }).analyze();
  expect(open.violations).toEqual([]);
});

test('opening causes no layout shift of the page content', async ({ page }) => {
  const readLayout = () =>
    page.evaluate(() => {
      const box = (selector: string) => {
        const rect = document.querySelector(selector)!.getBoundingClientRect();
        return [rect.x, rect.y, rect.width, rect.height];
      };
      return {
        main: box('main'),
        footer: box('footer'),
        header: box('.site-header'),
        scrollHeight: document.documentElement.scrollHeight,
      };
    });
  const before = await readLayout();
  await page.locator(TOGGLE).click();
  await expect(page.locator(FRAME)).toHaveClass(OPEN);
  expect(await readLayout()).toEqual(before);
});

test('open panel fits the viewport', async ({ page }) => {
  await page.locator(TOGGLE).click();
  await expect(page.locator(FRAME)).toHaveClass(OPEN);
  const viewport = page.viewportSize()!;
  const frame = await page.locator(FRAME).boundingBox();
  expect(frame).not.toBeNull();
  expect(frame!.x).toBeGreaterThanOrEqual(0);
  expect(frame!.x + frame!.width).toBeLessThanOrEqual(viewport.width);
  expect(frame!.y + frame!.height).toBeLessThanOrEqual(viewport.height);
  const previewVisible = await page.locator('.morph-nav__preview').isVisible();
  expect(previewVisible).toBe(viewport.width >= 768);
});

test('preview follows hover and focus (desktop)', async ({ page }) => {
  test.skip(page.viewportSize()!.width < 768, 'preview is hidden on mobile');
  await openWithKeyboard(page);
  const caption = page.locator('.morph-nav__caption');
  // Opens on the first photo even though focus sits on the starter.
  await expect(caption).toContainText('BR-01');
  await page.keyboard.press('Tab'); // second entry: first recipe
  await expect(caption).toContainText('BR-01');
  await page.locator('.morph-nav__link').nth(2).hover();
  await expect(caption).toContainText('BR-02');
  const activeImage = page.locator('.morph-nav__picture--active img');
  await expect(activeImage).toHaveCount(1);
  await expect(activeImage).toHaveAttribute('src', /\.webp$/);
});

test('hides on scroll down, returns on scroll up', async ({ page }) => {
  // Make sure the page is long enough to scroll.
  await page.evaluate(() => {
    document.querySelector('main')!.style.minHeight = '3000px';
  });
  const nav = page.locator('.morph-nav');
  const navBottom = () =>
    nav.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return { top: rect.top, bottom: rect.bottom };
    });
  // Scroll, then let the scroll event and the nav's rAF update run.
  const scrollTo = (y: number) =>
    page.evaluate(
      (top) =>
        new Promise<void>((resolve) => {
          window.scrollTo(0, top);
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
        }),
      y,
    );
  await scrollTo(400);
  await scrollTo(900);
  await expect(nav).toHaveClass(/morph-nav--hidden/);
  // Slid out completely once the .4s transform has finished.
  await expect.poll(async () => (await navBottom()).bottom).toBeLessThanOrEqual(0);

  await scrollTo(600);
  await expect(nav).not.toHaveClass(/morph-nav--hidden/);
  await expect.poll(async () => (await navBottom()).top).toBeGreaterThanOrEqual(0);

  // Keyboard focus brings it back while scrolled down.
  await scrollTo(1200);
  await expect(nav).toHaveClass(/morph-nav--hidden/);
  await page.locator(TOGGLE).focus();
  await expect(nav).not.toHaveClass(/morph-nav--hidden/);
});

test('motion: morph animates; reduced motion opens instantly', async ({ page }, testInfo) => {
  const reduced = testInfo.project.name.endsWith('-reduced');
  const state = await page.evaluate((toggleSelector) => {
    const frame = document.querySelector<HTMLElement>('.morph-nav__frame')!;
    const closedWidth = frame.getBoundingClientRect().width;
    document.querySelector<HTMLButtonElement>(toggleSelector)!.click();
    return new Promise<{ className: string; width: number; closedWidth: number }>((resolve) =>
      requestAnimationFrame(() =>
        requestAnimationFrame(() =>
          resolve({
            className: frame.className,
            width: frame.getBoundingClientRect().width,
            closedWidth,
          }),
        ),
      ),
    );
  }, TOGGLE);
  await expect(page.locator(FRAME)).toHaveClass(OPEN);
  await expect(page.locator(FRAME)).not.toHaveClass(/morph-nav__frame--morphing/);
  const openWidth = (await page.locator(FRAME).boundingBox())!.width;
  if (reduced) {
    expect(state.className).toContain('morph-nav__frame--open');
    expect(state.width).toBeCloseTo(openWidth, 0);
  } else {
    expect(state.className).toContain('morph-nav__frame--morphing');
    expect(state.width).toBeGreaterThan(state.closedWidth - 1);
    expect(state.width).toBeLessThan(openWidth);
  }
});

test('re-opening mid-close ends fully open', async ({ page }, testInfo) => {
  const reduced = testInfo.project.name.endsWith('-reduced');
  const toggle = page.locator(TOGGLE);
  const frame = page.locator(FRAME);
  await toggle.click();
  await expect(frame).toHaveClass(OPEN);
  await expect(frame).not.toHaveClass(/morph-nav__frame--morphing/);
  const openBox = await frame.boundingBox();
  await toggle.click();
  // Deliberate: re-open while the closing morph is still running.
  await page.waitForTimeout(MID_CLOSE_MS);
  // Reduced motion closes instantly, so there is no closing phase to hit.
  await expect(frame).toHaveClass(reduced ? CLOSED : /morph-nav__frame--closing/);
  await toggle.click();
  await expect(frame).toHaveClass(OPEN);
  await expect(frame).not.toHaveClass(/morph-nav__frame--morphing/);
  expect(await frame.boundingBox()).toEqual(openBox);
  await toggle.click();
  await expect(frame).toHaveClass(CLOSED);
});
