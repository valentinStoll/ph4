import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_B } from '../src/aesthetik/registry-b';

// Aesthetics round, builder 27: proposal 23-2, page change without the blue
// screen (`?stil=2302a|b|c`, src/aesthetik/2302-page-change/).
const HOME = basePath();
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const built = (version: string) =>
  STYLES_B.find((proposal) => proposal.number === 2302)?.versions.find(
    (entry) => entry.id === version,
  )?.built === true;
const reduced = (projectName: string) => projectName.endsWith('-reduced');

/** Parts of the variants that exist right now, and whether the blue wipe is in the picture. */
const parts = (page: Page) =>
  page.evaluate(() => {
    const shown = (selector: string) => {
      const element = document.querySelector<HTMLElement>(selector);
      if (!element) return false;
      const style = getComputedStyle(element);
      return style.visibility !== 'hidden' && style.display !== 'none';
    };
    return {
      sheet: shown('.ae-page-sheet'),
      cut: document.querySelectorAll('.ae-page-cut').length,
      flap: shown('.ae-page-flap'),
      label: document.querySelector('.ae-page-flap__label')?.textContent ?? '',
      wipe: shown('.page-wipe'),
    };
  });

/** Clicks the starter button of the home page and reports what stood in the picture meanwhile. */
async function changePage(page: Page) {
  const button = page.locator('.home-starter__button');
  await button.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await button.click({ noWaitAfter: true });
  const seen = { sheet: false, cut: 0, flap: false, label: '', wipe: false };
  const end = Date.now() + 2500;
  while (Date.now() < end) {
    const now = await parts(page).catch(() => null);
    if (now) {
      seen.sheet ||= now.sheet;
      seen.cut = Math.max(seen.cut, now.cut);
      seen.flap ||= now.flap;
      seen.label ||= now.label;
      seen.wipe ||= now.wipe;
    }
    if (new URL(page.url()).pathname.endsWith('/starter/') && now && !now.sheet && !now.cut) {
      if (!now.flap && !now.wipe) break;
    }
    await page.waitForTimeout(40);
  }
  await page.waitForURL(/\/starter\/$/);
  return seen;
}

aesthetikTest(
  'without ?stil= the page changes with the blue wipe and no part exists',
  async ({ page }, testInfo) => {
    await page.goto(HOME);
    const seen = await changePage(page);
    expect(seen).toMatchObject({ sheet: false, cut: 0, flap: false });
    expect(seen.wipe).toBe(!reduced(testInfo.project.name));
    expect(await page.locator('.ae-page-sheet, .ae-page-cut, .ae-page-flap').count()).toBe(0);
  },
);

for (const version of ['a', 'b', 'c'].filter(built)) {
  aesthetikTest.describe(`?stil=2302${version}`, () => {
    aesthetikTest(
      'changes the page its own way, never blue, and cleans up',
      async ({ page }, testInfo) => {
        await page.goto(`${HOME}?stil=2302${version}`);
        const seen = await changePage(page);
        expect(seen.wipe).toBe(false);
        if (reduced(testInfo.project.name)) {
          // Reduced motion: the change is instant, as today.
          expect(seen).toMatchObject({ sheet: false, cut: 0, flap: false });
        } else if (version === 'a') {
          expect(seen.sheet).toBe(true);
        } else if (version === 'b') {
          expect(seen.cut).toBe(2);
        } else {
          expect(seen.flap).toBe(true);
          // Code and name of the target page, from the data.
          expect(seen.label).toBe('ST-00 · starter');
        }
        // Afterwards nothing is left over and the headings of the new page are free.
        await expect
          .poll(async () => {
            const now = await parts(page);
            return now.sheet || now.flap || now.cut > 0;
          })
          .toBe(false);
        await expect(page.locator('html')).not.toHaveClass(/wipe-hold/);
        await expect(page.locator('html')).not.toHaveAttribute('data-ae-cut');
        await expect(page.locator('.page-hero__name')).toBeVisible();
        await expect(page.locator('.page-hero__name[data-reveal-done]')).toHaveCount(1);
      },
    );

    aesthetikTest('the way back works too', async ({ page }) => {
      await page.goto(`${HOME}?stil=2302${version}`);
      await changePage(page);
      await page.goBack();
      await page.waitForURL((url) => url.pathname === HOME);
      await expect
        .poll(async () => {
          const now = await parts(page);
          return now.sheet || now.flap || now.cut > 0 || now.wipe;
        })
        .toBe(false);
      await expect(page.locator('html')).not.toHaveClass(/wipe-hold/);
      await expect(page.locator('.home-wordmark')).toBeVisible();
    });

    aesthetikTest('"Die Zeile geht auf" stays as it is', async ({ page }, testInfo) => {
      aesthetikTest.skip(reduced(testInfo.project.name), 'the row opens only with motion');
      await page.goto(`${HOME}?stil=2302${version}`);
      const row = page.locator('.recipe-row').first();
      await row.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await row.click({ noWaitAfter: true });
      let own = false;
      const end = Date.now() + 1500;
      while (Date.now() < end) {
        const now = await parts(page).catch(() => null);
        if (now && (now.sheet || now.flap || now.cut > 0 || now.wipe)) own = true;
        await page.waitForTimeout(40);
      }
      await page.waitForURL(/\/rezepte\//);
      expect(own).toBe(false);
    });

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${HOME}?stil=2302${version}&aesthetik-panel=aus`);
      const { violations } = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
      expect(violations).toEqual([]);
    });
  });
}
