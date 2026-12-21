import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { RECIPE, builtVersions, expectAxeClean, sidewaysOverflow } from './aesthetik-b-helpers';

// Aesthetics round, builder 27b: type proposal 6, the menu as an index
// (`?stil=2406a|b`, src/aesthetik/2406-menu-index/): the code of the sheet
// before every name, in b also the duration of the first plan on the right.
// The flour page joined the menu on 2026-12-21: Starter, Mehl, recipes.
const NAMES = [
  'Starter',
  'Mehl',
  'Weizenbrot',
  'Vollkornbrot',
  'Roggenmischbrot',
  'Saatenbrot',
  'Sauerteig-Toast',
  'Focaccia',
  'Ciabatta',
];

/** Opens the menu and waits until it stands open (after the morph). */
async function openMenu(page: Page): Promise<void> {
  await page.locator('[data-morph-nav-toggle]').click();
  await expect(page.locator('.morph-nav__panel')).toBeVisible();
  await expect(page.locator('.morph-nav__frame--morphing')).toHaveCount(0);
}

/** Every row of the open menu: its cells and where they stand. */
const menuRows = (page: Page) =>
  page.evaluate(() => {
    const panel = document.querySelector<HTMLElement>('.morph-nav__panel')!;
    const panelBox = panel.getBoundingClientRect();
    const contentRight = panelBox.right - parseFloat(getComputedStyle(panel).paddingRight);
    return [...panel.querySelectorAll<HTMLAnchorElement>('.morph-nav__link')].map((link) => {
      const code = link.querySelector<HTMLElement>('.ae-menu-code');
      const duration = link.querySelector<HTMLElement>('.ae-menu-duration');
      const nameNode = [...link.childNodes].find(
        (node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim(),
      )!;
      const range = document.createRange();
      range.selectNodeContents(nameNode);
      const shown = (element: HTMLElement | null) =>
        element !== null && element.getClientRects().length > 0;
      return {
        name: nameNode.textContent!.trim(),
        nameLeft: Math.round(range.getBoundingClientRect().left),
        code: shown(code) ? code!.textContent!.trim() : null,
        codeFont: code ? getComputedStyle(code).fontFamily : '',
        codeSize: code ? getComputedStyle(code).fontSize : '',
        duration: shown(duration) ? duration!.textContent!.trim() : null,
        nameSize: getComputedStyle(link).fontSize,
        right: Math.max(
          ...[...link.querySelectorAll('*')].map((cell) => cell.getBoundingClientRect().right),
          range.getBoundingClientRect().right,
        ),
        contentRight,
      };
    });
  });

aesthetikTest('without ?stil= the menu shows names only', async ({ page }) => {
  await page.goto(RECIPE);
  await openMenu(page);
  const rows = await menuRows(page);
  expect(rows.map((row) => row.name)).toEqual(NAMES);
  for (const row of rows) expect([row.code, row.duration]).toEqual([null, null]);
  await expect(page.locator('.morph-nav__link').first()).toHaveCSS('display', 'block');
});

for (const version of builtVersions(2406)) {
  aesthetikTest.describe(`?stil=2406${version}`, () => {
    aesthetikTest('every name has its code and stands in one line', async ({ page }, testInfo) => {
      const phone = testInfo.project.name.startsWith('mobile');
      await page.goto(`${RECIPE}?stil=2406${version}`);
      await openMenu(page);
      const rows = await menuRows(page);
      expect(rows.map((row) => row.name)).toEqual(NAMES);
      expect(rows.map((row) => row.code)).toEqual([
        'ST-00',
        'MH-00',
        ...NAMES.slice(2).map((_, index) => `BR-0${index + 1}`),
      ]);
      expect(new Set(rows.map((row) => row.nameLeft)).size).toBe(1);
      for (const row of rows) expect(row.right).toBeLessThanOrEqual(row.contentRight + 1);
      if (version === 'a') {
        expect(rows[0].codeFont).toContain('Martian Mono');
        expect(rows[0].codeSize).toBe('10px');
        for (const row of rows) expect(row.duration).toBeNull();
      } else {
        expect(rows[0].codeFont).toContain('Big Shoulders Stencil');
        expect(rows[0].codeSize).toBe('14px');
        expect(rows[0].nameSize).toBe(phone ? '30px' : '40px');
        expect(rows[0].duration).toBeNull();
        expect(rows[1].duration).toBeNull();
        for (const row of rows.slice(2)) expect(row.duration).toMatch(/^ca\. \d+ h$/);
      }
      expect(await sidewaysOverflow(page)).toBe(0);
    });

    aesthetikTest(
      'the link names stay the names, rows stay 44px on the phone',
      async ({ page }, testInfo) => {
        const phone = testInfo.project.name.startsWith('mobile');
        await page.goto(`${RECIPE}?stil=2406${version}`);
        await openMenu(page);
        const panel = page.locator('.morph-nav__panel');
        for (const name of NAMES) {
          const link = panel.getByRole('link', { name, exact: true });
          await expect(link).toBeVisible();
          if (phone) expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
        }
      },
    );

    aesthetikTest('axe finds nothing in the open menu', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2406${version}&aesthetik-panel=aus`);
      await openMenu(page);
      await expectAxeClean(page);
    });
  });
}
