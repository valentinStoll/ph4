import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { HOME, RECIPE, builtVersions, expectAxeClean } from './aesthetik-b-helpers';

// Aesthetics round, builder 27: proposal 22-9, one edge rule
// (`?stil=2209a`, src/aesthetik/2209-edge-rule/).

/** Opens every fold of the page and lists what still has a rounded corner (HTML boxes only). */
const roundedBoxes = (page: Page) =>
  page.evaluate(() => {
    for (const fold of document.querySelectorAll('main details')) fold.setAttribute('open', '');
    const found = new Set<string>();
    for (const element of document.querySelectorAll<HTMLElement>('body *')) {
      if (element instanceof SVGElement || element.closest('.aesthetik-panel')) continue;
      // An input hidden for the eye (the tool wall's radios, N8-01b) shows no corner.
      if (element.classList.contains('visually-hidden')) continue;
      const style = getComputedStyle(element);
      const radii = [
        style.borderTopLeftRadius,
        style.borderTopRightRadius,
        style.borderBottomLeftRadius,
        style.borderBottomRightRadius,
      ];
      if (radii.every((radius) => parseFloat(radius) === 0)) continue;
      found.add(String(element.className).split(' ')[0] || element.tagName);
    }
    return [...found].sort();
  });

aesthetikTest(
  'without ?stil= the cards of the flour sheet are square (Z-04b)',
  async ({ page }) => {
    // The flour sheet is the flour page since 2026-12-21. Z-04b (Valentin,
    // 2026-12-22: "Übernehmen: … Z-04b"): the cards are square on every page.
    await page.goto(`${HOME}mehl/`);
    const rounded = await roundedBoxes(page);
    expect(rounded).not.toContain('menu-card');
  },
);

for (const version of builtVersions(2209)) {
  aesthetikTest.describe(`?stil=2209${version}`, () => {
    for (const [name, path] of [
      ['home', HOME],
      ['recipe', RECIPE],
    ]) {
      aesthetikTest(`only the hole of the object tag is round, ${name}`, async ({ page }) => {
        await page.goto(`${path}?stil=2209${version}`);
        const rounded = await roundedBoxes(page);
        // Round in the thing itself: the hole and the eyelet of the tag, the
        // bottom of the drawn starter glass (2203c, the site since 2026-12-21)
        // and the punched holes of the FAQ note sheet (Valentin, 2026-12-23:
        // "Bau Zettel 3 (Laborbuch) mit Entwurf C ein.").
        const ROUND_THINGS = ['starter-jar__glass', 'lessons-note__hole', 'lessons-sheet__hole'];
        expect(
          rounded.filter(
            (entry) => !entry.startsWith('object-tag') && !ROUND_THINGS.includes(entry),
          ),
        ).toEqual([]);
      });
    }

    aesthetikTest('the object tag keeps its cut corner', async ({ page }) => {
      await page.goto(RECIPE);
      const tag = () =>
        page.evaluate(() => {
          const element = document.querySelector('.object-tag, .title-block');
          return element ? getComputedStyle(element).clipPath : null;
        });
      const before = await tag();
      await page.goto(`${RECIPE}?stil=2209${version}`);
      expect(await tag()).toBe(before);
    });

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${HOME}?stil=2209${version}&aesthetik-panel=aus`);
      await expectAxeClean(page);
    });
  });
}
