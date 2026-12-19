import type { Page } from '@playwright/test';
import { settleAnimations, waitForScrollEnd } from './helpers';
import { expect, ideasTest } from './ideen-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { IDEAS_B } from '../src/ideas/registry-b';

// Ideas round, area B (docs/ideen/17-auswahl.md): the ideas I-08 to I-14 on
// the recipe pages and the starter page. Every test runs against the ideas
// build (dist-ideen/, `npm run build:ideen`); the normal build is covered by
// tests/ideen-a.spec.ts ("normal build is untouched").
const HOME = basePath();
const recipeUrl = (slug: string, query = '') => `${HOME}rezepte/${slug}/${query}`;
const WHEAT = 'br-01-weizenbrot';

/** True once the registry marks the version as built; tests of unbuilt versions are skipped. */
const isBuilt = (number: number, version: string) =>
  IDEAS_B.some(
    (idea) =>
      idea.number === number && idea.versions.some((entry) => entry.id === version && entry.built),
  );
const isMobile = (projectName: string) => projectName.startsWith('mobile');

async function openPage(page: Page, url: string) {
  await page.goto(url);
  await page.evaluate(() => document.fonts.ready);
}

/** Accent blue of the site as computed colour. */
const ACCENT = 'rgb(26, 53, 196)';

ideasTest.describe('I-08 Zeit als Strecke', () => {
  ideasTest.beforeEach(() => ideasTest.skip(!isBuilt(8, 'a'), 'I-08 a is not built yet'));

  /** Hours that fill the whole band (TimeBand.astro). */
  const BAND_HOURS = 42;
  const band = (page: Page) => page.locator('[data-time-band]');
  const visibleSegments = (page: Page) =>
    band(page).evaluate((element) => {
      const width = element.getBoundingClientRect().width;
      const plan = element.querySelector<HTMLElement>('.time-band__plan:not([hidden])')!;
      return {
        plan: plan.dataset.plan,
        segments: [...plan.querySelectorAll<HTMLElement>('.time-band__segment')].map((segment) => ({
          kind: segment.dataset.kind,
          share: segment.getBoundingClientRect().width / width,
          background: getComputedStyle(segment).backgroundImage,
        })),
      };
    });

  ideasTest('off by default: no band, the toggle keeps its line', async ({ page }) => {
    await openPage(page, recipeUrl(WHEAT));
    await expect(band(page)).toBeHidden();
    const border = await page
      .locator('.recipe-toggles')
      .evaluate((element) => getComputedStyle(element).borderTopColor);
    expect(border).toBe('rgb(17, 17, 17)');
  });

  ideasTest('a: the band shows the plan to scale, without a word', async ({ page }, testInfo) => {
    await openPage(page, recipeUrl(WHEAT, '?idee=8a'));
    await expect(band(page)).toBeVisible();
    const box = (await band(page).boundingBox())!;
    const column = (await page.locator('.page-hero').boundingBox())!;
    expect(box.height).toBe(isMobile(testInfo.project.name) ? 8 : 10);
    expect(Math.abs(box.width - column.width)).toBeLessThan(1);
    expect((await band(page).innerText()).trim()).toBe('');
    // BR-01 "Über Nacht": eight segments, 38.42 h of the scale.
    const { plan, segments } = await visibleSegments(page);
    expect(plan).toBe('nacht');
    expect(segments.map((segment) => segment.kind)).toEqual([
      'starter',
      'starter',
      'dough',
      'dough',
      'dough',
      'fridge',
      'oven',
      'cool',
    ]);
    expect(segments[0].share).toBeCloseTo(12.5 / BAND_HOURS, 2);
    expect(segments[5].share).toBeCloseTo(13 / BAND_HOURS, 2);
    const total = segments.reduce((sum, segment) => sum + segment.share, 0);
    expect(total).toBeCloseTo(38.42 / BAND_HOURS, 2);
    // The fills are those of the schedule legend.
    const legend = await page
      .locator('.schedule:not([hidden]) .schedule__fill--starter.schedule__legend-swatch')
      .evaluate((element) => getComputedStyle(element).backgroundImage);
    expect(segments[0].background).toBe(legend);
    // No blue in the band.
    const colours = await band(page).evaluate((element) =>
      [element, ...element.querySelectorAll('*')].map(
        (node) => getComputedStyle(node).backgroundColor + getComputedStyle(node).borderTopColor,
      ),
    );
    expect(colours.join(' ')).not.toContain(ACCENT);
  });

  ideasTest('a: the same scale on every page, the band follows the plan', async ({ page }) => {
    await openPage(page, recipeUrl('br-07-ciabatta', '?idee=8a'));
    const night = await visibleSegments(page);
    expect(night.segments.reduce((sum, segment) => sum + segment.share, 0)).toBeCloseTo(
      39.17 / BAND_HOURS,
      2,
    );
    const bodyTop = () =>
      page
        .locator('.recipe-body')
        .evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
    const top = await bodyTop();
    await page.locator('[data-recipe-option="plan"][data-value="tag"]').click();
    const day = await visibleSegments(page);
    expect(day.plan).toBe('tag');
    expect(day.segments.reduce((sum, segment) => sum + segment.share, 0)).toBeCloseTo(
      10.17 / BAND_HOURS,
      2,
    );
    // Switching the plan moves nothing.
    expect(await bodyTop()).toBe(top);
  });

  ideasTest('a: on a laptop the band takes no room of its own', async ({ page }, testInfo) => {
    ideasTest.skip(isMobile(testInfo.project.name), 'phones give the band 8px under the photo');
    await openPage(page, recipeUrl(WHEAT));
    const before = (await page.locator('.recipe-toggles').boundingBox())!;
    await openPage(page, recipeUrl(WHEAT, '?idee=8a'));
    const after = (await page.locator('.recipe-toggles').boundingBox())!;
    expect(after).toEqual(before);
    // The bare line of the band lies where the line of the toggle was.
    const box = (await band(page).boundingBox())!;
    expect(box.y + box.height).toBe(before.y + 2);
  });

  ideasTest('a: the band is a link to the schedule, with keyboard focus', async ({ page }) => {
    await openPage(page, recipeUrl(WHEAT, '?idee=8a'));
    await expect(band(page)).toHaveAttribute('href', '#zeitplan');
    await expect(band(page)).toHaveAccessibleName('Beispiel-Zeitplan');
    await band(page).focus();
    await expect(band(page)).toBeFocused();
    await page.keyboard.press('Enter');
    await waitForScrollEnd(page);
    await settleAnimations(page);
    await expect(page.locator('#zeitplan')).toBeInViewport();
  });
});
