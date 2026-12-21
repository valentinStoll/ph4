import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import {
  HOME,
  RECIPE,
  builtVersions,
  colourOf,
  expectAxeClean,
  lineCounts,
  sidewaysOverflow,
} from './aesthetik-b-helpers';

// Aesthetics round, builder 27: type proposal 1, protocol type
// (`?stil=2401a|b`, src/aesthetik/2401-protocol-type/).
const GREY_TODAY = '.title-block dt, .parts-list__pos';
/** Mono lines of the pages that stand in one line today. */
const MONO_LINES =
  '.t-mono, .recipe-hero__plan, .dimension-line__label, .work-plan__number, .work-plan__duration, .work-plan th, .title-block dt, .title-block dd, .parts-list__pos, .parts-list__foot, .recipe-toggles__flours, .schedule__clock-label, .schedule__day-label, .menu-card__name, .menu-card__value, .bread__code, .tag';

const greyLabels = (page: Page) =>
  page.evaluate(
    (query) =>
      [...document.querySelectorAll<HTMLElement>(query)]
        .filter((element) => element.offsetParent !== null)
        .map((element) => {
          return {
            colour: getComputedStyle(element).color,
            // Layout box, so a turned or moving sheet does not count.
            box: [
              element.offsetLeft,
              element.offsetTop,
              element.offsetWidth,
              element.offsetHeight,
            ].join(' '),
          };
        }),
    GREY_TODAY,
  );

aesthetikTest(
  'without ?stil= the field names stay grey and the mono family is static',
  async ({ page }) => {
    await page.goto(RECIPE);
    const labels = await greyLabels(page);
    expect(labels.length).toBeGreaterThan(2);
    const muted = await colourOf(page, 'var(--muted)');
    for (const label of labels) expect(label.colour).toBe(muted);
    const family = await page.evaluate(
      () => getComputedStyle(document.querySelector('.work-plan__number')!).fontFamily,
    );
    expect(family).not.toContain('Protokoll');
  },
);

for (const version of builtVersions(2401)) {
  aesthetikTest.describe(`?stil=2401${version}`, () => {
    aesthetikTest('the grey mono labels stand in ink', async ({ page }) => {
      await page.goto(RECIPE);
      const before = await greyLabels(page);
      await page.goto(`${RECIPE}?stil=2401${version}`);
      const after = await greyLabels(page);
      const ink = await colourOf(page, 'var(--ink)');
      expect(after).toHaveLength(before.length);
      for (const label of after) expect(label.colour).toBe(ink);
      // Version a moves nothing.
      if (version === 'a') {
        expect(after.map((label) => label.box)).toEqual(before.map((label) => label.box));
      }
    });

    for (const [name, path] of [
      ['home', HOME],
      ['recipe', RECIPE],
    ]) {
      aesthetikTest(`no mono line breaks differently, ${name}`, async ({ page }) => {
        await page.goto(path);
        await page.evaluate(() => document.fonts.ready);
        const before = await lineCounts(page, MONO_LINES);
        await page.goto(`${path}?stil=2401${version}`);
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(150);
        await page.evaluate(() => document.fonts.ready);
        expect(before.length).toBeGreaterThan(10);
        expect(await lineCounts(page, MONO_LINES)).toEqual(before);
        expect(await sidewaysOverflow(page)).toBe(0);
      });
    }

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2401${version}&aesthetik-panel=aus`);
      await expectAxeClean(page);
    });
  });
}

if (builtVersions(2401).includes('b')) {
  aesthetikTest(
    '?stil=2401b sets the mono type denser, drawings keep their cut',
    async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2401b`);
      await page.evaluate(() => document.fonts.ready);
      const type = await page.evaluate(async () => {
        const number = document.querySelector('.work-plan__number')!;
        const style = getComputedStyle(number);
        await document.fonts.load(`500 11px 'Martian Mono Protokoll'`);
        const drawing = document.querySelector('svg text') ?? document.querySelector('svg')!;
        return {
          family: style.fontFamily,
          variation: style.fontVariationSettings,
          loaded: document.fonts.check(`500 11px 'Martian Mono Protokoll'`),
          plan: getComputedStyle(document.querySelector('.recipe-hero__plan:not([hidden])')!)
            .fontSize,
          drawing: getComputedStyle(drawing).fontVariationSettings,
        };
      });
      expect(type.family).toContain('Martian Mono Protokoll');
      expect(type.variation).toContain('"wdth" 87.5');
      expect(type.variation).toContain('"wght" 500');
      expect(type.loaded).toBe(true);
      expect(type.plan).toBe('11px');
      expect(type.drawing).toContain('"wdth" 100');
    },
  );
}
