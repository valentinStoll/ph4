import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import {
  HOME,
  RECIPE,
  builtVersions,
  expectAxeClean,
  lineCounts,
  settleFonts,
  sidewaysOverflow,
} from './aesthetik-b-helpers';

// Aesthetics round, builder 27: type proposal 5, tracking
// (`?stil=2405b`, src/aesthetik/2405-tracking/). Version a is the site since
// the takeover (2026-12-21).
const TRACKING: Record<string, { name: number; mono: number; code: number }> = {
  a: { name: -0.01, mono: 0.03, code: 0.04 },
  b: { name: -0.02, mono: 0.06, code: 0.12 },
};
// The jar is left out: its characters move.
const TEXT =
  'main :is(h1, h2, h3, p, li, td, th, dd, dt, span, summary, a, button):not(.starter-jar *)';

/** Letter spacing in em of the first shown element of a selector. */
const trackingOf = (page: Page, selector: string) =>
  page.evaluate((query) => {
    const element = [...document.querySelectorAll<HTMLElement>(query)].find(
      (entry) => entry.getClientRects().length > 0,
    );
    if (!element) return null;
    const style = getComputedStyle(element);
    const spacing = style.letterSpacing === 'normal' ? 0 : parseFloat(style.letterSpacing);
    return Math.round((spacing / parseFloat(style.fontSize)) * 1000) / 1000;
  }, selector);

aesthetikTest(
  'without ?stil= names and mono lines carry the tracking of 2405a (the site)',
  async ({ page }, testInfo) => {
    await page.goto(RECIPE);
    const wide = !testInfo.project.name.startsWith('mobile');
    expect(await trackingOf(page, '.page-hero__name')).toBe(wide ? TRACKING.a.name : 0);
    expect(await trackingOf(page, '.work-plan__duration')).toBe(TRACKING.a.mono);
    expect(await trackingOf(page, '.page-hero__code')).toBe(TRACKING.a.code);
  },
);

for (const version of builtVersions(2405)) {
  const tracking = TRACKING[version];
  aesthetikTest.describe(`?stil=2405${version}`, () => {
    aesthetikTest('large type is tighter, small type wider', async ({ page }, testInfo) => {
      await page.goto(`${RECIPE}?stil=2405${version}`);
      const wide = !testInfo.project.name.startsWith('mobile');
      // The name reaches 72px only on the wide layout.
      expect(await trackingOf(page, '.page-hero__name')).toBe(wide ? tracking.name : 0);
      expect(await trackingOf(page, '.work-plan__duration')).toBe(tracking.mono);
      expect(await trackingOf(page, '.work-plan__number')).toBe(tracking.mono);
      expect(await trackingOf(page, '.page-hero__code')).toBe(tracking.code);
      // The amounts stand in columns counted in characters: untouched.
      if (wide) expect(await trackingOf(page, '.parts-list__amount')).toBe(0);
      // The phases are display type below 72px: untouched.
      expect(await trackingOf(page, '.work-plan__phase')).toBe(0);
    });

    for (const [name, path] of [
      ['home', HOME],
      ['recipe', RECIPE],
    ]) {
      aesthetikTest(`no line breaks differently, ${name}`, async ({ page }) => {
        await page.goto(path);
        await settleFonts(page);
        const before = await lineCounts(page, TEXT);
        await page.goto(`${path}?stil=2405${version}`);
        await settleFonts(page);
        expect(before.length).toBeGreaterThan(20);
        expect(await lineCounts(page, TEXT)).toEqual(before);
        expect(await sidewaysOverflow(page)).toBe(0);
      });
    }

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2405${version}&aesthetik-panel=aus`);
      await expectAxeClean(page);
    });
  });
}
