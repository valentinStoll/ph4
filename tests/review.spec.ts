import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { glueHyphens } from '../src/lib/typography';

// Review round (docs/review/4-plan.md): focused tests for the P items.

const BR02 = `${basePath()}rezepte/br-02-halbvollkornbrot/`;
const SHEET = '#parts-sheet';

const isMobile = (name: string) => name.startsWith('mobile');

async function openRecipe(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
  // The controls work once the page script bound the root.
  await page.locator('[data-recipe][data-active-factor]').waitFor({ state: 'attached' });
}

/** Waits until the mobile sheet has slid in and no transition is running. */
const sheetSettled = (page: Page) =>
  page.waitForFunction(() => {
    const dialog = document.querySelector('#parts-sheet') as HTMLDialogElement;
    return dialog.open && dialog.dataset.state === 'open' && dialog.getAnimations().length === 0;
  });

test.describe('P-08: variant, plan and amount kept in the address', () => {
  test('BR-02 Dunkel + Weizen, An einem Tag, 2×: "Zurück" from the starter page keeps the choice', async ({
    page,
  }, testInfo) => {
    const mobile = isMobile(testInfo.project.name);
    await openRecipe(page, BR02);
    // Valentin, 2026-12-20: Hell + Weizen is the default now, so the test picks Dunkel.
    await page
      .locator('[data-recipe-option="axis"][data-axis="basis"][data-value="herzhaft"]')
      .click();
    await page
      .locator('[data-recipe-option="axis"][data-axis="vollkorn"][data-value="weizen"]')
      .click();
    await page.locator('.plan-toggle [data-recipe-option="plan"][data-value="tag"]').click();
    // The parts list with "andere menge": the aside on desktop, the sheet on the phone.
    const parts = mobile ? SHEET : '.recipe-aside';
    if (mobile) {
      await page.locator('[data-parts-bar]').tap();
      await sheetSettled(page);
    }
    await page.locator(`${parts} [data-scale-toggle]`).click();
    await page.locator(`${parts} [data-recipe-option="factor"][data-value="2"]`).click();

    const search = () => new URL(page.url()).searchParams;
    await expect.poll(() => search().get('variante')).toBe('herzhaft-weizen');
    expect(search().get('plan')).toBe('tag');
    expect(search().get('menge')).toBe('2');

    await page.locator(`${parts} .parts-list__starter-link:visible`).click();
    await page.waitForURL(/\/starter\/$/);
    await page.goBack();
    await page.waitForURL(/variante=herzhaft-weizen/);
    await page.locator('[data-recipe][data-active-factor="2"]').waitFor({ state: 'attached' });

    const root = page.locator('[data-recipe]');
    await expect(root).toHaveAttribute('data-active-variant', 'herzhaft-weizen');
    await expect(root).toHaveAttribute('data-active-plan', 'tag');
    await expect(
      page.locator('[data-recipe-option="axis"][data-axis="basis"][data-value="herzhaft"]'),
    ).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.locator('[data-recipe-option="axis"][data-axis="vollkorn"][data-value="weizen"]'),
    ).toHaveAttribute('aria-pressed', 'true');
    await expect(
      page.locator('.plan-toggle [data-recipe-option="plan"][data-value="tag"]'),
    ).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.recipe-aside [data-yield]')).toHaveText('2 laibe');
    // "andere menge" opens so the active factor is visible.
    await expect(page.locator('.recipe-aside [data-scale-toggle]')).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    await expect(
      page.locator('.recipe-aside [data-recipe-option="factor"][data-value="2"]'),
    ).toHaveAttribute('aria-pressed', 'true');
    for (const link of await page.locator('[data-pdf-link]').all()) {
      await expect(link).toHaveAttribute(
        'href',
        `${basePath()}pdf/br-02-halbvollkornbrot-herzhaft-weizen-tag-2x.pdf`,
      );
    }
  });

  test('unknown values in the address fall back to the defaults', async ({ page }) => {
    await openRecipe(page, `${BR02}?variante=x&plan=y&menge=9`);
    const root = page.locator('[data-recipe]');
    // Valentin, 2026-12-20: the default is the first button of each row (Hell + Weizen).
    await expect(root).toHaveAttribute('data-active-variant', 'mild-weizen');
    await expect(root).toHaveAttribute('data-active-plan', 'nacht');
    await expect(root).toHaveAttribute('data-active-factor', '1');
    await expect(page.locator('.recipe-aside [data-yield]')).toHaveText('1 laib');
    await expect(page.locator('.recipe-aside [data-scale-toggle]')).toHaveAttribute(
      'aria-expanded',
      'false',
    );
  });

  test('back to the defaults leaves the address without parameters and keeps the hash', async ({
    page,
  }) => {
    await openRecipe(page, `${BR02}?plan=tag#zeitplan`);
    await expect(page.locator('[data-recipe]')).toHaveAttribute('data-active-plan', 'tag');
    await page.locator('.plan-toggle [data-recipe-option="plan"][data-value="nacht"]').click();
    await expect.poll(() => new URL(page.url()).search).toBe('');
    expect(new URL(page.url()).hash).toBe('#zeitplan');
  });
});

