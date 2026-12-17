import type { Locator, Page } from '@playwright/test';
import { test, expect } from './fixtures';

// Valentin feedback round 3: home "Was ich gelernt habe" as accordions in two
// columns (B-079), FAQ questions distinct from answers (B-080), mobile hero
// CTA small and below the loaf (B-083).

const RECIPE_PATH = '/rezepte/br-01-weizenbrot/';
const isMobileProject = (projectName: string) => projectName.startsWith('mobile');

async function open(page: Page, path: string) {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
}

const isOpen = (item: Locator) => item.evaluate((element) => (element as HTMLDetailsElement).open);

/** Computed font family, weight and size of the first match. */
const fontOf = (locator: Locator) =>
  locator.first().evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      family: style.fontFamily,
      weight: Number(style.fontWeight),
      size: parseFloat(style.fontSize),
    };
  });

test.describe('home lessons', () => {
  test.beforeEach(async ({ page }) => {
    await open(page, '/');
  });

  test('two columns plus "erste schritte" below, closed accordions', async ({ page }, testInfo) => {
    const columns = page.locator('.home-lessons__column');
    await expect(columns).toHaveCount(3);
    await expect(columns.nth(0).locator('.home-lessons__tag')).toHaveText('ging schief');
    await expect(columns.nth(1).locator('.home-lessons__tag')).toHaveText('abkürzung');
    await expect(columns.nth(2).locator('.home-lessons__tag')).toHaveText('erste schritte');
    const items = page.locator('.home-lessons__item');
    expect(await items.count()).toBeGreaterThanOrEqual(3);
    for (const item of await items.all()) {
      expect(await item.evaluate((element) => element.tagName)).toBe('DETAILS');
      expect(await isOpen(item)).toBe(false);
    }
    if (!isMobileProject(testInfo.project.name)) {
      const [left, right] = await Promise.all([
        columns.nth(0).boundingBox(),
        columns.nth(1).boundingBox(),
      ]);
      expect(right!.x).toBeGreaterThan(left!.x + left!.width - 1);
      expect(Math.abs(right!.y - left!.y)).toBeLessThan(2);
    }
    // "erste schritte" spans the full width below both columns.
    const [first, below] = await Promise.all([
      columns.nth(0).boundingBox(),
      columns.nth(2).boundingBox(),
    ]);
    expect(below!.y).toBeGreaterThan(first!.y + first!.height - 1);
    expect(Math.abs(below!.x - first!.x)).toBeLessThan(2);
  });

  test('flour question opens a table (desktop) or stacked blocks (mobile)', async ({
    page,
  }, testInfo) => {
    const item = page.locator('.home-lessons__item', { hasText: 'Welche Mehle verwende ich?' });
    await item.locator('summary').click();
    await expect(item.locator('.flour-table__intro')).toContainText('pro 100 g');
    await expect(item.locator('.flour-table__rules p')).toHaveCount(3);
    const table = item.locator('.flour-table__table');
    const stacked = item.locator('.flour-table__stacked');
    if (isMobileProject(testInfo.project.name)) {
      await expect(table).toBeHidden();
      await expect(stacked.locator('.flour-table__card')).toHaveCount(10);
    } else {
      await expect(stacked).toBeHidden();
      await expect(table.locator('tbody tr:not(.flour-table__group-row)')).toHaveCount(10);
      await expect(table.locator('.flour-table__group')).toHaveText([
        'Helle Weizenmehle',
        'Dunkleres Weizenmehl',
        'Vollkornmehle',
      ]);
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('a question opens and closes with click, Enter and Space', async ({ page }) => {
    const item = page.locator('.home-lessons__item').first();
    const summary = item.locator('summary');
    const answer = item.locator('.faq-item__answer');
    await expect(answer).toBeHidden();
    await summary.click();
    expect(await isOpen(item)).toBe(true);
    await expect(answer).toBeVisible();
    await summary.click();
    expect(await isOpen(item)).toBe(false);

    await summary.focus();
    await page.keyboard.press('Enter');
    expect(await isOpen(item)).toBe(true);
    await expect(item.locator('.faq-item__plus')).toHaveCSS('transform', /matrix/);
    await page.keyboard.press('Space');
    expect(await isOpen(item)).toBe(false);
  });

  test('the summary exposes its expanded state to assistive tech', async ({ page }) => {
    const summary = page.locator('.home-lessons__item').first().locator('summary');
    // Native <summary> has no aria-expanded attribute; read Chromium's accessibility tree.
    const cdp = await page.context().newCDPSession(page);
    const expanded = async () => {
      const { root } = await cdp.send('DOM.getDocument');
      const { nodeId } = await cdp.send('DOM.querySelector', {
        nodeId: root.nodeId,
        selector: '.home-lessons__item summary',
      });
      const { nodes } = await cdp.send('Accessibility.getPartialAXTree', {
        nodeId,
        fetchRelatives: false,
      });
      const property = nodes[0].properties?.find((entry) => entry.name === 'expanded');
      return property?.value.value as boolean | undefined;
    };
    expect(await expanded()).toBe(false);
    await summary.click();
    expect(await expanded()).toBe(true);
  });

  test('same accordion style as the recipe FAQ', async ({ page }) => {
    const home = await fontOf(page.locator('.home-lessons .faq-item__question'));
    await open(page, RECIPE_PATH);
    const recipe = await fontOf(page.locator('.recipe-faq .faq-item__question'));
    expect(home).toEqual(recipe);
  });
});

for (const path of ['/', RECIPE_PATH]) {
  test(`FAQ questions differ from answers in face and size (${path})`, async ({ page }) => {
    await open(page, path);
    const item = page.locator('.faq-item').first();
    if (!(await isOpen(item))) await item.locator('summary').click();
    const question = await fontOf(item.locator('.faq-item__question'));
    const answer = await fontOf(item.locator('.faq-item__answer'));
    expect(question.family).not.toBe(answer.family);
    expect(question.weight).toBeGreaterThanOrEqual(700);
    expect(question.size).toBeGreaterThanOrEqual(answer.size * 1.25);
  });
}

test('home hero CTA: one line, at least 44px tall; on mobile small and right below the loaf', async ({
  page,
}, testInfo) => {
  await open(page, '/');
  const intro = page.locator('[data-home-section="intro"]');
  const cta = intro.getByRole('link', { name: /Zuerst: Starter füttern/ });
  const ctaBox = (await cta.boundingBox())!;
  expect(ctaBox.height).toBeGreaterThanOrEqual(44);
  const label = cta.locator('.starter-button__label');
  // One line box: a wrapped label would return one client rect per line.
  const lineCount = await label.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getClientRects().length;
  });
  expect(lineCount).toBe(1);
  const code = (await cta.locator('.starter-button__code').boundingBox())!;
  const labelBox = (await label.boundingBox())!;
  // Code and label share one row.
  expect(Math.abs(code.y + code.height / 2 - (labelBox.y + labelBox.height / 2))).toBeLessThan(
    labelBox.height / 2,
  );

  if (!isMobileProject(testInfo.project.name)) return;
  const figure = (await intro.locator('.home-intro__loaf').boundingBox())!;
  const dimensionLabel = (await intro.locator('[data-dimension-label]').boundingBox())!;
  expect(ctaBox.y, 'CTA below the loaf figure').toBeGreaterThanOrEqual(figure.y + figure.height);
  expect(ctaBox.y, 'CTA below the dimension label').toBeGreaterThan(
    dimensionLabel.y + dimensionLabel.height,
  );
  expect(ctaBox.y - (figure.y + figure.height), 'CTA close to the loaf').toBeLessThanOrEqual(24);
  expect(ctaBox.height, 'smaller than the desktop CTA').toBeLessThanOrEqual(56);
  expect(ctaBox.x + ctaBox.width).toBeLessThanOrEqual(page.viewportSize()!.width);
});
