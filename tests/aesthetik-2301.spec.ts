import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_B } from '../src/aesthetik/registry-b';

// Aesthetics round, builder 27: proposal 23-1, the heading as a cut
// (`?stil=2301a|b`, src/aesthetik/2301-heading-cut/).
const HOME = basePath();
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const built = (version: string) =>
  STYLES_B.find((proposal) => proposal.number === 2301)?.versions.find(
    (entry) => entry.id === version,
  )?.built === true;
const reduced = (projectName: string) => projectName.endsWith('-reduced');

/** Start state of a heading far down the page that has not entered the window yet. */
const waitingHeading = (page: Page) =>
  page.evaluate(() => {
    const heading = [...document.querySelectorAll('[data-reveal="enter"]')].find(
      (element) => !element.hasAttribute('data-revealed'),
    );
    if (!heading) return null;
    const window = getComputedStyle(heading.querySelector('.reveal__window')!);
    const text = heading.querySelector('.reveal__text')!;
    return {
      clip: window.clipPath,
      mask: window.maskImage,
      ghost: getComputedStyle(text, '::before').content,
      bandImage: getComputedStyle(heading.querySelector('.reveal__band')!).backgroundImage,
    };
  });

aesthetikTest(
  'without ?stil= headings keep the sweep with mask, ghost and halftone band',
  async ({ page }, testInfo) => {
    await page.goto(HOME);
    const state = await waitingHeading(page);
    if (reduced(testInfo.project.name)) {
      // Reduced motion: every heading stands at once, nothing waits.
      expect(state).toBeNull();
      return;
    }
    expect(state?.clip).toBe('none');
    expect(state?.mask).toContain('linear-gradient');
    expect(state?.ghost).not.toBe('none');
    expect(state?.bandImage).toContain('radial-gradient');
  },
);

for (const version of ['a', 'b'].filter(built)) {
  aesthetikTest.describe(`?stil=2301${version}`, () => {
    aesthetikTest(
      'cuts instead of sweeping: no mask, no blur, no halftone',
      async ({ page }, testInfo) => {
        await page.goto(`${HOME}?stil=2301${version}`);
        const state = await waitingHeading(page);
        if (reduced(testInfo.project.name)) {
          expect(state).toBeNull();
          return;
        }
        expect(state?.mask).toBe('none');
        expect(state?.ghost).toBe('none');
        expect(state?.bandImage).toBe('none');
        // Hidden by a hard cut-out: closed from the right (a) or onto the middle line (b).
        expect(state?.clip).toMatch(version === 'a' ? /^inset\(.* 100% / : /^inset\(50% /);
      },
    );

    aesthetikTest(
      'reveal.ts still cleans up: wordmark and a section heading end done',
      async ({ page }) => {
        await page.goto(`${HOME}?stil=2301${version}`);
        await expect(page.locator('.home-wordmark[data-reveal-done]')).toHaveCount(1);
        const heading = page.locator('#rezepte');
        await heading.scrollIntoViewIfNeeded();
        await expect(heading).toHaveAttribute('data-reveal-done', '');
        // Done: every motion style is dropped, the type is whole.
        const clip = await heading
          .locator('.reveal__window')
          .evaluate((element) => getComputedStyle(element).clipPath);
        expect(clip).toBe('none');
        await expect(heading).toBeVisible();
      },
    );

    aesthetikTest(
      'the band keeps the animation reveal.ts waits for',
      async ({ page }, testInfo) => {
        aesthetikTest.skip(reduced(testInfo.project.name), 'no motion');
        await page.goto(`${HOME}?stil=2301${version}`);
        const names = await page.evaluate(async () => {
          const heading = document.querySelector<HTMLElement>('#rezepte')!;
          heading.scrollIntoView();
          for (let tries = 0; tries < 40 && !heading.hasAttribute('data-revealed'); tries++) {
            await new Promise((resolve) => setTimeout(resolve, 25));
          }
          return getComputedStyle(heading.querySelector('.reveal__band')!).animationName;
        });
        expect(names.split(', ')[0]).toBe('reveal-band');
        expect(names).toContain(version === 'a' ? 'ae-heading-head' : 'ae-heading-lines');
      },
    );

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${HOME}?stil=2301${version}&aesthetik-panel=aus`);
      await expect(page.locator('.home-wordmark[data-reveal-done]')).toHaveCount(1);
      const { violations } = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
      expect(violations).toEqual([]);
    });
  });
}
