import AxeBuilder from '@axe-core/playwright';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath, discoverRoutes } from '../scripts/serve-dist.mjs';
import { AESTHETIK_DIST } from '../scripts/aesthetik-integration.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';

// Aesthetics round, proposal 2204 (docs/aesthetik/25-auswahl.md): the bake
// step as the one black field of the work plan. Runs against dist-aesthetik/.
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const RECIPES: string[] = discoverRoutes({ distDir: AESTHETIK_DIST }).filter((route: string) =>
  /\/rezepte\/[^/]+\/$/.test(route),
);
const WEIZENBROT = `${basePath()}rezepte/br-01-weizenbrot/`;
const builtVersions = (STYLES_A.find((proposal) => proposal.number === 2204)?.versions ?? [])
  .filter((version) => version.built)
  .map((version) => version.id);
// Palette "Rohbau" (theme 1), the site's colours since the takeover (2026-12-21).
const BLACK = 'rgb(10, 10, 10)';
const PAPER = 'rgb(240, 238, 233)';

aesthetikTest.describe('2204: the bake step as iron', () => {
  aesthetikTest(
    'without the switch the bake step looks like every other step',
    async ({ page }) => {
      await page.goto(WEIZENBROT);
      await expect(page.locator('.ae-bake-head, .ae-bake-step').first()).toBeHidden();
      const row = page.locator('.work-plan__table:not([hidden]) .work-plan__row', {
        has: page.locator('.ae-bake-step'),
      });
      await expect(row).toHaveCount(1);
      await expect(row.locator('.work-plan__text')).toHaveCSS(
        'background-color',
        'rgba(0, 0, 0, 0)',
      );
    },
  );

  for (const version of builtVersions) {
    aesthetikTest(
      `2204${version}: one black field per work plan, on every recipe`,
      async ({ page }) => {
        aesthetikTest.slow();
        expect(RECIPES.length).toBeGreaterThanOrEqual(7);
        for (const recipe of RECIPES) {
          await page.goto(`${recipe}?stil=2204${version}`);
          const facts = await page.evaluate((isHead) => {
            const table = document.querySelector('.work-plan__table:not([hidden])')!;
            const field = isHead ? '.ae-bake-head' : '.ae-bake-step';
            const fields = [...table.querySelectorAll<HTMLElement>(field)];
            const row = table.querySelector('.work-plan__row:has(.ae-bake-step)')!;
            const text = row.querySelector('.work-plan__step-text')!.textContent ?? '';
            const inText = [...text.matchAll(/(\d{2,3})\s°C/g)].map((match) => match[1]);
            const shown = [
              ...table.querySelectorAll(
                isHead ? '.ae-bake-head__temperature' : '.ae-bake-step__temperature',
              ),
            ].map((element) => element.textContent);
            const black = isHead ? fields[0] : row.querySelector<HTMLElement>('.work-plan__text')!;
            return {
              count: fields.length,
              hidden: fields.every((element) => element.getAttribute('aria-hidden') === 'true'),
              visible: fields.every((element) => element.getClientRects().length > 0),
              distinct: [...new Set(inText)],
              shown,
              background: getComputedStyle(black).backgroundColor,
              colour: getComputedStyle(black).color,
              phase: row.closest('tbody')!.querySelector('.work-plan__phase')!.firstChild!
                .textContent,
            };
          }, version === 'a');
          expect(facts.count, recipe).toBe(1);
          expect(facts.hidden, recipe).toBe(true);
          expect(facts.background, recipe).toBe(BLACK);
          expect(facts.colour, recipe).toBe(PAPER);
          // The phase name stays in its cell for assistive tech.
          expect(facts.phase?.trim().length, recipe).toBeGreaterThan(0);
          // The numbers are the temperatures of the step text, in order; a: the first only.
          const expected = facts.distinct.length <= 2 ? facts.distinct : [];
          expect(facts.shown, recipe).toEqual(
            (version === 'a' ? expected.slice(0, 1) : expected).map((value) => `${value}°`),
          );
        }
      },
    );

    aesthetikTest(`2204${version}: the page passes axe and nothing overflows`, async ({ page }) => {
      await page.goto(`${WEIZENBROT}?stil=2204${version}`);
      await page.evaluate(() => document.fonts.ready);
      const row = page.locator('.work-plan__table:not([hidden]) .work-plan__row', {
        has: page.locator('.ae-bake-step'),
      });
      await row.scrollIntoViewIfNeeded();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
        ),
      ).toBe(true);
      const { violations } = await new AxeBuilder({ page })
        .include('.work-plan')
        .withTags(AA_TAGS)
        .analyze();
      expect(violations).toEqual([]);
    });
  }
});
