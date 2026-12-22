import AxeBuilder from '@axe-core/playwright';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';
import { isSwitchable } from '../src/aesthetik/types';

// Aesthetics round, proposal 2208 (docs/aesthetik/25-auswahl.md): a sign
// under the loaf of the home page. Runs against dist-aesthetik/.
const HOME = basePath();
const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const builtVersions = (STYLES_A.find((proposal) => proposal.number === 2208)?.versions ?? [])
  // Switchable only: since the night build-in (2026-12-22) the versions no
  // longer work over the site and are closed (registry `status`).
  .filter(isSwitchable)
  .map((version) => version.id);
// Palette "Rohbau" (theme 1), the site's colours since the takeover (2026-12-21).
const INK = 'rgb(10, 10, 10)';

aesthetikTest.describe('2208: the sign under the loaf', () => {
  for (const version of builtVersions) {
    aesthetikTest(
      `2208${version}: name and ingredients of BR-01, marked as a draft`,
      async ({ page }) => {
        // The words of the sign are the recipe's own: its name and the first flour variant.
        await page.goto(RECIPE);
        const title = (await page.locator('h1').innerText()).trim().toLowerCase();

        await page.goto(HOME);
        await expect(page.locator('.ae-loaf-sign')).toBeHidden();
        const loafBefore = await page.locator('.home-intro__loaf-art').boundingBox();
        const measureBefore = await page.locator('.home-intro [data-dimension-label]').innerText();

        await page.goto(`${HOME}?stil=2208${version}`);
        const sign = page.locator(version === 'a' ? '.ae-loaf-sign__line' : '.ae-loaf-sign__plate');
        await expect(sign).toBeVisible();
        await expect(
          page.locator(version === 'a' ? '.ae-loaf-sign__plate' : '.ae-loaf-sign__line'),
        ).toBeHidden();
        // The "entwurf" mark is stamped 0.2s after it comes into view (2311b, the
        // site); at 800px high the sign stands just below the fold.
        await sign.locator('.draft-tag').scrollIntoViewIfNeeded();
        await expect(sign.locator('.draft-tag')).toBeVisible();
        const text = (await sign.innerText()).toLowerCase();
        expect(text).toContain(title);
        for (const word of ['wasser', 'starter', 'salz']) expect(text).toContain(word);
        expect(text).toContain('entwurf');
        // No year on the sign.
        expect(text).not.toMatch(/\b(19|20)\d{2}\b/);
        await expect(sign).toHaveCSS('color', INK);
        if (version === 'b') {
          expect(text).toContain('br-01');
          expect(text).toContain(measureBefore.trim().toLowerCase());
          await expect(sign).toHaveCSS('border-top-width', '2px');
        }
        // Loaf and measure stay; the sign stands under the measure and above the next section.
        const loaf = await page.locator('.home-intro__loaf-art').boundingBox();
        expect(loaf!.width).toBe(loafBefore!.width);
        expect(loaf!.height).toBe(loafBefore!.height);
        const measure = await page.locator('.home-intro [data-dimension-label]').boundingBox();
        const box = await sign.boundingBox();
        expect(box!.y).toBeGreaterThanOrEqual(measure!.y + measure!.height - 1);
        const next = await page.locator('.home-intro + *').boundingBox();
        expect(box!.y + box!.height).toBeLessThanOrEqual(next!.y);
        const { violations } = await new AxeBuilder({ page })
          .include('.home-intro')
          .withTags(AA_TAGS)
          .analyze();
        expect(violations).toEqual([]);
      },
    );
  }
});
