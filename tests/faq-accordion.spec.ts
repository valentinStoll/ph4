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

  test('questions grouped by topic, full width, closed accordions', async ({ page }) => {
    const topics = page.locator('.home-lessons__topic');
    await expect(page.locator('.home-lessons__topic-heading')).toHaveText([
      'Erste Schritte',
      'Starter',
      'Teig & Gare',
      'Backen & Aufbewahren',
      'Mehl',
      'Equipment',
    ]);
    const items = page.locator('.home-lessons__item');
    expect(await items.count()).toBeGreaterThanOrEqual(20);
    for (const item of await items.all()) {
      expect(await item.evaluate((element) => element.tagName)).toBe('DETAILS');
      expect(await isOpen(item)).toBe(false);
    }
    // Full width: every topic starts at the same x and is as wide as the section.
    const section = await page.locator('.home-lessons').boundingBox();
    for (const topic of await topics.all()) {
      const box = await topic.boundingBox();
      expect(Math.abs(box!.x - section!.x)).toBeLessThan(2);
      expect(Math.abs(box!.width - section!.width)).toBeLessThan(2);
    }
    // Tags stay on tagged questions; untagged topics show none.
    await expect(topics.nth(0).locator('.tag')).toHaveCount(0);
    await expect(
      topics.nth(1).locator('.home-lessons__item', { hasText: 'Flüssigkeit' }).locator('.tag'),
    ).toHaveText('ging schief');
  });

  test('flour question opens the Stückliste-style table, stacked rows on mobile', async ({
    page,
  }, testInfo) => {
    const item = page.locator('.home-lessons__item', { hasText: 'Welche Mehle verwende ich?' });
    await item.locator('summary').click();
    await expect(item.locator('.flour-sheet__intro')).toContainText('pro 100 g');
    await expect(item.locator('.flour-sheet__rules p')).toHaveCount(3);
    await expect(item).not.toContainText(/(^|[^\d,])13\sg/); // rye fibre value, hidden
    await expect(item).not.toContainText('keine Angabe');
    // Stückliste language: black header bar on millimetre paper.
    await expect(item.locator('.flour-sheet.mm-paper .flour-sheet__head')).toHaveCSS(
      'background-color',
      'rgb(17, 17, 17)',
    );
    const table = item.locator('.flour-sheet__table');
    await expect(table.locator('.flour-sheet__row')).toHaveCount(10);
    await expect(table.locator('.flour-sheet__group-row')).toHaveText([
      'Helle Weizenmehle',
      'Dunkleres Weizenmehl',
      'Vollkornmehle',
    ]);
    const header = table.locator('.flour-sheet__columns');
    if (isMobileProject(testInfo.project.name)) {
      // Rows become blocks; the column header is not needed.
      await expect(header).toBeHidden();
    } else {
      // Ballaststoffe are kept in the data but never shown (Valentin: not reliable).
      await expect(header.locator('th')).toHaveText(['Mehl', 'Eiweiß', 'Besonderheit', 'Wofür']);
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

test('home starter button: one line, at least 44px tall (round 5: the only one)', async ({
  page,
}) => {
  await open(page, '/');
  const button = page
    .locator('[data-home-section="starter"]')
    .getByRole('link', { name: 'So füttere ich ihn' });
  await expect(button).toHaveCount(1);
  const box = (await button.boundingBox())!;
  expect(box.height).toBeGreaterThanOrEqual(44);
  const lineCount = await button.locator('.starter-button__label').evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    return range.getClientRects().length;
  });
  expect(lineCount).toBe(1);
  expect(box.x + box.width).toBeLessThanOrEqual(page.viewportSize()!.width);
});
