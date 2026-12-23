import AxeBuilder from '@axe-core/playwright';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';
import { isSwitchable } from '../src/aesthetik/types';

// Aesthetics round, proposal 2205 (docs/aesthetik/25-auswahl.md): the flour
// sheet as a sheet with lines. Runs against dist-aesthetik/.
const HOME = basePath();
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const builtVersions = (STYLES_A.find((proposal) => proposal.number === 2205)?.versions ?? [])
  // Switchable only: since the night build-in (2026-12-22) the versions no
  // longer work over the site and are closed (registry `status`).
  .filter(isSwitchable)
  .map((version) => version.id);
// Palette "Rohbau" (theme 1), the site's colours since the takeover (2026-12-21).
const INK = 'rgb(10, 10, 10)';
const ACCENT = 'rgb(21, 45, 176)';

/** Texts and box facts of the flour sheet with both parts open. */
async function flourSheet(page: import('@playwright/test').Page) {
  await page.evaluate(() => {
    document
      .querySelectorAll<HTMLDetailsElement>('.home-fold__details')
      .forEach((details) => (details.open = true));
  });
  return page.evaluate(() => {
    const style = (selector: string) => getComputedStyle(document.querySelector(selector)!);
    return {
      texts: [...document.querySelectorAll('.menu-card')].map((card) =>
        (card as HTMLElement).innerText.replace(/\s+/g, ' ').trim(),
      ),
      radius: style('.menu-card').borderTopLeftRadius,
      rowRadius: style('.menu-card__row').borderTopLeftRadius,
      // Valentin, 2026-12-23: "Die gepunkteten Striche stören": the site has no leader any more.
      leader: document.querySelector('#herkunft .menu-card__leader')
        ? style('#herkunft .menu-card__leader').borderBottomStyle
        : 'none',
      titleColour: style('#herkunft .menu-card__title').color,
      valueColour: style('#herkunft .menu-card__value').color,
      breadColour: style('#speisekarte .overview-bread__link').color,
      breadLine: style('#speisekarte .overview-bread__link').textDecorationStyle,
      titleBackground: style('#herkunft .menu-card__title').backgroundColor,
      valueFigures: style('#herkunft .menu-card__value').fontVariantNumeric,
    };
  });
}

aesthetikTest.describe('2205: the flour sheet with lines', () => {
  for (const version of builtVersions) {
    aesthetikTest(
      `2205${version}: square, ink, no dots, every text as before`,
      async ({ page }, testInfo) => {
        await page.goto(`${HOME}mehl/`);
        const before = await flourSheet(page);
        expect(before.radius).not.toBe('0px');
        expect(before.valueColour).toBe(ACCENT);
        await page.goto(`${HOME}mehl/?stil=2205${version}`);
        const sheet = await flourSheet(page);
        // No text, value or order changes.
        expect(sheet.texts).toEqual(before.texts);
        expect(sheet.radius).toBe('0px');
        expect(sheet.rowRadius).toBe('0px');
        expect(sheet.leader).not.toBe('dotted');
        expect(sheet.valueColour).toBe(INK);
        expect(sheet.breadColour).toBe(INK);
        if (!testInfo.project.name.startsWith('mobile')) expect(sheet.breadLine).toBe('solid');
        if (version === 'a') expect(sheet.titleColour).toBe(INK);
        if (version === 'b') {
          expect(sheet.titleBackground).toBe(INK);
          expect(sheet.valueFigures).toContain('tabular-nums');
          // "Eiweiß" stays in every row: no new column head.
          const proteins = await page.locator('#herkunft [data-flour-protein]').allInnerTexts();
          expect(proteins.length).toBeGreaterThan(0);
          expect(proteins.every((text) => text.includes('Eiweiß'))).toBe(true);
        }
        // The preview photo still hangs on the bread name (fine pointer only).
        if (!testInfo.project.name.startsWith('mobile')) {
          const bread = page.locator('#speisekarte .overview-bread').first();
          await bread.scrollIntoViewIfNeeded();
          await bread.locator('.overview-bread__link').hover();
          await expect(bread.locator('.overview-bread__photo')).toBeVisible();
          // Blue is the choice.
          await expect(bread.locator('.overview-bread__link')).toHaveCSS('color', ACCENT);
        }
        const { violations } = await new AxeBuilder({ page })
          .include('#herkunft')
          .include('#speisekarte')
          .withTags(AA_TAGS)
          .analyze();
        expect(violations).toEqual([]);
      },
    );
  }
});
