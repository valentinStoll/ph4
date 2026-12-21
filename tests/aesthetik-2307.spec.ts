import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';

// Aesthetics round, proposal 2307 (docs/aesthetik/25-auswahl.md): the hang
// tag swings out once and then rests at 3°. Runs against dist-aesthetik/.
const PAGES = ['rezepte/br-01-weizenbrot/', 'rezepte/br-02-vollkornbrot/', 'starter/'].map(
  (path) => `${basePath()}${path}`,
);
const builtOf = (number: number) =>
  (STYLES_A.find((proposal) => proposal.number === number)?.versions ?? [])
    .filter((version) => version.built)
    .map((version) => version.id);
const builtVersions = builtOf(2307);
const tagVersions = builtOf(2206);
const MOTION = {
  a: { card: 'ae-tag-settle-card', string: 'ae-tag-settle-string', duration: 7800 },
  b: { card: 'ae-tag-release-card', string: 'ae-tag-release-string', duration: 5250 },
} as const;
const HALF_SWING = { a: 2600, b: 1050 } as const;

/** The tag that shows at this viewport: its animations and, at given times, its box against the heading's lines. */
function tagMotion(page: import('@playwright/test').Page, times: number[]) {
  return page.evaluate(async (moments) => {
    const tag = [...document.querySelectorAll<HTMLElement>('.object-tag')].find(
      (candidate) => candidate.getClientRects().length > 0,
    )!;
    const card = tag.querySelector<HTMLElement>('.object-tag__card')!;
    const pendulum = tag.querySelector<HTMLElement>('.object-tag__pendulum')!;
    const animations = [...card.getAnimations(), ...pendulum.getAnimations()] as CSSAnimation[];
    // The lines of the heading, each cut to its line height.
    const heading = document.querySelector('h1')!;
    const lineHeight = parseFloat(getComputedStyle(heading).lineHeight);
    const lines: DOMRect[] = [];
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      lines.push(...range.getClientRects());
    }
    const covered = () => {
      const box = card.getBoundingClientRect();
      return lines.some((line) => {
        const inset = Math.max(0, (line.height - lineHeight) / 2);
        return (
          box.left < line.right &&
          box.right > line.left &&
          box.top < line.bottom - inset &&
          box.bottom > line.top + inset
        );
      });
    };
    const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
    const facts = {
      names: animations.map((animation) => animation.animationName),
      durations: animations.map((animation) => animation.effect?.getComputedTiming().endTime),
      iterations: animations.map((animation) => animation.effect?.getComputedTiming().iterations),
      coveredAt: [] as boolean[],
      coveredAtRest: false,
      restRotate: '',
      restString: '',
    };
    for (const moment of moments) {
      animations.forEach((animation) => {
        animation.pause();
        animation.currentTime = moment;
      });
      await frame();
      facts.coveredAt.push(covered());
    }
    animations.forEach((animation) => animation.finish());
    await frame();
    facts.coveredAtRest = covered();
    facts.restRotate = getComputedStyle(card).rotate;
    facts.restString = getComputedStyle(pendulum).rotate;
    return facts;
  }, times);
}

aesthetikTest.describe('2307: the hang tag swings out once', () => {
  for (const version of builtVersions) {
    // Alone and together with both versions of 2206.
    for (const tagVersion of ['', ...tagVersions]) {
      const stil = [`2307${version}`, ...(tagVersion ? [`2206${tagVersion}`] : [])].join(',');
      aesthetikTest(
        `${stil}: once, then rest at 3°, no heading text covered`,
        async ({ page }, testInfo) => {
          const reduced = testInfo.project.name.endsWith('-reduced');
          const half = HALF_SWING[version as 'a' | 'b'];
          for (const path of PAGES) {
            await page.goto(`${path}?stil=${stil}`);
            const motion = await tagMotion(page, [0, half, 2 * half]);
            expect(motion.restRotate).toBe('3deg');
            expect(['none', '0deg']).toContain(motion.restString);
            if (reduced) {
              expect(motion.names).toEqual([]);
              continue;
            }
            const expected = MOTION[version as 'a' | 'b'];
            expect(motion.names).toEqual([expected.card, expected.string]);
            expect(motion.iterations).toEqual([1, 1]);
            expect(motion.durations?.[0]).toBe(expected.duration);
            // The whole swing ends with the card: the string is not later.
            expect(motion.durations?.[1]).toBeLessThanOrEqual(expected.duration);
            if (!motion.coveredAtRest) expect(motion.coveredAt).toEqual([false, false, false]);
          }
        },
      );
    }
  }

  if (builtVersions.includes('b')) {
    aesthetikTest(
      '2307b: pointing at the resting tag pushes it once more',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(
          testInfo.project.name.startsWith('mobile'),
          'hover needs a fine pointer',
        );
        const reduced = testInfo.project.name.endsWith('-reduced');
        await page.goto(`${PAGES[0]}?stil=2307b`);
        const tag = page.locator('.object-tag--hanging:visible').first();
        const card = tag.locator('.object-tag__card');
        const cardAnimation = () =>
          card.evaluate((element) =>
            (element.getAnimations() as CSSAnimation[])
              .filter((animation) => animation.playState === 'running')
              .map((animation) => animation.animationName),
          );
        const finish = () =>
          tag.evaluate((element) =>
            element
              .querySelectorAll('.object-tag__card, .object-tag__pendulum')
              .forEach((part) => part.getAnimations().forEach((animation) => animation.finish())),
          );
        await page.mouse.move(2, 2);
        if (!reduced) {
          // While the release runs no push acts.
          expect(await cardAnimation()).toEqual(['ae-tag-release-card']);
          await card.hover({ force: true });
          await expect(tag).not.toHaveClass(/ae-tag-pushed/);
          await page.mouse.move(2, 2);
        }
        await finish();
        await card.hover({ force: true });
        if (reduced) {
          await expect(tag).not.toHaveClass(/ae-tag-pushed/);
          return;
        }
        await expect(tag).toHaveClass(/ae-tag-pushed/);
        expect(await cardAnimation()).toEqual(['ae-tag-push-card']);
        await finish();
        await expect(tag).not.toHaveClass(/ae-tag-pushed/);
        await expect(card).toHaveCSS('rotate', '3deg');
      },
    );
  }
});
