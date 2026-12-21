import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';
import { isSwitchable } from '../src/aesthetik/types';

// Aesthetics round, proposal 2212 (docs/aesthetik/25-auswahl.md): the step
// number on the picture box and a hatch for cut cast iron. Runs against
// dist-aesthetik/. Version a (the number) is the site since the takeover
// (2026-12-21, StepCarousel.astro); b adds only the hatch now.
const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
const builtVersions = (STYLES_A.find((proposal) => proposal.number === 2212)?.versions ?? [])
  .filter(isSwitchable)
  .map((version) => version.id);

/** The shown boxes: step number and its field; and the fills of cut parts. */
function boxes(page: import('@playwright/test').Page) {
  return page.evaluate(() => {
    const shown = [...document.querySelectorAll<HTMLElement>('[data-step-carousel]')].filter(
      (box) => box.getClientRects().length > 0,
    );
    const fillsOf = (selector: string) =>
      [...document.querySelectorAll(selector)].map((part) => {
        const style = getComputedStyle(part);
        return { fill: style.fill, stroke: style.stroke, strokeWidth: style.strokeWidth };
      });
    return {
      boxes: shown.map((box) => ({
        step: box.dataset.step,
        numbers: box.querySelectorAll('.step-carousel__number').length,
        extraField: getComputedStyle(box, '::before').content,
      })),
      pot: fillsOf(':is(.step-graphic-05, .step-graphic-06) .drawing__section'),
      bowl: fillsOf('.step-graphic-01 .drawing__section'),
      patterns: document.querySelectorAll('#ae-drawing-hatch-150').length,
    };
  });
}

aesthetikTest.describe('2212: marks on the work-step drawings', () => {
  for (const version of builtVersions) {
    aesthetikTest(`2212${version}: cut cast iron is hatched, one step number`, async ({ page }) => {
      await page.goto(RECIPE);
      const before = await boxes(page);
      const ink = await page.evaluate(() => {
        const probe = document.createElement('span');
        probe.style.color = 'var(--ink)';
        document.body.append(probe);
        const colour = getComputedStyle(probe).color;
        probe.remove();
        return colour;
      });
      expect(before.boxes.length).toBeGreaterThan(0);
      expect(before.pot.length).toBeGreaterThan(0);

      await page.goto(`${RECIPE}?stil=2212${version}`);
      const after = await boxes(page);
      // The number of the site stays the only one: no second field from the variant.
      for (const box of after.boxes) {
        expect(box.numbers).toBe(1);
        expect(box.extraField).toBe('none');
      }
      // The bowl is no cast iron: it stays as it is.
      expect(after.bowl).toEqual(before.bowl);
      expect(after.patterns).toBe(1);
      for (const part of after.pot) {
        expect(part.fill).toContain('ae-drawing-hatch-150');
        expect(part.stroke).toBe(ink);
        expect(part.strokeWidth).toBe('2px');
      }
    });
  }
});
