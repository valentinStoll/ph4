import AxeBuilder from '@axe-core/playwright';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';

// Aesthetics round, proposal 2202 (docs/aesthetik/25-auswahl.md): the loaf of
// the home page. Runs against dist-aesthetik/ and covers every built version.
const HOME = basePath();
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const builtVersions = (STYLES_A.find((proposal) => proposal.number === 2202)?.versions ?? [])
  .filter((version) => version.built)
  .map((version) => version.id);
/** Versions drawn as dots: body layer and score sprite. d is an inline SVG. */
const DOTTED = ['a', 'b', 'c'];

aesthetikTest.describe('2202: the loaf', () => {
  aesthetikTest(
    'without the switch the existing loaf is drawn and the variant is off',
    async ({ page }) => {
      await page.goto(HOME);
      await expect(page.locator('.ae-loaf')).toBeHidden();
      const loaf = page.locator('.home-intro__loaf-art > .oven-spring-loaf');
      await expect(loaf).toBeVisible();
      expect(await loaf.evaluate((element) => getComputedStyle(element).backgroundImage)).toContain(
        'stipple-sprite',
      );
    },
  );

  for (const version of builtVersions) {
    aesthetikTest(
      `2202${version} replaces the drawing and keeps place, size, measure and note`,
      async ({ page }) => {
        await page.goto(HOME);
        const art = page.locator('.home-intro__loaf-art');
        const before = await art.boundingBox();
        await page.goto(`${HOME}?stil=2202${version}`);
        await expect(page.locator('html')).toHaveAttribute('data-stil-2202', version);
        const variant = page.locator('.ae-loaf');
        await expect(variant).toBeVisible();
        expect(await art.boundingBox()).toEqual(before);
        expect(await variant.boundingBox()).toEqual(before);
        // The existing loaf keeps its text alternative but is not drawn and does not move.
        const original = page.locator('.home-intro__loaf-art > .oven-spring-loaf');
        await expect(original).toHaveAttribute('role', 'img');
        expect(
          await original.evaluate((element) => {
            const style = getComputedStyle(element);
            return [style.opacity, style.animationName];
          }),
        ).toEqual(['0', 'none']);
        if (DOTTED.includes(version)) {
          const layers = await page.evaluate(() =>
            ['.ae-loaf__body', '.ae-loaf__cut'].map((selector) => {
              const style = getComputedStyle(document.querySelector(selector)!);
              return {
                image: style.backgroundImage,
                position: style.backgroundPosition,
                inkImage: document.querySelector(selector)!.classList.contains('ae-ink-image'),
              };
            }),
          );
          expect(layers[0].image).toContain('loaf-');
          expect(layers[1].image).toContain('loaf-');
          // 2202 stands still on the open score, the last frame of the sprite.
          expect(layers[1].position).toBe('0px 100%');
          expect(layers.every((layer) => layer.inkImage)).toBe(true);
        } else {
          await expect(variant.locator('.ae-loaf__stack svg')).toBeVisible();
        }
        expect(
          await variant.evaluate((element) => element.getAnimations({ subtree: true }).length),
        ).toBe(0);
        await expect(page.locator('.home-intro__loaf [data-dimension-label]')).toHaveText(
          'ca. 25 × 20 cm',
        );
        await expect(page.locator('.home-intro__note')).toBeVisible();
        const { violations } = await new AxeBuilder({ page })
          .include('.home-intro')
          .withTags(AA_TAGS)
          .analyze();
        expect(violations).toEqual([]);
      },
    );
  }
});
