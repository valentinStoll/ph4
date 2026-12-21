import AxeBuilder from '@axe-core/playwright';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';

// Aesthetics round, proposal 2207 (docs/aesthetik/25-auswahl.md): "foto
// folgt" as a line instead of a light area. Runs against dist-aesthetik/.
const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const builtVersions = (STYLES_A.find((proposal) => proposal.number === 2207)?.versions ?? [])
  .filter((version) => version.built)
  .map((version) => version.id);
const CLEAR = 'rgba(0, 0, 0, 0)';
const PLACE = '.recipe-hero__photo .photo-placeholder';

/** Box facts of the photo place in the recipe head. */
function photoPlace(page: import('@playwright/test').Page) {
  return page.evaluate((selector) => {
    const place = document.querySelector<HTMLElement>(selector)!;
    const style = getComputedStyle(place);
    const box = place.getBoundingClientRect();
    const label = place.querySelector<HTMLElement>('.photo-placeholder__label')!;
    const mark = place.querySelector<HTMLElement>('.ae-photo-pending__mark');
    return {
      background: style.backgroundColor,
      borderStyle: style.borderTopStyle,
      borderWidth: style.borderTopWidth,
      width: Math.round(box.width),
      height: Math.round(box.height),
      labelShown: getComputedStyle(label).display !== 'none',
      labelText: label.textContent?.trim(),
      markShown: mark ? mark.getClientRects().length > 0 : false,
      markText: mark?.textContent?.trim(),
      markClass: mark?.classList.contains('ae-mark') ?? false,
    };
  }, PLACE);
}

aesthetikTest.describe('2207: "foto folgt" as a line', () => {
  for (const version of builtVersions) {
    aesthetikTest(
      `2207${version}: a dashed frame in the photo's format, no light area`,
      async ({ page }) => {
        await page.goto(RECIPE);
        const before = await photoPlace(page);
        expect(before.background).not.toBe(CLEAR);
        expect(before.markShown).toBe(false);
        await page.goto(`${RECIPE}?stil=2207${version}`);
        const place = await photoPlace(page);
        // Same place, same format: nothing below moves.
        expect(place.width).toBe(before.width);
        expect(place.height).toBe(before.height);
        expect(place.background).toBe(CLEAR);
        expect(place.borderStyle).toBe('dashed');
        expect(place.labelText).toBe(before.labelText);
        if (version === 'a') {
          expect(place.borderWidth).toBe('2px');
          expect(place.labelShown).toBe(true);
          expect(place.markShown).toBe(false);
        }
        if (version === 'b') {
          expect(place.borderWidth).toBe('1px');
          expect(place.labelShown).toBe(false);
          expect(place.markShown).toBe(true);
          expect(place.markClass).toBe(true);
          expect(place.markText).toBe('foto folgt');
        }
        const { violations } = await new AxeBuilder({ page })
          .include('.recipe-hero__photo')
          .withTags(AA_TAGS)
          .analyze();
        expect(violations).toEqual([]);
      },
    );
  }
});
