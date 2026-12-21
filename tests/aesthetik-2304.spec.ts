import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { RECIPE, builtVersions, expectAxeClean } from './aesthetik-b-helpers';

// Aesthetics round, builder 27: proposal 23-4, the counter snaps
// (`?stil=2304a|b`, src/aesthetik/2304-counter/).
const isPhone = (name: string) => name.startsWith('mobile');
const isReduced = (name: string) => name.endsWith('-reduced');

/** Switches to the second flour and reads the roll of the amounts in the frame after. */
const rollAfterFlourChange = (page: Page) =>
  page.evaluate(async () => {
    const list = [...document.querySelectorAll<HTMLElement>('.parts-list')].find(
      (entry) => entry.getClientRects().length > 0,
    )!;
    const amounts = () =>
      [...list.querySelectorAll('.parts-list__table:not([hidden]) .parts-list__amount')].map(
        (cell) => cell.querySelector('.counter__value')?.textContent ?? cell.textContent,
      );
    const before = amounts();
    document.querySelectorAll<HTMLElement>('.recipe-toggles__button')[1].click();
    await new Promise((resolve) => requestAnimationFrame(() => resolve(null)));
    const pairs = [...list.querySelectorAll<HTMLElement>('.counter__pair')];
    const styles = pairs.map((pair) => getComputedStyle(pair));
    return {
      pairs: pairs.length,
      durations: [...new Set(styles.map((style) => style.animationDuration))],
      curves: [...new Set(styles.map((style) => style.animationTimingFunction))],
      // Delay of the first rolling place of each row, top to bottom, in ms.
      rowDelays: [...list.querySelectorAll('.parts-list__table:not([hidden]) tr')]
        .map((row) => [...row.querySelectorAll<HTMLElement>('.counter__pair')])
        .filter((rowPairs) => rowPairs.length > 0)
        .map((rowPairs) =>
          Math.min(
            ...rowPairs.map((pair) =>
              Math.round(parseFloat(getComputedStyle(pair).animationDelay) * 1000),
            ),
          ),
        ),
      changed: amounts().join('|') !== before.join('|'),
      // What a screen reader gets right now: the new value, not the reel.
      spoken: [...list.querySelectorAll('.counter')].every(
        (counter) =>
          counter.querySelector('.counter__reel')?.getAttribute('aria-hidden') === 'true' &&
          (counter.querySelector('.counter__value')?.textContent ?? '').trim() !== '',
      ),
    };
  });

// Since the takeover (2026-12-21) the site's beat is 2312b: the half beat is
// 0.2s, --ease is linear, colours switch in one step (2309b).
aesthetikTest('without ?stil= the amounts roll in 0.2s, linear', async ({ page }, testInfo) => {
  aesthetikTest.skip(isPhone(testInfo.project.name) || isReduced(testInfo.project.name));
  await page.goto(RECIPE);
  const roll = await rollAfterFlourChange(page);
  expect(roll.pairs).toBeGreaterThan(0);
  expect(roll.durations).toEqual(['0.2s']);
  expect(roll.curves).toEqual(['linear']);
});

for (const version of builtVersions(2304)) {
  aesthetikTest.describe(`?stil=2304${version}`, () => {
    aesthetikTest('the amounts roll in three hard steps', async ({ page }, testInfo) => {
      aesthetikTest.skip(isPhone(testInfo.project.name), 'the list is in the sheet on the phone');
      await page.goto(`${RECIPE}?stil=2304${version}&aesthetik-panel=aus`);
      const roll = await rollAfterFlourChange(page);
      expect(roll.changed).toBe(true);
      if (isReduced(testInfo.project.name)) {
        // The values change at once, as today.
        expect(roll.pairs).toBe(0);
        return;
      }
      expect(roll.pairs).toBeGreaterThan(0);
      expect(roll.durations).toEqual(['0.2s']);
      expect(roll.curves).toEqual(['steps(3)']);
      expect(roll.spoken).toBe(true);
      if (version === 'b') {
        // Row by row from top to bottom, 40ms apart.
        expect(roll.rowDelays.length).toBeGreaterThan(1);
        for (let index = 1; index < roll.rowDelays.length; index += 1) {
          expect(roll.rowDelays[index]).toBeGreaterThan(roll.rowDelays[index - 1]);
        }
      } else {
        expect(new Set(roll.rowDelays).size).toBe(1);
      }
      // The reel goes away and the plain amount stands.
      await expect(page.locator('.counter')).toHaveCount(0, { timeout: 2000 });
    });

    aesthetikTest(
      'the line in the black bar changes with the same steps',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(!isPhone(testInfo.project.name), 'the bar is the phone');
        await page.goto(`${RECIPE}?stil=2304${version}`);
        const curve = await page.evaluate(() =>
          getComputedStyle(document.querySelector('[data-parts-follow-line]')!)
            .getPropertyValue('--ease')
            .trim(),
        );
        if (isReduced(testInfo.project.name)) expect(curve).toBe('linear');
        else expect(curve).toBe('steps(3, end)');
      },
    );

    aesthetikTest('the toggles switch as today (a) or jump (b)', async ({ page }, testInfo) => {
      aesthetikTest.skip(isReduced(testInfo.project.name), 'no fade with reduced motion');
      await page.goto(`${RECIPE}?stil=2304${version}`);
      const durations = await page.evaluate(() =>
        ['.recipe-toggles__button', '.plan-toggle__button'].map(
          (selector) => getComputedStyle(document.querySelector(selector)!).transitionDuration,
        ),
      );
      if (version === 'b') expect(durations).toEqual(['0s', '0s']);
      else expect(durations).toEqual(['0s, 0s', '0s, 0s']);
    });

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2304${version}&aesthetik-panel=aus`);
      await expectAxeClean(page);
    });
  });
}
