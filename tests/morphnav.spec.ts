import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// MorphNav (task 2.1) on a page that uses BaseLayout: the privacy page, since
// the component test page /test/components/ is gone (Valentin, 2026-12-22:
// "Testseiten unter /test/ vor dem Livegang ausbauen").
const PAGE = `${basePath()}datenschutz/`;
const TOGGLE = '[data-morph-nav-toggle]';
const WORDMARK = '.morph-nav__wordmark';
const FRAME = '.morph-nav__frame';
const DIALOG = '[role="dialog"][aria-modal="true"]';
const PANEL_LINKS = `${DIALOG} .morph-nav__link`;
const OPEN = /morph-nav__frame--open/;
const CLOSED = /morph-nav__frame--closed/;

async function openWithKeyboard(page: Page) {
  await page.keyboard.press('Tab'); // skip link
  await page.keyboard.press('Tab'); // wordmark link
  await page.keyboard.press('Tab'); // toggle
  await expect(page.locator(TOGGLE)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator(FRAME)).toHaveClass(OPEN);
}

async function isFocusInsideDialog(page: Page) {
  return page.evaluate((selector) => !!document.activeElement?.closest(selector), DIALOG);
}

/** Waits until the nav script has bound the pill. */
async function waitForHydration(page: Page) {
  await page.locator('.morph-nav[data-morph-nav-ready]').first().waitFor({ state: 'attached' });
}

test.beforeEach(async ({ page }) => {
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
  await waitForHydration(page);
});

