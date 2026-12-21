import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import sharp from 'sharp';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_B } from '../src/aesthetik/registry-b';

// Aesthetics round, builder 27: proposal 22-1, concrete as a wall
// (`?stil=2201a|b`, src/aesthetik/2201-concrete-grain/).
const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const built = (version: string) =>
  STYLES_B.find((proposal) => proposal.number === 2201)?.versions.find(
    (entry) => entry.id === version,
  )?.built === true;

const grainLayer = (page: Page) =>
  page.evaluate(() => {
    const style = getComputedStyle(document.body, '::after');
    return { content: style.content, image: style.backgroundImage };
  });

function luminance(colour: number[]): number {
  const [r, g, b] = colour.map((value) => {
    const unit = value / 255;
    return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Luminance of the darkest per cent of the pixels in a strip of bare wall (the page margin). */
async function darkestWall(page: Page): Promise<number> {
  const shot = await page.screenshot({ clip: { x: 0, y: 90, width: 36, height: 640 } });
  const data = await sharp(shot).removeAlpha().raw().toBuffer();
  const values: number[] = [];
  for (let index = 0; index < data.length; index += 3) {
    values.push(luminance([data[index], data[index + 1], data[index + 2]]));
  }
  values.sort((a, b) => a - b);
  return values[Math.floor(values.length * 0.01)];
}

const smallInk = (page: Page, token: string) =>
  page.evaluate((name) => {
    const probe = document.createElement('i');
    probe.style.color = `var(${name})`;
    document.body.append(probe);
    const parts = getComputedStyle(probe).color.match(/\d+/g)!.slice(0, 3).map(Number);
    probe.remove();
    return parts;
  }, token);

aesthetikTest('without ?stil= the wall has no grain layer and no joint', async ({ page }) => {
  await page.goto(RECIPE);
  expect((await grainLayer(page)).content).toBe('none');
  const joint = await page.evaluate(
    () => getComputedStyle(document.querySelector('.recipe-schedule')!, '::before').content,
  );
  expect(joint).toBe('none');
});

for (const version of ['a', 'b'].filter(built)) {
  aesthetikTest.describe(`?stil=2201${version}`, () => {
    aesthetikTest(
      'lays the grain over the concrete, the light change goes on',
      async ({ page }, testInfo) => {
        await page.goto(`${RECIPE}?stil=2201${version}`);
        const layer = await grainLayer(page);
        expect(layer.image).toContain('grain-fine');
        if (version === 'b') expect(layer.image).toContain('grain-coarse');
        const light = await page.evaluate(
          () => getComputedStyle(document.body, '::before').animationName,
        );
        expect(light).toBe(testInfo.project.name.endsWith('-reduced') ? 'none' : 'concrete-light');
      },
    );

    // Small type on the wall is pencil (notes) today and --muted in the themes.
    for (const [theme, token] of [
      ['', '--pencil'],
      ['1', '--muted'],
      ['2', '--muted'],
    ]) {
      aesthetikTest(
        `small type keeps 4.5:1 on the grained wall${theme && `, theme ${theme}`}`,
        async ({ page }, testInfo) => {
          aesthetikTest.skip(testInfo.project.name !== 'desktop-reduced', 'pixel check, once');
          await page.goto(`${RECIPE}?stil=2201${version}&thema=${theme}&aesthetik-panel=aus`);
          await page.waitForLoadState('networkidle');
          const wall = await darkestWall(page);
          const ink = luminance(await smallInk(page, token));
          expect((wall + 0.05) / (ink + 0.05)).toBeGreaterThanOrEqual(4.5);
        },
      );
    }

    aesthetikTest('axe finds nothing', async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2201${version}&aesthetik-panel=aus`);
      const { violations } = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
      expect(violations).toEqual([]);
    });
  });
}

if (built('b')) {
  aesthetikTest(
    '?stil=2201b: a joint runs across the whole window between two sections',
    async ({ page }) => {
      await page.goto(`${RECIPE}?stil=2201b`);
      const joint = await page.evaluate(() => {
        const section = document.querySelector('.recipe-schedule')!;
        const style = getComputedStyle(section, '::before');
        return {
          content: style.content,
          width: parseFloat(style.width),
          height: parseFloat(style.height),
          window: document.documentElement.clientWidth,
          overflow: document.documentElement.scrollWidth,
        };
      });
      expect(joint.content).not.toBe('none');
      expect(joint.width).toBeGreaterThanOrEqual(joint.window);
      expect(joint.height).toBe(4);
      // The page does not scroll sideways because of it.
      expect(joint.overflow).toBe(joint.window);
      // No joint without a section: the first part of the page has none.
      const first = await page.evaluate(
        () => getComputedStyle(document.querySelector('.recipe-work')!, '::before').content,
      );
      expect(first).toBe('none');
    },
  );
}
