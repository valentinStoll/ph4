import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Valentin, 2026-12-23: "Zeitplan: Die Plaketten auf dem Balken sehen noch off
// aus. Dem Stil anpassen." The labels of the schedule are lettering in the
// drawing now, no plaques: on the lying bar a recess in the fill (the ground
// of their own segment, no frame), beside the standing bar words behind a
// thin rule. Checked for every plan of every recipe.
const RECIPES = [
  'br-01-weizenbrot',
  'br-02-halbvollkornbrot',
  'br-03-weizenroggenbrot',
  'br-04-saatenbrot',
  'br-05-sauerteig-toast',
  'br-06-focaccia',
  'br-07-ciabatta',
];
const TRANSPARENT = 'rgba(0, 0, 0, 0)';
/** The ground under hatch, dots and cooling (SPEC §6: white, no token). */
const WHITE = 'rgb(255, 255, 255)';

for (const recipe of RECIPES) {
  for (const plan of ['tag', 'nacht']) {
    test(`${recipe} ${plan}: the schedule labels are lettering, not plaques`, async ({ page }) => {
      await page.goto(`${basePath()}rezepte/${recipe}/?plan=${plan}`);
      await page.evaluate(() => document.fonts.ready);
      const figure = page.locator(`figure[data-schedule][data-plan="${plan}"]`);
      await figure.scrollIntoViewIfNeeded();
      const labels = await figure.evaluate((root) =>
        [...root.querySelectorAll<HTMLElement>('.schedule__chip')]
          .filter((chip) => chip.getClientRects().length > 0)
          .map((chip) => {
            const style = getComputedStyle(chip);
            const segment = chip.closest<HTMLElement>('.sh__segment');
            const box = chip.getBoundingClientRect();
            const segmentBox = segment?.getBoundingClientRect();
            return {
              lying: !!segment,
              kind: segment?.dataset.kind,
              ground: style.backgroundColor,
              segmentGround: segment && getComputedStyle(segment).backgroundColor,
              colour: style.color,
              frames: [
                style.borderTopWidth,
                style.borderRightWidth,
                style.borderBottomWidth,
                style.borderLeftWidth,
              ],
              inside:
                !segmentBox ||
                (box.left >= segmentBox.left &&
                  box.right <= segmentBox.right &&
                  box.top >= segmentBox.top &&
                  box.bottom <= segmentBox.bottom),
            };
          }),
      );
      expect(labels.length).toBeGreaterThan(0);
      for (const label of labels) {
        if (label.lying) {
          expect(label.frames).toEqual(['0px', '0px', '0px', '0px']);
          // The recess is the ground of the fill, which is left out: nothing is laid on.
          if (label.kind === 'fridge') expect(label.ground).toBe(label.segmentGround);
          else expect(label.ground).toBe(WHITE);
          expect(label.colour).not.toBe(label.ground);
          expect(label.inside).toBe(true);
        } else {
          expect(label.frames).toEqual(['0px', '0px', '0px', '1px']);
          expect(label.ground).toBe(TRANSPARENT);
        }
      }
    });
  }
}
