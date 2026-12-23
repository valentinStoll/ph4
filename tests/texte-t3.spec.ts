import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { SHEET_TIPS } from '../src/content/sheetTips';

/*
 * Valentin's text pass (2026-12-22, part 6 "PDFs"), agent T3: the texts of
 * the old sheet carried over to drawing sheet A. Column head "nr.", one tip
 * line in the hand under the closing line, said once on the sheet.
 */

async function open(page: Page, path: string) {
  await page.goto(`${basePath()}${path}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector('[data-sheet-fitted]', { state: 'attached' });
}

const SHEETS = [
  ['br-01-weizenbrot', 'BR-01'],
  ['br-04-saatenbrot-nacht-2x', 'BR-04'],
  ['br-05-sauerteig-toast-dinkelvollkorn-nacht-2x', 'BR-05'],
  ['br-06-focaccia', 'BR-06'],
  ['br-07-ciabatta-nacht-0-5x', 'BR-07'],
] as const;

for (const [sheet, code] of SHEETS) {
  test(`${sheet}: column "nr.", closing line and tip`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'print page, runs once');
    await open(page, `pdf/${sheet}/`);
    await expect(page.locator('.za__columns span').nth(1)).toHaveText('nr.');
    await expect(page.locator('.za__closing')).toHaveText('geh nach dem teig, nicht nach der uhr.');
    await expect(page.locator('[data-sheet-tip]')).toHaveText(`tipp: ${SHEET_TIPS[code]}`);
    // The whole tip stays inside the work plan.
    const inside = await page.evaluate(() => {
      const plan = document.querySelector('[data-fit-zone="arbeitsplan"]')!.getBoundingClientRect();
      const tip = document.querySelector('[data-sheet-tip]')!.getBoundingClientRect();
      return tip.bottom <= plan.bottom && tip.top >= plan.top;
    });
    expect(inside).toBe(true);
  });
}

test('the shaping note "gärkorb großzügig bemehlen" is the tip, said once', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'print page, runs once');
  await open(page, 'pdf/br-01-weizenbrot/');
  await expect(
    page.locator('[data-pdf-sheet]').getByText('gärkorb großzügig bemehlen'),
  ).toHaveCount(1);
});

test('the toast bake line names its time, the stockgare counts from kneading', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'print page, runs once');
  await open(page, 'pdf/br-05-sauerteig-toast/');
  // Ranges carry a word joiner after the dash (glueUnits).
  const plan = page.locator('[data-fit-zone="arbeitsplan"]');
  await expect(plan).toContainText(/35–\u2060?40\smin mit deckel 200\s°C/);
  await expect(plan).toContainText('(ab kneten)');
  await expect(plan).toContainText(/\(dinkel 2,5–\u2060?3,5\sh\)/);
});