test('skip link comes first, then the wordmark link, then the toggle', async ({ page }) => {
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip-link')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator(WORDMARK)).toBeFocused();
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
  // Round 6, block 30: no "Start" link (the wordmark leads home), Starter first.
  await expect(links.first()).toHaveAccessibleName('Starter');
  await expect(links.first()).toHaveAttribute('href', /\/starter\/$/);
  await expect(page.locator(PANEL_LINKS, { hasText: /^Start$/ })).toHaveCount(0);
  await expect(page.locator(WORDMARK)).toHaveAttribute('href', basePath());

  // Tab through all links, then wrap to the pill (wordmark link, "schließen").
  for (let index = 1; index < linkCount; index += 1) {
    await page.keyboard.press('Tab');
    await expect(links.nth(index)).toBeFocused();
  }
  await page.keyboard.press('Tab');
  await expect(page.locator(WORDMARK)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(links.first()).toBeFocused();

  // Shift+Tab cycles backwards: first link → toggle → wordmark → last link.
  await page.keyboard.press('Shift+Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.locator(WORDMARK)).toBeFocused();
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
  // List only: no photo preview in the panel, on any viewport.
  await expect(page.locator('.morph-nav__panel img, .morph-nav__preview')).toHaveCount(0);
});

test('wordmark links home; the pill has two separate interactive elements', async ({ page }) => {
  const wordmark = page.locator(WORDMARK);
  await expect(wordmark).toHaveText('pH4');
  await expect(wordmark).toHaveAttribute('href', `${basePath()}`);
  await expect(page.locator(`.morph-nav__bar ${TOGGLE}`)).toHaveCount(1);
  expect(await wordmark.evaluate((el) => !!el.closest('button'))).toBe(false);
  const wordmarkBox = (await wordmark.boundingBox())!;
  const toggleBox = (await page.locator(TOGGLE).boundingBox())!;
  expect(wordmarkBox.x + wordmarkBox.width).toBeLessThanOrEqual(toggleBox.x);
  await wordmark.click();
  await expect(page).toHaveURL(new RegExp(`${basePath()}$`));
  await expect(page.locator('.home-wordmark')).toBeVisible();
});

test('wordmark and toggle are tap targets of at least 24px and cover the whole pill', async ({
  page,
}) => {
  const wordmark = (await page.locator(WORDMARK).boundingBox())!;
  const toggle = (await page.locator(TOGGLE).boundingBox())!;
  const frame = (await page.locator(FRAME).boundingBox())!;
  expect(wordmark.height).toBeGreaterThanOrEqual(24);
  expect(toggle.height).toBeGreaterThanOrEqual(24);
  expect(wordmark.width).toBeGreaterThanOrEqual(24);
  expect(toggle.width).toBeGreaterThanOrEqual(24);
  // Together they span the frame minus its 2px border on both sides.
  expect(wordmark.x).toBeCloseTo(frame.x + 2, 0);
  expect(wordmark.x + wordmark.width).toBeCloseTo(toggle.x, 0);
  expect(toggle.x + toggle.width).toBeCloseTo(frame.x + frame.width - 2, 0);
});

test('every page type offers a way home (wordmark and footer links)', async ({ page }) => {
  for (const path of ['', 'starter/', 'rezepte/br-01-weizenbrot/']) {
    await page.goto(`${basePath()}${path}`);
    await expect(page.locator(WORDMARK)).toHaveAttribute('href', basePath());
    await expect(page.locator('.site-footer__wordmark')).toHaveAttribute('href', basePath());
  }
});

test('hides on scroll down, returns on scroll up', async ({ page }) => {
  // N7-03 b (Valentin, 2026-12-22: "N7-03 nur b, kein mitlaufendes Menü"): on
  // phones the menu stands at the top of the page and scrolls away with it.
  test.skip(page.viewportSize()!.width < 768, 'phones: the menu does not travel (N7-03 b)');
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
  // Deliberate: re-open while the closing morph is still running (the closing
  // class is set synchronously by the click and lasts for the whole morph).
  // Reduced motion closes instantly, so there is no closing phase to hit.
  await expect(frame).toHaveClass(reduced ? CLOSED : /morph-nav__frame--closing/);
  await toggle.click();
  await expect(frame).toHaveClass(OPEN);
  await expect(frame).not.toHaveClass(/morph-nav__frame--morphing/);
  expect(await frame.boundingBox()).toEqual(openBox);
  await toggle.click();
  await expect(frame).toHaveClass(CLOSED);
});

test('the menu as an index: the sheet code before each name, names aligned, rows 44px', async ({
  page,
}) => {
  // Aesthetics 2406a (Valentin, 2026-12-21: "Menü mit Code: ja").
  await page.locator(TOGGLE).click();
  await expect(page.locator(FRAME)).toHaveClass(OPEN);
  await expect(page.locator('.morph-nav__frame--morphing')).toHaveCount(0);
  const rows = await page.locator(PANEL_LINKS).evaluateAll((links) =>
    links.map((link) => {
      const code = link.querySelector<HTMLElement>('.morph-nav__code')!;
      const nameNode = [...link.childNodes].find(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
      )!;
      const range = document.createRange();
      range.selectNodeContents(nameNode);
      const panel = link.closest<HTMLElement>('.morph-nav__panel')!;
      const contentRight =
        panel.getBoundingClientRect().right - parseFloat(getComputedStyle(panel).paddingRight);
      const style = getComputedStyle(code);
      return {
        code: code.textContent!.trim(),
        codeHidden: code.getAttribute('aria-hidden'),
        codeFont: style.fontFamily,
        codeSize: style.fontSize,
        nameLeft: Math.round(range.getBoundingClientRect().left),
        right: Math.max(
          range.getBoundingClientRect().right,
          ...[...link.querySelectorAll('*')].map((cell) => cell.getBoundingClientRect().right),
        ),
        contentRight,
        height: link.getBoundingClientRect().height,
      };
    }),
  );
  // Starter, Mehl, then the recipes, each with the code of its sheet.
  expect(rows.slice(0, 2).map((row) => row.code)).toEqual(['ST-00', 'MH-00']);
  for (const row of rows.slice(2)) expect(row.code).toMatch(/^BR-\d\d$/);
  for (const row of rows) {
    expect(row.codeHidden).toBe('true');
    expect(row.codeFont).toContain('Martian Mono');
    expect(row.codeSize).toBe('10px');
    expect(row.right).toBeLessThanOrEqual(row.contentRight + 1);
    expect(row.height).toBeGreaterThanOrEqual(44);
  }
  expect(new Set(rows.map((row) => row.nameLeft)).size).toBe(1);
  const names = await page
    .locator(PANEL_LINKS)
    .evaluateAll((links) =>
      links.map((link) => link.querySelector('.morph-nav__code')?.nextSibling?.textContent?.trim()),
    );
  for (const [index, name] of names.entries()) {
    await expect(page.locator(PANEL_LINKS).nth(index)).toHaveAccessibleName(name!);
  }
});
