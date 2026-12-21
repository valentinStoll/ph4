import AxeBuilder from '@axe-core/playwright';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';

// Aesthetics round, proposal 2203 (docs/aesthetik/25-auswahl.md): the starter
// jar. Runs against dist-aesthetik/ and covers every built version.
const HOME = basePath();
const STARTER = `${HOME}starter/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const builtVersions = (STYLES_A.find((proposal) => proposal.number === 2203)?.versions ?? [])
  .filter((version) => version.built)
  .map((version) => version.id);
const STYLE_OF_VERSION: Record<string, string> = { a: 'frame', b: 'four', c: 'line' };
const LABEL = 'ASCII-Glas mit Starter, der aufgeht und wieder fällt.';

aesthetikTest.describe('2203: the starter jar', () => {
  aesthetikTest(
    'without the switch the existing jar stands and the variant is off',
    async ({ page }) => {
      await page.goto(STARTER);
      await expect(page.locator('.ae-jar')).toBeHidden();
      await expect(page.locator('.starter-jar__art')).toBeVisible();
      await expect(page.getByRole('img', { name: LABEL })).toHaveCount(1);
    },
  );

  for (const version of builtVersions) {
    for (const [name, path] of [
      ['home', HOME],
      ['starter page', STARTER],
    ]) {
      aesthetikTest(
        `2203${version} on the ${name}: one jar, its characters, the scale`,
        async ({ page }, testInfo) => {
          await page.goto(`${path}?stil=2203${version}`);
          await page.evaluate(() => document.fonts.ready);
          const jar = page.locator('.ae-jar');
          await jar.scrollIntoViewIfNeeded();
          await expect(jar).toBeVisible();
          // The existing jar gives way; exactly one jar carries the text alternative.
          await expect(page.locator('.starter-jar__art')).toBeHidden();
          await expect(page.getByRole('img', { name: LABEL })).toHaveCount(1);
          const art = jar.locator(`[data-ae-jar-art="${STYLE_OF_VERSION[version]}"]`);
          await expect(art).toBeVisible();
          await expect(jar.locator('[data-ae-jar-art]:visible')).toHaveCount(1);
          // Line and characters share one grid: the art is as wide as its columns.
          const fit = await jar.evaluate((element) => {
            const grid = element.querySelector<HTMLElement>('.ae-jar__grid')!;
            const figure = element.closest('figure')!;
            return grid.getBoundingClientRect().right <= figure.getBoundingClientRect().right + 1;
          });
          expect(fit).toBe(true);
          const text = (await art.textContent()) ?? '';
          const inside = text
            .split('\n')
            .map((line) => line.slice(2, 37))
            .join('')
            .replace(/[\s|=+-]/g, '');
          if (version === 'a') {
            expect(text).toContain('+=');
            expect(inside).toMatch(/^[%#&@8Bo°~]+$/);
          } else {
            // Only the four characters with a meaning.
            expect(inside).toMatch(/^[:oO~]+$/);
            await expect(jar.locator('.ae-jar__legend')).toBeVisible();
            await expect(jar.locator('.ae-jar__legend .draft-tag')).toHaveText('entwurf');
          }
          await expect(jar.locator('.ae-jar__mark--start')).toHaveText('start');
          await expect(jar.locator('.ae-jar__mark--double')).toHaveText('×2');
          if (version === 'c') {
            await expect(jar.locator('.ae-jar__glass')).toHaveCSS('border-bottom-width', '2px');
            await expect(jar.locator('.ae-jar__tick--double')).toHaveCSS(
              'border-top-color',
              'rgb(26, 53, 196)',
            );
            // The stage stands as a word at the glass, taken from the list beside it.
            const plate = (await jar.locator('.ae-jar__plate').innerText()).trim().toLowerCase();
            const stages = (await page.locator('.starter-jar__label').allInnerTexts()).map(
              (label) => label.trim().toLowerCase(),
            );
            expect(stages).toContain(plate);
          }
          if (testInfo.project.name.endsWith('-reduced')) {
            // The final image: the still frame, nothing moves.
            await page.waitForTimeout(400);
            expect(await art.textContent()).toBe(text);
            await expect(jar).toHaveAttribute('data-ae-stage', '1');
          } else {
            // It moves in today's rhythm: the picture changes.
            await expect
              .poll(async () => await art.textContent(), { timeout: 8000 })
              .not.toBe(text);
          }
          const { violations } = await new AxeBuilder({ page })
            .include('.starter-jar')
            .withTags(AA_TAGS)
            .analyze();
          expect(violations).toEqual([]);
        },
      );
    }
  }
});
