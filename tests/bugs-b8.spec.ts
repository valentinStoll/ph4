import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { SWALLOW_EXPIRED_MS, expectNavOpen, waitForScrollEnd } from './helpers';

// B-060: a tap outside the open nav only closes it. B-062: vertical schedule
// notes stay apart at 360. Runs in the touch "mobile" project and sets its own
// viewports.
const BR01 = `${basePath()}rezepte/br-01-weizenbrot/`;
const TOGGLE = '[data-morph-nav-toggle]';
const FRAME = '.morph-nav__frame';

test.skip(({ isMobile }) => !isMobile, 'touch viewports only');

const PHONES = [
  { width: 390, height: 844 },
  { width: 844, height: 390 },
];

async function prepare(page: Page, path: string, size: { width: number; height: number }) {
  await page.setViewportSize(size);
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  await page.locator('.morph-nav[data-morph-nav-ready]').first().waitFor({ state: 'attached' });
  // Valentin (2026-12-22): a phone on its side opens the bake mode over a
  // recipe page (tests/bake-mode-landscape.spec.ts). These tests are about the
  // page itself, so they leave it with "zur seite" first.
  const bakeMode = page.locator('[data-bake-mode]');
  if (size.width > size.height && (await bakeMode.count()) > 0) {
    await expect(bakeMode).toHaveJSProperty('open', true);
    await bakeMode.locator('[data-bake-leave]').tap();
    await expect(bakeMode).toHaveJSProperty('open', false);
  }
}

async function openNav(page: Page) {
  await page.locator(TOGGLE).tap();
  await expectNavOpen(page);
}

const size = (page: Page) => page.viewportSize()!;

/** Taps the centre of `selector`, which must lie outside the open panel. */
async function tapOutside(page: Page, selector: string) {
  const box = (await page.locator(selector).first().boundingBox())!;
  const frame = (await page.locator(FRAME).boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  const inside =
    x >= frame.x && x <= frame.x + frame.width && y >= frame.y && y <= frame.y + frame.height;
  // With all eight recipes listed the open panel fills the 844x390 viewport and
  // nothing is left to tap outside it; the 390x844 cases cover the behaviour.
  test.skip(inside && size(page).width > size(page).height, 'panel covers the landscape phone');
  expect(inside, `${selector} must be outside the panel`).toBe(false);
  await page.touchscreen.tap(x, y);
  await expect(page.locator(FRAME)).toHaveClass(/morph-nav__frame--closed/);
  await expect(page.locator(FRAME)).not.toHaveClass(/morph-nav__frame--morphing/);
}

for (const size of PHONES) {
  const label = `${size.width}x${size.height}`;

  test(`${label}: an outside tap on the plan toggle only closes the nav`, async ({ page }) => {
    await prepare(page, BR01, size);
    const toggle = page.locator('.recipe-toggles__button[aria-pressed="false"]').first();
    await openNav(page);
    // The panel must not cover the toggle: scroll it to the lower part (the nav
    // hides on scroll down, so open it first).
    await toggle.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      window.scrollBy(0, rect.top - window.innerHeight * 0.8);
    });
    await waitForScrollEnd(page);
    await tapOutside(page, '.recipe-toggles__button[aria-pressed="false"]');
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect(new URL(page.url()).pathname).toBe(BR01);
  });

  test(`${label}: an outside tap on the parts bar only closes the nav`, async ({ page }) => {
    await prepare(page, BR01, size);
    await openNav(page);
    await tapOutside(page, '[data-parts-bar]');
    await expect(page.locator('#parts-sheet')).toBeHidden();
    expect(new URL(page.url()).pathname).toBe(BR01);
  });

  test(`${label}: an outside tap on a recipe row only closes the nav`, async ({ page }) => {
    const home = basePath();
    await prepare(page, home, size);
    const row = page.locator('[data-recipe-row]').first();
    await openNav(page);
    await row.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      window.scrollBy(0, rect.top - window.innerHeight * 0.75);
    });
    await waitForScrollEnd(page);
    await tapOutside(page, '[data-recipe-row]');
    expect(new URL(page.url()).pathname).toBe(home);
  });

  test(`${label}: the nav still works normally after an outside tap`, async ({ page }) => {
    await prepare(page, BR01, size);
    await openNav(page);
    await tapOutside(page, '[data-parts-bar]');
    // Time wait: the click swallow is a 500 ms timer in the app (no DOM state to observe).
    await page.waitForTimeout(SWALLOW_EXPIRED_MS);
    // A later click is not swallowed.
    await page.locator('[data-parts-bar]').tap();
    await expect(page.locator('#parts-sheet')).toBeVisible();
  });
}

test('360: vertical schedule notes do not overlap', async ({ page }) => {
  await prepare(page, BR01, { width: 360, height: 740 });
  const plans = page.locator('figure[data-schedule]');
  const count = await plans.count();
  expect(count).toBeGreaterThan(0);
  for (let p = 0; p < count; p++) {
    const notes = await plans
      .nth(p)
      .locator('.sv__note')
      .evaluateAll((els) =>
        els
          .map((el) => el.getBoundingClientRect())
          .filter((r) => r.width > 0)
          .map((r) => ({ top: r.top, bottom: r.bottom })),
      );
    for (let i = 1; i < notes.length; i++) {
      expect(notes[i].top, `plan ${p} note ${i}`).toBeGreaterThanOrEqual(notes[i - 1].bottom - 0.5);
    }
  }
});

test('360: the Schriftfeld keeps "ca." with its number', async ({ page }) => {
  await prepare(page, BR01, { width: 360, height: 740 });
  const broken = await page.evaluate(
    () =>
      [...document.querySelectorAll('.title-block dd')].filter((el) =>
        /ca\. \d/.test(el.textContent ?? ''),
      ).length,
  );
  expect(broken).toBe(0);
  // No value wraps mid-glue: a "ca." value stays on one line.
  const lines = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.title-block dd')]
      .filter((el) => el.offsetParent && /ca\./.test(el.textContent ?? ''))
      .map((el) =>
        Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight)),
      ),
  );
  // B-100: at 360 (mobile) dauer is hidden (the hero meta shows it), so no
  // "ca." value is visible any more; the glue check above still covers it.
  expect(lines).toEqual([]);
});
