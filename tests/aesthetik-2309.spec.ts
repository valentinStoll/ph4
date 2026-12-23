import { aesthetikTest, expect } from './aesthetik-fixtures';
import { HOME, STARTER, builtVersions, colourOf, expectAxeClean } from './aesthetik-b-helpers';

// Aesthetics round, builder 27: proposal 23-9, hover and focus hard instead
// of soft (`?stil=2309c`, src/aesthetik/2309-hard-hover/). Version b is the
// site since the takeover (2026-12-21), so the shared checks of b and c run
// without a switch too.
// Lab notebook (Valentin 2026-12-23: "FAQ: Bau Zettel 3 (Laborbuch) mit Entwurf
// C ein."): the home page has no accordion any more, so what these checks say
// about a fold is read on the starter page, where the questions still fold.
const isPhone = (name: string) => name.startsWith('mobile');
const isReduced = (name: string) => name.endsWith('-reduced');

const CASES = [
  { name: 'without ?stil= (2309b is the site)', query: '' },
  ...builtVersions(2309).map((version) => ({
    name: `?stil=2309${version}`,
    query: `stil=2309${version}&`,
  })),
];

for (const { name, query } of CASES) {
  aesthetikTest.describe(name, () => {
    aesthetikTest(
      'colours switch, the "+" changes, answers stand at once',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(isReduced(testInfo.project.name), 'no fades with reduced motion');
        await page.goto(`${HOME}?${query}aesthetik-panel=aus`);
        const now = await page.evaluate(() => {
          const style = (selector: string) => getComputedStyle(document.querySelector(selector)!);
          return {
            name: style('.recipe-row__name').transitionDuration,
            // The line of a question in the notebook.
            line: style('.lessons-line').transitionDuration,
            photo: style('.recipe-row__photo').transitionDuration,
            // The fill (first transition) rises in four steps.
            starter: style('.starter-button--frame').transitionTimingFunction.split(',')[0],
          };
        });
        expect(now).toEqual({ name: '0s', line: '0s', photo: '0s', starter: 'steps(4)' });
        await page.goto(`${STARTER}?${query}aesthetik-panel=aus`);
        const fold = await page.evaluate(() => {
          const style = (selector: string) => getComputedStyle(document.querySelector(selector)!);
          return {
            question: style('.faq-item__question').transitionDuration,
            plus: style('.faq-item__plus').transitionDuration,
            answer: style('.faq-item__answer').animationName,
          };
        });
        expect(fold).toEqual({ question: '0s', plus: '0s', answer: 'none' });
      },
    );

    aesthetikTest(
      'the focus corners jump in two positions and are there at once',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(isReduced(testInfo.project.name), 'corners stand with reduced motion');
        await page.goto(`${STARTER}?${query}aesthetik-panel=aus`);
        const summary = page.locator('.faq-item__summary').first();
        await summary.focus();
        await page.keyboard.press('Shift+Tab');
        await page.keyboard.press('Tab');
        await expect(summary).toBeFocused();
        const corners = await summary.evaluate((element) => {
          const style = getComputedStyle(element, '::after');
          return {
            content: style.content,
            names: style.animationName,
            duration: style.animationDuration,
            curve: style.animationTimingFunction,
            opacity: style.opacity,
          };
        });
        expect(corners.content).not.toBe('none');
        // Only the travel is left, no fade.
        expect(corners.names).toBe('viewfinder-in');
        expect(corners.duration).toBe('0.1s');
        expect(corners.curve).toBe('steps(2)');
        expect(corners.opacity).toBe('1');
      },
    );

    aesthetikTest('a fold still opens and closes', async ({ page }) => {
      await page.goto(`${STARTER}?${query}aesthetik-panel=aus`);
      const item = page.locator('.faq-item').first();
      await item.locator('summary').click();
      await expect(item).toHaveAttribute('open', '');
      await expect(item.locator('.faq-item__answer').first()).toBeVisible();
    });

    aesthetikTest('axe finds nothing with a recipe row focused', async ({ page }) => {
      await page.goto(`${HOME}?${query}aesthetik-panel=aus`);
      await page.locator('.recipe-row').first().focus();
      await expectAxeClean(page);
    });
  });
}

if (builtVersions(2309).includes('c')) {
  // toHaveCSS waits a frame: with reduced motion a switch still runs as a 0.01ms transition.
  aesthetikTest.describe('?stil=2309c, iron', () => {
    aesthetikTest('the focused recipe row is black with type in paper', async ({ page }) => {
      await page.goto(`${HOME}?stil=2309c&aesthetik-panel=aus`);
      const row = page.locator('.recipe-row').nth(1);
      await row.focus();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
      await expect(row).toBeFocused();
      const ink = await colourOf(page, 'var(--ink)');
      const paper = await colourOf(page, 'var(--paper)');
      await expect(row).toHaveCSS('background-color', ink);
      await expect(row.locator('.recipe-row__name')).toHaveCSS('color', paper);
      await expect(row.locator('.recipe-row__code')).toHaveCSS('color', paper);
    });

    aesthetikTest(
      'pointing at a row, a question or a menu link shows no blue',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(isPhone(testInfo.project.name), 'no pointer on the phone');
        await page.goto(`${HOME}?stil=2309c&aesthetik-panel=aus`);
        const ink = await colourOf(page, 'var(--ink)');
        const paper = await colourOf(page, 'var(--paper)');
        const row = page.locator('.recipe-row').nth(1);
        await row.hover();
        await expect(row).toHaveCSS('background-color', ink);
        await expect(row.locator('.recipe-row__name')).toHaveCSS('color', paper);
        // The menu pill is at the top of the page.
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.locator('[data-morph-nav-toggle]').click();
        const link = page.locator('.morph-nav__link').nth(2);
        await link.hover();
        await expect(link).toHaveCSS('background-color', ink);
        await expect(link).toHaveCSS('color', paper);
        // A question that folds (starter page).
        await page.goto(`${STARTER}?stil=2309c&aesthetik-panel=aus`);
        const summary = page.locator('.faq-item__summary').first();
        await summary.hover();
        await expect(summary).toHaveCSS('background-color', ink);
        await expect(summary.locator('.faq-item__question')).toHaveCSS('color', paper);
      },
    );
  });
}
