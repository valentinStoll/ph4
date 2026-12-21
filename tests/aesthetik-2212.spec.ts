import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';

// Aesthetics round, proposal 2212 (docs/aesthetik/25-auswahl.md): the step
// number on the picture box and a hatch for cut cast iron. Runs against
// dist-aesthetik/.
const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
const STARTER = `${basePath()}starter/`;
const builtVersions = (STYLES_A.find((proposal) => proposal.number === 2212)?.versions ?? [])
  .filter((version) => version.built)
  .map((version) => version.id);
const INK = 'rgb(17, 17, 17)';

/** The shown boxes: step number, the field drawn on them, the counter; and the fills of cut parts. */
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
      boxes: shown.map((box) => {
        const field = getComputedStyle(box, '::before');
        return {
          step: box.dataset.step,
          field: field.content,
          fieldGround: field.backgroundColor,
          counter: box.querySelector('[data-carousel-position]')?.textContent?.trim(),
        };
      }),
      pot: fillsOf(':is(.step-graphic-05, .step-graphic-06) .drawing__section'),
      bowl: fillsOf('.step-graphic-01 .drawing__section'),
      patterns: document.querySelectorAll('#ae-drawing-hatch-150').length,
    };
  });
}

aesthetikTest.describe('2212: marks on the work-step drawings', () => {
  for (const version of builtVersions) {
    aesthetikTest(`2212${version}: every box carries the number of its step`, async ({ page }) => {
      await page.goto(RECIPE);
      const before = await boxes(page);
      expect(before.boxes.length).toBeGreaterThan(0);
      expect(before.boxes.every((box) => box.field === 'none')).toBe(true);
      expect(before.pot.length).toBeGreaterThan(0);
      expect(before.pot.every((part) => part.fill === INK)).toBe(true);

      await page.goto(`${RECIPE}?stil=2212${version}`);
      const after = await boxes(page);
      for (const box of after.boxes) {
        expect(box.step).toMatch(/^\d{3}$/);
        expect(box.field).toBe(`"${box.step}"`);
        expect(box.fieldGround).toBe(INK);
      }
      // The counter under the box stays.
      expect(after.boxes.map((box) => box.counter)).toEqual(before.boxes.map((box) => box.counter));
      // The bowl is no cast iron: it stays as it is.
      expect(after.bowl).toEqual(before.bowl);
      expect(after.patterns).toBe(1);
      if (version === 'a') expect(after.pot).toEqual(before.pot);
      if (version === 'b') {
        for (const part of after.pot) {
          expect(part.fill).toContain('ae-drawing-hatch-150');
          expect(part.stroke).toBe(INK);
          expect(part.strokeWidth).toBe('2px');
        }
      }

      // A series outside a work plan has no step number.
      await page.goto(`${STARTER}?stil=2212${version}`);
      const starter = await boxes(page);
      expect(starter.boxes.length).toBeGreaterThan(0);
      expect(starter.boxes.every((box) => box.field === 'none')).toBe(true);
    });
  }
});
