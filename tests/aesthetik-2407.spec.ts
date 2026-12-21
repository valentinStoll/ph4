import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import {
  HOME,
  RECIPE,
  STARTER,
  builtVersions,
  colourOf,
  expectAxeClean,
  sidewaysOverflow,
} from './aesthetik-b-helpers';

// Aesthetics round, builder 27: type proposal 7, labels
// (`?stil=2407a`, src/aesthetik/2407-one-label/).
const LABELS =
  '.tag, .draft-tag, .photo-pending-tag, .ae-mark, .parts-list__starter-tag, .detail-photo__label';

/** The build of every shown label: one string per label, with its class and words. */
const labelBuilds = (page: Page) =>
  page.evaluate((query) => {
    const builds: { name: string; build: string; failed: boolean; height: number }[] = [];
    for (const label of document.querySelectorAll<HTMLElement>(query)) {
      if (label.getClientRects().length === 0) continue;
      const style = getComputedStyle(label);
      builds.push({
        name: `${label.className} "${label.textContent?.trim()}"`,
        build: [
          style.fontFamily,
          style.fontSize,
          style.fontWeight,
          style.borderTopWidth,
          style.borderTopStyle,
          style.borderLeftWidth,
          style.paddingTop,
          style.paddingLeft,
        ].join(' | '),
        failed: label.classList.contains('tag--failed'),
        height: label.offsetHeight,
      });
    }
    return builds;
  }, LABELS);

const labelColours = (page: Page) =>
  page.evaluate((query) => {
    const colours: { failed: boolean; ground: string; text: string; frame: string }[] = [];
    for (const label of document.querySelectorAll<HTMLElement>(query)) {
      if (label.getClientRects().length === 0) continue;
      const style = getComputedStyle(label);
      colours.push({
        failed: label.classList.contains('tag--failed'),
        ground: style.backgroundColor,
        text: style.color,
        frame: style.borderTopColor,
      });
    }
    return colours;
  }, LABELS);

/** Opens every fold; on the phone the parts list and "detail" live in the parts sheet. */
const showLabels = async (page: Page) => {
  await page.evaluate(() => {
    for (const fold of document.querySelectorAll('main details')) fold.setAttribute('open', '');
  });
  const partsBar = page.locator('[data-parts-bar]');
  if ((await partsBar.count()) > 0 && (await partsBar.isVisible())) {
    await partsBar.click();
    await expect(page.locator('[data-parts-sheet-dialog]')).toHaveAttribute('open', '');
  }
};

aesthetikTest('without ?stil= the labels have more than one build', async ({ page }, testInfo) => {
  aesthetikTest.skip(
    testInfo.project.name.startsWith('mobile'),
    'the phone shows only the starter label of the parts sheet on this page',
  );
  await page.goto(RECIPE);
  await showLabels(page);
  const builds = new Set((await labelBuilds(page)).map((label) => label.build));
  expect(builds.size).toBeGreaterThan(1);
});

for (const version of builtVersions(2407)) {
  aesthetikTest.describe(`?stil=2407${version}`, () => {
    for (const [name, path] of [
      ['home', HOME],
      ['recipe', RECIPE],
      ['starter', STARTER],
    ]) {
      aesthetikTest(`one build, only "ging schief" is filled, ${name}`, async ({ page }) => {
        await page.goto(`${path}?stil=2407${version}`);
        await showLabels(page);
        const labels = await labelBuilds(page);
        expect(labels.length).toBeGreaterThan(0);
        expect([...new Set(labels.map((label) => label.build))]).toHaveLength(1);
        expect(labels[0].build).toContain('10px | 400 | 1px | solid | 1px | 2px | 6px');
        expect(new Set(labels.map((label) => label.height)).size).toBe(1);

        const ink = await colourOf(page, 'var(--ink)');
        const paper = await colourOf(page, 'var(--paper)');
        const accent = await colourOf(page, 'var(--accent)');
        for (const label of await labelColours(page)) {
          expect(label).toEqual(
            label.failed
              ? { failed: true, ground: accent, text: paper, frame: accent }
              : { failed: false, ground: paper, text: ink, frame: ink },
          );
        }
        expect(await sidewaysOverflow(page)).toBe(0);
      });
    }

    aesthetikTest('"detail" is a label before its caption', async ({ page }, testInfo) => {
      aesthetikTest.skip(
        testInfo.project.name.startsWith('mobile'),
        'the phone has no detail photo; it stands in the side column',
      );
      await page.goto(`${RECIPE}?stil=2407${version}`);
      await showLabels(page);
      const label = page.locator('.detail-photo__label:visible').first();
      await label.scrollIntoViewIfNeeded();
      await expect(label).toHaveCSS('background-color', await colourOf(page, 'var(--paper)'));
      const boxes = await label.evaluate((element) => {
        const caption = element.parentElement!.getBoundingClientRect();
        const own = element.getBoundingClientRect();
        const text = element.nextElementSibling!.getBoundingClientRect();
        return {
          inside: own.top > caption.top && own.bottom < caption.bottom && own.left > caption.left,
          beforeText: own.right <= text.left,
        };
      });
      expect(boxes).toEqual({ inside: true, beforeText: true });
    });

    aesthetikTest('axe finds nothing', async ({ page }) => {
      for (const path of [HOME, RECIPE]) {
        await page.goto(`${path}?stil=2407${version}&aesthetik-panel=aus`);
        await expectAxeClean(page);
      }
    });
  });
}
