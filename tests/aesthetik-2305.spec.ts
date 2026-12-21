import AxeBuilder from '@axe-core/playwright';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';

// Aesthetics round, proposal 2305 (docs/aesthetik/25-auswahl.md): how the loaf
// of the home page moves. Runs against dist-aesthetik/.
const HOME = basePath();
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const isBuilt = (number: number, id: string) =>
  Boolean(
    STYLES_A.find((proposal) => proposal.number === number)?.versions.find(
      (version) => version.id === id,
    )?.built,
  );
const ORIGINAL = '.home-intro__loaf-art > .oven-spring-loaf';

/** Name, duration in ms and animated properties of every animation on the elements. */
const animationsOf = (selector: string) =>
  [...document.querySelectorAll(selector)].flatMap((element) =>
    element.getAnimations().map((animation) => {
      const effect = animation.effect as KeyframeEffect;
      const properties = new Set<string>();
      for (const keyframe of effect.getKeyframes()) {
        for (const key of Object.keys(keyframe)) {
          if (!['offset', 'easing', 'composite', 'computedOffset'].includes(key)) {
            properties.add(key);
          }
        }
      }
      return {
        name: (animation as CSSAnimation).animationName,
        duration: effect.getTiming().duration,
        properties: [...properties].sort(),
      };
    }),
  );

aesthetikTest.describe('2305: the loaf moves', () => {
  aesthetikTest(
    'without the switch the loaf keeps its loop of today',
    async ({ page }, testInfo) => {
      await page.goto(HOME);
      const animations = await page.evaluate(
        (selector) =>
          [...document.querySelectorAll(selector)].flatMap((element) =>
            element.getAnimations().map((animation) => (animation as CSSAnimation).animationName),
          ),
        ORIGINAL,
      );
      expect(animations).toEqual(testInfo.project.name.endsWith('-reduced') ? [] : ['oven-spring']);
    },
  );

  aesthetikTest(
    '2305a: today’s loaf rises, holds and jumps back, no opacity moves',
    async ({ page }, testInfo) => {
      aesthetikTest.skip(!isBuilt(2305, 'a'), '2305a is not built');
      await page.goto(`${HOME}?stil=2305a`);
      await expect(page.locator('html')).toHaveAttribute('data-stil-2305', 'a');
      const animations = await page.evaluate(animationsOf, ORIGINAL);
      if (testInfo.project.name.endsWith('-reduced')) {
        // The final image: the last frame, as today.
        expect(animations).toEqual([]);
        expect(
          await page.locator(ORIGINAL).evaluate((element) => {
            const style = getComputedStyle(element);
            return [style.backgroundPositionY, style.opacity];
          }),
        ).toEqual(['100%', '1']);
      } else {
        expect(animations).toEqual([
          {
            name: 'ae-oven-spring-hold',
            duration: 11200,
            properties: ['backgroundPositionX', 'backgroundPositionY'],
          },
        ]);
        await expect(page.locator(ORIGINAL)).toHaveCSS('opacity', '1');
      }
      await expect(page.locator('.ae-loaf')).toBeHidden();
      const { violations } = await new AxeBuilder({ page })
        .include('.home-intro')
        .withTags(AA_TAGS)
        .analyze();
      expect(violations).toEqual([]);
    },
  );
});
