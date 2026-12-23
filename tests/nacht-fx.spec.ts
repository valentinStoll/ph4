import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Night round FX: the clear, invisible fixes from the audits SP (spelling),
// OG (link preview) and PF (contrast, keyboard); docs/nacht/sp-rechtschreibung.md,
// docs/nacht/og-linkvorschau.md, docs/nacht/pf-leistung.md.
const BASE = basePath();
const RECIPE = `${BASE}rezepte/br-01-weizenbrot/`;
const FOLD =
  'meistens ist die erste runde nur dehnen, danach mache ich coil folds, je nachdem, wie weit der teig schon ist.';

const squash = (text: string | null) => (text ?? '').replace(/\s+/g, ' ').trim();

test.describe('SP: space and commas', () => {
  test('privacy page: a space after the name', async ({ page }) => {
    await page.goto(`${BASE}datenschutz/`);
    const text = squash(await page.locator('.legal-page__sections').textContent());
    expect(text).toContain('Valentin Stoll. Du erreichst mich');
  });

  test('fold note: comma after "je nachdem"', async ({ page }) => {
    await page.goto(RECIPE);
    const notes = await page
      .locator('.work-plan .margin-note__text')
      .evaluateAll((nodes) => nodes.map((node) => node.textContent ?? ''));
    const squashed = notes.map(squash);
    expect(squashed).toContain(FOLD);
    expect(squashed.some((note) => note.includes('je nachdem wie'))).toBe(false);
  });

  test('FAQ: comma after "vorausgesetzt"', async ({ page }) => {
    await page.goto(BASE);
    const text = squash(await page.locator('[data-home-section="lessons"]').textContent());
    expect(text).toContain('Kein Problem, vorausgesetzt, du hast der Gare');
  });
});

test.describe('OG: image alt and type', () => {
  for (const [path, title] of [
    [BASE, 'pH4'],
    [RECIPE, 'Weizenbrot · pH4'],
  ]) {
    test(`${title}: og:image:alt, twitter:image:alt, og:image:type`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', title);
      await expect(page.locator('meta[name="twitter:image:alt"]')).toHaveAttribute(
        'content',
        title,
      );
      await expect(page.locator('meta[property="og:image:type"]')).toHaveAttribute(
        'content',
        'image/jpeg',
      );
    });
  }
});

async function openLessons(page: Page) {
  await page.goto(BASE);
  const section = page.locator('[data-home-section="lessons"]');
  await expect(section).toHaveAttribute('data-lessons-ready', '');
  await section.scrollIntoViewIfNeeded();
  return section;
}

test.describe('PF C1: a topic the filter empties is inactive', () => {
  test('aria-disabled, skipped by arrow keys, not chosen by a click', async ({ page }) => {
    const section = await openLessons(page);
    const tabs = section.getByRole('tab');
    const kind = (name: string) =>
      section.locator('.home-lessons__key .home-lessons__kind', { hasText: name });
    await kind('fail').click();
    // "fail" has no question in the first topic (counts 0, 1, 1, 3).
    await expect(tabs.nth(0)).toHaveAttribute('aria-disabled', 'true');
    for (const index of [1, 2, 3])
      await expect(tabs.nth(index)).not.toHaveAttribute('aria-disabled');
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    // It looks as before: the children step back with the same opacity.
    await expect(tabs.nth(0).locator('xpath=./*').first()).toHaveCSS('opacity', '0.35');

    await tabs.nth(1).focus();
    await page.keyboard.press('ArrowLeft');
    await expect(tabs.nth(3)).toBeFocused();
    await expect(tabs.nth(3)).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(1)).toBeFocused();
    await page.keyboard.press('End');
    await page.keyboard.press('Home');
    await expect(tabs.nth(1)).toBeFocused();

    // Playwright counts it as disabled and would wait: a forced click must not choose it.
    await expect(tabs.nth(0)).toBeDisabled();
    await tabs.nth(0).click({ force: true });
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'false');
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');

    await kind('fail').click();
    await expect(section.locator('[role="tab"][aria-disabled]')).toHaveCount(0);
  });
});

test.describe('PF K3: leaving the bake mode keeps the focus', () => {
  const UPRIGHT = { width: 390, height: 844 };
  const ON_ITS_SIDE = { width: 844, height: 390 };
  const marks = (page: Page) => page.locator('.work-plan__table:not([hidden]) .work-plan__mark');
  const bakeMode = (page: Page) => page.locator('[data-bake-mode]');

  test('K6: opening by turning shows no focus frame, the keyboard does', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'touch only');
    await page.setViewportSize(UPRIGHT);
    await page.goto(RECIPE);
    await page.setViewportSize(ON_ITS_SIDE);
    await expect(bakeMode(page)).toHaveJSProperty('open', true);
    const track = page.locator('[data-bake-track]');
    await expect(track).toBeFocused();
    expect(await track.evaluate((node) => node.matches(':focus-visible'))).toBe(false);
    // From the keyboard the focus shows again.
    await page.keyboard.press('Tab');
    expect(
      await page.evaluate(() => document.activeElement?.matches(':focus-visible') ?? false),
    ).toBe(true);
  });

  test('Escape and "zur seite" hand the focus to the bookmark of the step at hand', async ({
    page,
    isMobile,
  }) => {
    // The bake mode needs a touch screen (coarse pointer).
    test.skip(!isMobile, 'touch only');
    await page.setViewportSize(UPRIGHT);
    await page.goto(RECIPE);
    await marks(page).nth(4).tap();
    await page.setViewportSize(ON_ITS_SIDE);
    await expect(bakeMode(page)).toHaveJSProperty('open', true);
    await page.locator('[data-bake-next]').tap();
    await expect(page.locator('[data-bake-pos]')).toHaveText(/^schritt 6 von/);
    await page.keyboard.press('Escape');
    await expect(bakeMode(page)).toHaveJSProperty('open', false);
    await expect(marks(page).nth(5)).toBeFocused();

    await page.setViewportSize(UPRIGHT);
    await page.waitForTimeout(100);
    await page.setViewportSize(ON_ITS_SIDE);
    await expect(bakeMode(page)).toHaveJSProperty('open', true);
    await page.locator('[data-bake-leave]').tap();
    await expect(bakeMode(page)).toHaveJSProperty('open', false);
    await expect(marks(page).nth(5)).toBeFocused();
  });
});
