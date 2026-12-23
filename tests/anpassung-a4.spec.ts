import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

/*
 * Valentin's small adjustments (2026-12-22 evening), agent A4:
 * "Meine Empfehlung" stands out in the plan toggle, the focaccia names pot,
 * tin or tray, the toast sheets carry the word "Toast".
 */

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
}

test('"meine empfehlung" is written thicker, in ink', async ({ page }) => {
  await open(page, 'rezepte/br-06-focaccia/');
  const lead = page.locator('.plan-toggle__note-lead').first();
  const style = await lead.evaluate((el) => {
    const css = getComputedStyle(el);
    return { color: css.color, stroke: parseFloat(css.webkitTextStrokeWidth) };
  });
  expect(style.color).toBe('rgb(10, 10, 10)');
  expect(style.stroke).toBeGreaterThan(0);
});

// Valentin's text pass (2026-12-22, br-06-focaccia.md loaf.basket): the parts
// list names only the pot; tin or tray is a hand note at the step.
test('the focaccia names the pot in the parts list', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'runs once per desktop project');
  await open(page, 'rezepte/br-06-focaccia/');
  await expect(page.locator('[data-basket]').first()).toHaveText('topf');
});

test('the toast sheets carry the word "Toast"', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.startsWith('mobile'), 'runs once per desktop project');
  for (const [sheet, title] of [
    ['br-05-sauerteig-toast', 'Buttertoast'],
    ['br-05-sauerteig-toast-dinkelvollkorn', 'Dinkelvollkorn Toast'],
    ['br-05-sauerteig-toast-weizenvollkorn-nacht-2x', 'Weizenvollkorn Toast'],
  ]) {
    await open(page, `pdf/${sheet}/`);
    const heading = page.locator('.za__title');
    await expect(heading).toHaveText(title);
    // The title stays on its line on sheet A.
    const fits = await heading.evaluate((el) => el.scrollWidth <= el.clientWidth);
    expect(fits).toBe(true);
    await expect(page.locator('.za__object-name')).toHaveText(title);
  }
});
