import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Night round, N4 "Erster Eindruck" (docs/aesthetik/nacht/erster-eindruck.md;
// src/aesthetik/nacht/erster-eindruck/): nine drafts of a first screen, each
// at 1280 and 390 beside the real page. The page exists only in the
// aesthetics build (dist-aesthetik/).
const PAGE = `${basePath()}aesthetik/nacht/erster-eindruck/`;
const PROPOSALS = ['N4-01', 'N4-02', 'N4-03', 'N4-04', 'N4-05', 'N4-06', 'N4-07', 'N4-08', 'N4-09'];

test.describe('normal build does not know the first-impression test page', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('first-impression test page', () => {
  aesthetikTest('shows nine drafts, each beside today, and the questions', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('heading', { level: 1, name: 'Erster Eindruck' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator('[data-proposal]')).toHaveCount(PROPOSALS.length);
    for (const id of PROPOSALS) {
      const proposal = page.locator(`[data-proposal="${id}"]`);
      // Today: the real page in a frame, at both widths.
      await expect(proposal.locator('.board--heute iframe')).toHaveCount(2);
      // The draft: a drawn board with a name, at both widths.
      const drafts = proposal.locator('.board--entwurf [data-board]');
      await expect(drafts).toHaveCount(2);
      await expect(drafts.first()).toHaveAttribute('aria-label', /Entwurf: .+1280/);
      await expect(drafts.last()).toHaveAttribute('aria-label', /Entwurf: .+390/);
    }
    await expect(page.locator('#urteil .ee__top li')).toHaveCount(3);
    await expect(page.locator('#fragen li')).toHaveCount(11);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest('every board is scaled into its window', async ({ page }) => {
    await page.goto(PAGE);
    const boards = page.locator('[data-board]');
    await expect(boards).toHaveCount(PROPOSALS.length * 4);
    await expect(page.locator('[data-board]:not([data-fitted])')).toHaveCount(0);
    const fits = await boards.evaluateAll((windows) =>
      windows.map((board) => {
        const element = board as HTMLElement;
        const scale = Number(element.style.getPropertyValue('--board-scale'));
        const width = Number(element.style.getPropertyValue('--board-w'));
        return { scale, drawn: width * scale, room: element.clientWidth };
      }),
    );
    for (const fit of fits) {
      expect(fit.scale).toBeGreaterThan(0.2);
      expect(fit.scale).toBeLessThanOrEqual(1);
      // A board never sticks out of its window (it may be narrower: scale 1).
      expect(fit.drawn).toBeLessThanOrEqual(fit.room + 1);
    }
  });

  aesthetikTest('poster lines fill exactly their measure', async ({ page }) => {
    await page.goto(PAGE);
    await page.evaluate(() => document.fonts.ready);
    const lines = page.locator('[data-fit]');
    await expect(lines).toHaveCount(4);
    // The lines are measured once their faces are there (fitBoards.ts).
    await page.waitForTimeout(600);
    const off = await lines.evaluateAll((elements) =>
      elements.map((line) => {
        const element = line as HTMLElement;
        return Math.abs(element.offsetWidth - Number(element.dataset.fit));
      }),
    );
    for (const difference of off) expect(difference).toBeLessThanOrEqual(3);
  });

  aesthetikTest('the flour title is dusted, light specks on the slab', async ({ page }) => {
    await page.goto(PAGE);
    const titles = page.locator('canvas[data-flour-title]');
    await expect(titles).toHaveCount(2);
    for (const title of await titles.all()) {
      await title.scrollIntoViewIfNeeded();
      await expect
        .poll(async () =>
          title.evaluate((canvas: HTMLCanvasElement) => {
            const { data } = canvas
              .getContext('2d')!
              .getImageData(0, 0, canvas.width, canvas.height);
            let specks = 0;
            for (let index = 3; index < data.length; index += 4) if (data[index] > 100) specks += 1;
            return specks / (canvas.width * canvas.height);
          }),
        )
        .toBeGreaterThan(0.08);
    }
  });

  aesthetikTest('the dark field holds a hundred rods per yeast cell', async ({ page }) => {
    await page.goto(PAGE);
    const fields = page.locator('[data-proposal="N4-04"] .so__field');
    await expect(fields).toHaveCount(2);
    for (const field of await fields.all()) {
      const yeasts = await field.locator('g').count();
      // Counted in the drawing itself: one stroke ("M…L…") is one rod.
      const rods = await field
        .locator('.so__rods')
        .evaluate((path) => (path.getAttribute('d') ?? '').split('M').length - 1);
      expect(yeasts).toBeGreaterThan(0);
      expect(rods).toBe(yeasts * 100);
    }
  });

  aesthetikTest('nothing on the page moves', async ({ page }) => {
    await page.goto(PAGE);
    const running = await page.evaluate(
      () =>
        document
          .getAnimations()
          .filter((animation) => animation.effect?.getComputedTiming().iterations === Infinity)
          .filter((animation) => (animation.effect as KeyframeEffect).target?.closest('.ee'))
          .length,
    );
    expect(running).toBe(0);
  });
});
