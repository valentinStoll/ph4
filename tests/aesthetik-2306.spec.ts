import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';

// Aesthetics round, proposal 2306 (docs/aesthetik/25-auswahl.md): how the
// starter jar moves. Runs against dist-aesthetik/.
const STARTER = `${basePath()}starter/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const isBuilt = (number: number, id: string) =>
  Boolean(
    STYLES_A.find((proposal) => proposal.number === number)?.versions.find(
      (version) => version.id === id,
    )?.built,
  );
const LABEL = 'ASCII-Glas mit Starter, der aufgeht und wieder fällt.';

/** The displayed jar text, sampled `count` times, `gap` ms apart. */
async function sampleJar(page: Page, count: number, gap: number): Promise<string[]> {
  const samples: string[] = [];
  for (let index = 0; index < count; index++) {
    samples.push((await page.locator('[data-ae-jar-art]:visible').textContent()) ?? '');
    await page.waitForTimeout(gap);
  }
  return samples;
}

aesthetikTest.describe('2306: the starter jar moves', () => {
  aesthetikTest(
    '2306a: every place keeps its character, only the level moves',
    async ({ page }, testInfo) => {
      aesthetikTest.skip(!isBuilt(2306, 'a'), '2306a is not built');
      await page.goto(`${STARTER}?stil=2306a`);
      const jar = page.locator('.ae-jar');
      await expect(jar).toBeVisible();
      await expect(page.locator('.starter-jar__art')).toBeHidden();
      await expect(page.getByRole('img', { name: LABEL })).toHaveCount(1);
      // Without 2203 the jar looks like today's.
      await expect(jar.locator('[data-ae-jar-art="today"]')).toBeVisible();
      const samples = await sampleJar(page, 14, 200);
      if (testInfo.project.name.endsWith('-reduced')) {
        expect(new Set(samples).size).toBe(1);
        await expect(jar).toHaveAttribute('data-ae-running', 'false');
      } else {
        // The level moved, in whole rows, and no place changed its character.
        expect(new Set(samples).size).toBeGreaterThan(1);
        const cells = new Map<number, string>();
        for (const sample of samples) {
          [...sample].forEach((character, index) => {
            if (character === ' ' || character === '~' || character === '\n') return;
            const known = cells.get(index);
            if (known) expect(character, `place ${index}`).toBe(known);
            else cells.set(index, character);
          });
        }
      }
      // The rows beside the jar follow the jar's own stage.
      const stage = await jar.getAttribute('data-ae-stage');
      await expect(page.locator(`.starter-jar__stage[data-stage-index="${stage}"]`)).toHaveCSS(
        'color',
        'rgb(26, 53, 196)',
      );
      const { violations } = await new AxeBuilder({ page })
        .include('.starter-jar')
        .withTags(AA_TAGS)
        .analyze();
      expect(violations).toEqual([]);
    },
  );

  for (const look of ['', 'a', 'b', 'c']) {
    const title = look ? `in the jar of 2203${look}` : 'without 2203, in the jar of 2203b';
    aesthetikTest(
      `2306b ${title}: bubbles climb through the four characters`,
      async ({ page }, testInfo) => {
        aesthetikTest.skip(!isBuilt(2306, 'b'), '2306b is not built');
        aesthetikTest.skip(Boolean(look) && !isBuilt(2203, look), `2203${look} is not built`);
        await page.goto(`${STARTER}?stil=2306b${look ? `,2203${look}` : ''}`);
        const jar = page.locator('.ae-jar');
        await expect(jar).toBeVisible();
        const style = { '': 'four', a: 'frame', b: 'four', c: 'line' }[look];
        await expect(jar.locator(`[data-ae-jar-art="${style}"]`)).toBeVisible();
        const samples = await sampleJar(page, 8, 200);
        if (testInfo.project.name.endsWith('-reduced')) {
          expect(new Set(samples).size).toBe(1);
        } else {
          expect(new Set(samples).size).toBeGreaterThan(1);
          for (const sample of samples) {
            const inside = sample
              .split('\n')
              .map((line) => line.slice(2, 37))
              .join('')
              .replace(/[\s|=+-]/g, '');
            expect(inside).toMatch(/^[:oO~]+$/);
          }
        }
        const { violations } = await new AxeBuilder({ page })
          .include('.starter-jar')
          .withTags(AA_TAGS)
          .analyze();
        expect(violations).toEqual([]);
      },
    );
  }
});
