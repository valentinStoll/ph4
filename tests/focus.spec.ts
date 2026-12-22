import AxeBuilder from '@axe-core/playwright';
import { test, expect } from './fixtures';
import { settleAnimations } from './helpers';
import { basePath } from '../scripts/serve-dist.mjs';

// On the privacy page and BR-01: the component test page /test/components/ is
// gone (Valentin, 2026-12-22: "Testseiten unter /test/ vor dem Livegang ausbauen").
const PAGE = `${basePath()}datenschutz/`;
const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
const ACCENT = 'rgb(21, 45, 176)';
const INTERACTIVE =
  'a[href], button, summary, input, select, textarea, [tabindex]:not([tabindex="-1"])';

interface FocusIndicator {
  tag: string;
  text: string;
  cornerContent: string;
  cornerBackground: string;
  cornerOpacity: string;
  outlineStyle: string;
  outlineColor: string;
}

/** Reads the focus indicator of the currently focused element. */
async function readFocusIndicator(page: import('@playwright/test').Page) {
  return page.evaluate((): FocusIndicator | null => {
    const element = document.activeElement;
    if (!element || element === document.body) return null;
    const own = getComputedStyle(element);
    const corners = getComputedStyle(element, '::after');
    return {
      tag: element.tagName.toLowerCase(),
      text: (element.textContent ?? '').trim().replace(/\s+/g, ' '),
      cornerContent: corners.content,
      cornerBackground: corners.backgroundImage,
      cornerOpacity: corners.opacity,
      outlineStyle: own.outlineStyle,
      outlineColor: own.outlineColor,
    };
  });
}

test('every interactive element shows accent focus when tabbed to', async ({ page }) => {
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
  const expectedCount = await page.locator(INTERACTIVE).count();
  expect(expectedCount).toBeGreaterThanOrEqual(10);

  const seen: string[] = [];
  for (let index = 0; index < expectedCount; index += 1) {
    await page.keyboard.press('Tab');
    // Let the corner scale-in finish before reading the final state.
    await settleAnimations(page);
    const indicator = await readFocusIndicator(page);
    expect(indicator, `focus after Tab #${index + 1}`).not.toBeNull();
    if (!indicator) continue;
    const label = `${indicator.tag} "${indicator.text}"`;
    // Index keeps same-named elements apart (header and footer wordmark).
    seen.push(`${label} #${index}`);

    const hasCorners =
      indicator.cornerContent !== 'none' &&
      indicator.cornerBackground.includes(ACCENT) &&
      indicator.cornerOpacity === '1';
    const hasOutline = indicator.outlineStyle !== 'none' && indicator.outlineColor === ACCENT;
    // Every element on this page can host the corners; the accent outline is
    // only the fallback for img/input and must not be needed here.
    expect(hasCorners, `viewfinder corners on ${label}`).toBe(true);
    expect(hasOutline, `no double indicator on ${label}`).toBe(false);
  }
  expect(new Set(seen).size, `distinct elements reached: ${seen.join(', ')}`).toBe(expectedCount);
});

test('skip link becomes visible on focus and targets main', async ({ page }) => {
  await page.goto(PAGE);
  await page.keyboard.press('Tab');
  const skipLink = page.getByRole('link', { name: 'Zum Inhalt' });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await expect(skipLink).toHaveAttribute('href', '#inhalt');
  await expect(page.locator('main#inhalt')).toHaveCount(1);
});

test('focused button screenshot', async ({ page }, testInfo) => {
  await page.goto(RECIPE);
  await page.evaluate(() => document.fonts.ready);
  const button = page.getByRole('button', { name: 'Über Nacht' });
  await button.focus();
  // focus() from script does not always count as keyboard focus; Tab back
  // and forth so :focus-visible applies.
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await expect(button).toBeFocused();
  await settleAnimations(page);
  const box = await button.boundingBox();
  expect(box).not.toBeNull();
  if (!box) return;
  const margin = 24;
  await page.screenshot({
    path: `.shots/tests/focus-button-${testInfo.project.name}.png`,
    clip: {
      x: Math.max(0, box.x - margin),
      y: Math.max(0, box.y - margin),
      width: box.width + margin * 2,
      height: box.height + margin * 2,
    },
  });
});

test('the page has no axe violations', async ({ page }) => {
  await page.goto(PAGE);
  await page.evaluate(() => document.fonts.ready);
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations.map((violation) => `${violation.id}: ${violation.help}`)).toEqual([]);
});