test.describe('P-09: reduced motion, the sheet backdrop has no fade', () => {
  test('backdrop transition is 0s with reduced motion', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'mobile-reduced', 'phone with reduced motion only');
    await openRecipe(page, BR02);
    await page.locator('[data-parts-bar]').tap();
    await expect(page.locator(SHEET)).toHaveAttribute('data-state', 'open');
    const duration = await page
      .locator(SHEET)
      .evaluate((dialog) => getComputedStyle(dialog, '::backdrop').transitionDuration);
    expect(duration).toBe('0s');
  });
});

test.describe('P-10: flour page targets at least 44px tall on the phone', () => {
  // The home folds are gone (2026-12-21); the flour page's chapter index takes their place.
  test('chapter index links', async ({ page }, testInfo) => {
    test.skip(!isMobile(testInfo.project.name), 'phone only');
    await page.goto(`${basePath()}mehl/`);
    await page.evaluate(() => document.fonts.ready);
    const links = page.locator('.flour-page__index a');
    expect(await links.count()).toBe(3);
    for (const link of await links.all()) {
      const box = await link.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });
});

test.describe('P-11: toggle labels at 10px on the phone', () => {
  test('BR-02 "basis", "vollkorn" and "plan"', async ({ page }, testInfo) => {
    test.skip(!isMobile(testInfo.project.name), 'phone only');
    await openRecipe(page, BR02);
    const sizes = await page
      .locator('.recipe-toggles__label, .plan-toggle__label')
      .evaluateAll((labels) =>
        labels
          .filter((label) => label.getClientRects().length > 0)
          .map((label) => [label.textContent?.trim(), getComputedStyle(label).fontSize]),
      );
    expect(sizes.map(([text]) => text)).toEqual(['basis', 'vollkorn', 'plan']);
    for (const [, size] of sizes) expect(size).toBe('10px');
  });
});

test.describe('P-12: a space before the arrow in "schließen ↓"', () => {
  test('open sheet arrow has a leading space like the closed bar', async ({ page }, testInfo) => {
    test.skip(!isMobile(testInfo.project.name), 'phone only');
    await openRecipe(page, BR02);
    const arrow = (selector: string) =>
      page
        .locator(`${selector} .parts-bar__count > [aria-hidden="true"]:not(.parts-follow)`)
        .textContent();
    expect(await arrow('[data-parts-bar]')).toBe(' ↑');
    expect(await arrow(`${SHEET} .parts-sheet__close`)).toBe(' ↓');
  });
});

test.describe('P-13: parts list head in lowercase', () => {
  const heads: Array<[string, string]> = [
    ['br-05-sauerteig-toast', '1 toastbrot'],
    ['br-06-focaccia', '1 focaccia'],
    // Valentin's text pass (2026-12-22): "2 Ciabattas".
    ['br-07-ciabatta', '2 ciabattas'],
  ];
  for (const [slug, head] of heads) {
    test(`${slug}: "${head}"`, async ({ page }, testInfo) => {
      test.skip(isMobile(testInfo.project.name), 'the page list is desktop only');
      await openRecipe(page, `${basePath()}rezepte/${slug}/`);
      await expect(page.locator('.recipe-aside .parts-list__yield')).toHaveCSS(
        'text-transform',
        'lowercase',
      );
      expect(await page.locator('.recipe-aside .parts-list__yield').innerText()).toBe(head);
    });
  }
});

test.describe('P-14: "S-Fit" stays whole on the PDF sheets', () => {
  test('glueHyphens joins letter-hyphen-letter only', () => {
    expect(glueHyphens('Weizenmehl 550 S-Fit')).toBe('Weizenmehl 550 S-⁠Fit');
    expect(glueHyphens('T65/T55/550 S-Fit (Kochstück)')).toBe('T65/T55/550 S-⁠Fit (Kochstück)');
    expect(glueHyphens('3-4 h')).toBe('3-4 h');
  });

  // The BR-01 default sheet is Pain de Campagne since 2026-12-20 (no S-Fit): Landbrot by name.
  for (const sheet of [
    'br-01-weizenbrot-herzhaft',
    'br-01-weizenbrot-mild',
    'br-05-sauerteig-toast',
  ]) {
    test(`${sheet}: no line break inside "S-Fit"`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'desktop', 'print page, one project is enough');
      await page.setViewportSize({ width: 794, height: 1123 });
      await page.goto(`${basePath()}pdf/${sheet}/`);
      await page.evaluate(() => document.fonts.ready);
      // Night round N6-A: the parts list of the drawing sheet.
      const lines = await page.locator('.za__part-name').evaluateAll((names) =>
        names
          .filter((name) => (name.textContent ?? '').includes('S-'))
          .map((name) => {
            const node = name.firstChild!;
            const start = (node.textContent ?? '').indexOf('S-');
            const range = document.createRange();
            range.setStart(node, start);
            range.setEnd(node, start + 'S-⁠Fit'.length);
            return new Set([...range.getClientRects()].map((rect) => Math.round(rect.top))).size;
          }),
      );
      expect(lines.length).toBeGreaterThan(0);
      for (const count of lines) expect(count).toBe(1);
    });
  }
});
