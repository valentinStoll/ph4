import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_B } from '../src/aesthetik/registry-b';

// Aesthetics round, builder 27: proposal 22-11, the schedule
// (`?stil=2211a|b`, src/aesthetik/2211-schedule/).
const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const built = (version: string) =>
  STYLES_B.find((proposal) => proposal.number === 2211)?.versions.find(
    (entry) => entry.id === version,
  )?.built === true;

/** The schedule bar that is shown at this width, read from the page. */
const schedule = (page: Page) =>
  page.evaluate(() => {
    const shown = (element: Element) => (element as HTMLElement).offsetParent !== null;
    const colour = (name: string) => {
      const probe = document.createElement('i');
      probe.style.color = `var(${name})`;
      document.body.append(probe);
      const value = getComputedStyle(probe).color;
      probe.remove();
      return value;
    };
    const segments = [...document.querySelectorAll('.schedule__segment')].filter(shown);
    const horizontal = segments[0].classList.contains('sh__segment');
    const style = segments.map((segment) => getComputedStyle(segment));
    const chip = [...document.querySelectorAll('.schedule__chip')].filter(shown)[0];
    const chipStyle = getComputedStyle(chip);
    const fill = (kind: string) => {
      const segment = segments.find((entry) => entry.classList.contains(`schedule__fill--${kind}`));
      const computed = getComputedStyle(segment!);
      const label = segment!.querySelector('.schedule__chip');
      return {
        colour: computed.backgroundColor,
        image: computed.backgroundImage,
        chip: label && shown(label) ? getComputedStyle(label).color : null,
        chipBackground: label && shown(label) ? getComputedStyle(label).backgroundColor : null,
      };
    };
    const legend = [...document.querySelectorAll('.schedule__legend > li')].filter(shown);
    return {
      horizontal,
      outer: style[0].borderTopWidth,
      // The line between two states, summed over both neighbours.
      divider: horizontal
        ? parseFloat(style[0].borderRightWidth) + parseFloat(style[1].borderLeftWidth)
        : parseFloat(style[0].borderBottomWidth) + parseFloat(style[1].borderTopWidth),
      chipColour: chipStyle.color,
      chipBackground: chipStyle.backgroundColor,
      ink: colour('--ink'),
      paper: colour('--paper'),
      fridge: fill('fridge'),
      oven: fill('oven'),
      legendRows: new Set(legend.map((entry) => Math.round(entry.getBoundingClientRect().top)))
        .size,
      legendSteps: legend.map((entry) => Math.round(entry.getBoundingClientRect().left)),
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    };
  });

aesthetikTest('without ?stil= the schedule keeps its 1px frame', async ({ page }) => {
  await page.goto(RECIPE);
  const bar = await schedule(page);
  expect(bar.outer).toBe('1px');
  expect(bar.fridge.image).not.toContain('radial-gradient');
});

for (const version of ['a', 'b'].filter(built)) {
  aesthetikTest.describe(`?stil=2211${version}`, () => {
    aesthetikTest('2px frame and dividers, chips in ink on paper', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2211${version}`);
      const bar = await schedule(page);
      expect(bar.outer).toBe('2px');
      expect(bar.divider).toBe(2);
      expect(bar.chipColour).toBe(bar.ink);
      expect(bar.chipBackground).toBe(bar.paper);
      expect(bar.overflow).toBe(0);
    });

    aesthetikTest('the legend stands in fixed steps', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2211${version}`);
      const bar = await schedule(page);
      const steps = bar.legendSteps;
      expect(steps).toHaveLength(6);
      if (bar.horizontal) {
        // One line, every entry 124px after the one before.
        expect(bar.legendRows).toBe(1);
        expect(steps.slice(1).map((left, index) => left - steps[index])).toEqual([
          124, 124, 124, 124, 124,
        ]);
      } else {
        // Three fixed columns: the second row starts where the first does.
        expect(bar.legendRows).toBe(2);
        expect(steps.slice(3)).toEqual(steps.slice(0, 3));
      }
    });

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2211${version}&aesthetik-panel=aus`);
      const { violations } = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
      expect(violations).toEqual([]);
    });
  });
}

if (built('a')) {
  aesthetikTest('?stil=2211a leaves the fills as they are', async ({ page }) => {
    await page.goto(RECIPE);
    const before = await schedule(page);
    await page.goto(`${RECIPE}?stil=2211a`);
    const after = await schedule(page);
    expect(after.fridge.image).toBe(before.fridge.image);
    expect(after.oven.image).toBe(before.oven.image);
    expect(after.oven.colour).toBe(before.oven.colour);
  });
}

if (built('b')) {
  aesthetikTest(
    '?stil=2211b: fridge and oven are two blacks told apart by structure',
    async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2211b`);
      const bar = await schedule(page);
      expect(bar.fridge.colour).toBe(bar.ink);
      expect(bar.oven.colour).toBe(bar.ink);
      expect(bar.fridge.image).toContain('radial-gradient');
      expect(bar.oven.image).toContain('repeating-linear-gradient');
      expect(bar.fridge.image).not.toBe(bar.oven.image);
      // On the lying bar the fridge label stands in paper directly on the black.
      if (bar.horizontal && bar.fridge.chip) {
        expect(bar.fridge.chip).toBe(bar.paper);
        expect(bar.fridge.chipBackground).toBe('rgba(0, 0, 0, 0)');
      }
    },
  );
}
