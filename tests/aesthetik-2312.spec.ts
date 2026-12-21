import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { HOME, RECIPE, builtVersions, expectAxeClean } from './aesthetik-b-helpers';

// Aesthetics round, builder 27: proposal 23-12, the beat
// (`?stil=2312a|b|c`, src/aesthetik/2312-beat/).
const isReduced = (name: string) => name.endsWith('-reduced');

const beat = (page: Page) =>
  page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    // The build shortens custom property values (".2s", "steps(4,end)"): one spelling here.
    const token = (name: string) =>
      root
        .getPropertyValue(name)
        .replace(/\s+/g, '')
        .replace(/(^|[(,])\./g, '$10.');
    const light = getComputedStyle(document.body, '::before');
    return {
      half: token('--dur-half'),
      panel: token('--dur-panel'),
      sweep: token('--dur-sweep'),
      ease: token('--ease'),
      easeSweep: token('--ease-sweep'),
      light: light.animationName,
      lightDuration: light.animationDuration,
      lightCurve: light.animationTimingFunction,
    };
  });

const BEATS: Record<string, Partial<Awaited<ReturnType<typeof beat>>>> = {
  a: { ease: 'cubic-bezier(0.2,0.8,0.2,1)', lightDuration: '28s', lightCurve: 'ease-in-out' },
  b: { ease: 'linear', lightDuration: '56s', lightCurve: 'linear' },
  c: { ease: 'steps(4,end)', easeSweep: 'steps(6,end)', light: 'none' },
};

aesthetikTest('without ?stil= the beat of today stands', async ({ page }, testInfo) => {
  await page.goto(HOME);
  const today = await beat(page);
  expect(today).toMatchObject({ half: '0.35s', panel: '0.5s', sweep: '1s' });
  if (!isReduced(testInfo.project.name)) {
    expect(today).toMatchObject({ light: 'concrete-light', lightDuration: '14s' });
  }
});

for (const version of builtVersions(2312)) {
  aesthetikTest.describe(`?stil=2312${version}`, () => {
    aesthetikTest('sets the tokens of the beat', async ({ page }, testInfo) => {
      await page.goto(`${HOME}?stil=2312${version}`);
      const now = await beat(page);
      expect(now).toMatchObject({ half: '0.2s', panel: '0.35s', sweep: '0.7s' });
      const { light, lightDuration, lightCurve, ...curves } = BEATS[version];
      expect(now).toMatchObject(curves);
      // With reduced motion the light stands anyway, as today.
      if (isReduced(testInfo.project.name)) {
        expect(now.light).toBe('none');
        return;
      }
      if (light) expect(now.light).toBe(light);
      else expect(now).toMatchObject({ light: 'concrete-light', lightDuration, lightCurve });
    });

    aesthetikTest('menu and folds still open and close', async ({ page }) => {
      await page.goto(`${HOME}?stil=2312${version}&aesthetik-panel=aus`);
      await page.locator('[data-morph-nav-toggle]').click();
      await expect(page.locator('.morph-nav__frame--open')).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(page.locator('.morph-nav__frame--closed')).toBeVisible();
      const item = page.locator('.home-lessons .faq-item').first();
      await item.locator('summary').click();
      await expect(item).toHaveAttribute('open', '');
    });

    aesthetikTest(
      'the way from the recipe list to a recipe still arrives',
      async ({ page }, testInfo) => {
        await page.goto(`${HOME}?stil=2312${version}&aesthetik-panel=aus`);
        await page.locator('.recipe-row').first().click();
        await expect(page).toHaveURL(/\/rezepte\//);
        await expect(page.locator('h1')).toBeVisible();
        // The heading in the first screen finishes its opening.
        if (!isReduced(testInfo.project.name)) {
          await expect(page.locator('[data-reveal]').first()).toHaveAttribute(
            'data-reveal-done',
            '',
            { timeout: 8000 },
          );
        }
      },
    );

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2312${version}&aesthetik-panel=aus`);
      await expectAxeClean(page);
    });
  });
}
