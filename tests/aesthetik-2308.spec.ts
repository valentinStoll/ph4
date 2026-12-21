import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { RECIPE, builtVersions, expectAxeClean } from './aesthetik-b-helpers';

// Aesthetics round, builder 27: proposal 23-8, drawer
// (`?stil=2308a|b`, src/aesthetik/2308-drawer/): the menu and the parts sheet
// of the phone travel straight in 0.2s.
const isPhone = (name: string) => name.startsWith('mobile');
const isReduced = (name: string) => name.endsWith('-reduced');

/** Transition of the menu frame while it changes its size, read in the click's own task. */
const menuTravel = (page: Page) =>
  page.evaluate(() => {
    document.querySelector<HTMLElement>('[data-morph-nav-toggle]')!.click();
    const frame = document.querySelector('.morph-nav__frame')!;
    const style = getComputedStyle(frame);
    const panel = frame.querySelector('.morph-nav__panel');
    return {
      morphing: frame.classList.contains('morph-nav__frame--morphing'),
      properties: style.transitionProperty,
      durations: style.transitionDuration,
      curves: style.transitionTimingFunction,
      panelAnimation: panel ? getComputedStyle(panel).animationName : '',
      rowAnimation: panel ? getComputedStyle(panel.querySelector('li')!).animationName : '',
      rowDelays: panel
        ? [...panel.querySelectorAll('li')].map((row) => getComputedStyle(row).animationDelay)
        : [],
    };
  });

/** The parts sheet right after the tap on the bar (phone only). */
const sheetTravel = (page: Page) =>
  page.evaluate(() => {
    document.querySelector<HTMLElement>('[data-parts-bar]')!.click();
    const dialog = document.querySelector<HTMLDialogElement>('[data-parts-sheet-dialog]')!;
    const style = getComputedStyle(dialog);
    const backdrop = getComputedStyle(dialog, '::backdrop');
    return {
      open: dialog.open,
      duration: style.transitionDuration,
      curve: style.transitionTimingFunction,
      backdropCurve: backdrop.transitionTimingFunction,
      // How far below its place the sheet starts, and its own height.
      startOffset: new DOMMatrixReadOnly(style.transform).m42,
      height: dialog.getBoundingClientRect().height,
      barHeight: document.querySelector('[data-parts-bar]')!.getBoundingClientRect().height,
    };
  });

aesthetikTest('without ?stil= menu and sheet travel as today', async ({ page }, testInfo) => {
  aesthetikTest.skip(isReduced(testInfo.project.name), 'no travel with reduced motion');
  await page.goto(RECIPE);
  const menu = await menuTravel(page);
  // The panel step of the site is 0.35s since the takeover (2312b, 2026-12-21).
  expect(menu.durations).toBe('0.35s, 0.35s');
  expect(menu.panelAnimation).toBe('none');
});

for (const version of builtVersions(2308)) {
  aesthetikTest.describe(`?stil=2308${version}`, () => {
    aesthetikTest(
      'the menu travels straight in 0.2s and is usable at once',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(isReduced(testInfo.project.name), 'no travel with reduced motion');
        await page.goto(`${RECIPE}?stil=2308${version}&aesthetik-panel=aus`);
        const menu = await menuTravel(page);
        expect(menu.morphing).toBe(true);
        expect(menu.curves).toMatch(/^linear/);
        if (version === 'a') {
          expect(menu.durations).toBe('0.2s, 0.2s');
          expect(menu.panelAnimation).toBe('none');
        } else {
          // Only the height travels: the frame jumps to its width.
          expect(menu.properties).toBe('height');
          expect(menu.durations).toBe('0.2s');
          expect(menu.panelAnimation).toBe('ae-drawer-list-out');
          expect(menu.rowAnimation).toBe('ae-drawer-row');
          expect(menu.rowDelays.slice(0, 3)).toEqual(['0s', '0.04s', '0.08s']);
        }
        // Open, not only opening, well before today's 0.35s.
        await expect(page.locator('.morph-nav__frame--open')).toBeVisible({ timeout: 400 });
        // A link of the menu takes the tap right away.
        await page.locator('.morph-nav__link').first().click();
        await expect(page).toHaveURL(/\/starter\//);
      },
    );

    aesthetikTest('the menu closes again and gives the focus back', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2308${version}&aesthetik-panel=aus`);
      const toggle = page.locator('[data-morph-nav-toggle]');
      await toggle.click();
      await expect(page.locator('.morph-nav__frame--open')).toBeVisible();
      // Every row has set down, the last ones too.
      const links = page.locator('.morph-nav__link');
      for (let row = 0; row < (await links.count()); row += 1) {
        await expect(links.nth(row)).toBeVisible();
      }
      await page.keyboard.press('Escape');
      await expect(page.locator('.morph-nav__frame--closed')).toBeVisible();
      await expect(page.locator('.morph-nav__panel')).toHaveCount(0);
      await expect(toggle).toBeFocused();
    });

    aesthetikTest(
      'the parts sheet travels straight, the dimming switches',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(!isPhone(testInfo.project.name), 'the sheet is the phone');
        await page.goto(`${RECIPE}?stil=2308${version}&aesthetik-panel=aus`);
        const sheet = await sheetTravel(page);
        expect(sheet.open).toBe(true);
        if (isReduced(testInfo.project.name)) {
          // Open without travel, as today.
          expect(sheet.duration).not.toBe('0.2s');
        } else {
          expect(sheet.duration).toBe('0.2s');
          expect(sheet.curve).toBe('linear');
          expect(sheet.backdropCurve).toMatch(/^steps\(1/);
          if (version === 'b') {
            // The sheet starts with its black bar on the fixed bar.
            expect(sheet.startOffset).toBeGreaterThan(sheet.height - sheet.barHeight - 4);
            expect(sheet.startOffset).toBeLessThan(sheet.height - sheet.barHeight + 4);
          } else {
            expect(Math.round(sheet.startOffset)).toBe(Math.round(sheet.height));
          }
        }
        const dialog = page.locator('[data-parts-sheet-dialog]');
        await expect(dialog).toHaveAttribute('data-state', 'open');
        await page.locator('[data-parts-close]').click();
        await expect(dialog).not.toHaveAttribute('open', '');
        await expect(page.locator('[data-parts-bar]')).toBeFocused();
      },
    );

    aesthetikTest('axe finds nothing with the menu open', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2308${version}&aesthetik-panel=aus`);
      await page.locator('[data-morph-nav-toggle]').click();
      await expect(page.locator('.morph-nav__frame--open')).toBeVisible();
      await expectAxeClean(page);
    });
  });
}
