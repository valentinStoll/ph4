import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { HOME, RECIPE, builtVersions, expectAxeClean } from './aesthetik-b-helpers';

// Aesthetics round, builder 27: proposal 23-12, the beat
// (`?stil=2312c`, src/aesthetik/2312-beat/). Version b is the site since the
// takeover (2026-12-21); a no longer works on top of it.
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
  c: { ease: 'steps(4,end)', easeSweep: 'steps(6,end)', light: 'none' },
};

aesthetikTest('without ?stil= the beat of 2312b stands (the site)', async ({ page }, testInfo) => {
  await page.goto(HOME);
  const today = await beat(page);
  expect(today).toMatchObject({ half: '0.2s', panel: '0.35s', sweep: '0.7s', ease: 'linear' });
  if (!isReduced(testInfo.project.name)) {
    expect(today).toMatchObject({
      light: 'concrete-light',
      lightDuration: '56s',
      lightCurve: 'linear',
    });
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
      // Lab notebook (Valentin 2026-12-23: "FAQ: Bau Zettel 3 (Laborbuch) mit
      // Entwurf C ein."): the home questions are lines that choose an answer.
      await expect(page.locator('.home-lessons')).toHaveAttribute('data-lessons-ready', '');
      const line = page.locator('.home-lessons .lessons-line').nth(1);
      await line.click();
      await expect(line).toHaveAttribute('aria-current', 'true');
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
