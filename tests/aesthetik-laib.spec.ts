import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Loaf variants on /aesthetik/laib/ (docs/laib-plan.md, "Varianten";
// src/aesthetik/laib/): the loaf of the site beside V-A. Valentin chose V-B
// (2026-12-22: "Ich nehme V-B, so wie er jetzt ist. Er ersetzt den echten
// Laib."), so the site's loaf is V-B and only V-A is left as a variant. The
// page exists only in the aesthetics build (dist-aesthetik/).
const PAGE = `${basePath()}aesthetik/laib/`;
const VARIANTS = ['a'];
const SITE_LOAF = '[data-laib="heute"] [data-oven-spring-loaf]';
const variantLoaf = (id: string) => `[data-laib="${id}"] [data-loaf-variant]`;

test.describe('normal build does not know the loaf variants', () => {
  test('no route and no file', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file check, once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('loaf variants', () => {
  aesthetikTest('the page shows the loaf of the site (V-B) and V-A', async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.getByRole('heading', { level: 1, name: 'Laib, Varianten' })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    await expect(page.locator(SITE_LOAF)).toHaveCount(1);
    for (const id of VARIANTS) {
      const loaf = page.locator(variantLoaf(id));
      await expect(loaf).toHaveAttribute('role', 'img');
      await expect(loaf).toHaveAttribute('aria-label', /Variante/);
    }
    await expect(page.locator('.laib__still-list img')).toHaveCount(2);
  });

  aesthetikTest('V-A and the site loaf are 7 s bakes with an uneven rise', async ({ page }) => {
    await page.goto(PAGE);
    for (const loafSelector of [...VARIANTS.map(variantLoaf), SITE_LOAF]) {
      const source = await page.locator(loafSelector).getAttribute('data-loaf-src');
      const file = await page.evaluate(async (url) => {
        const buffer = await (await fetch(url!)).arrayBuffer();
        const ints = new Uint32Array(buffer, 0, 14);
        const floats = new Float32Array(buffer, 14 * 4, 6);
        // The last column is the rise lag of every dot but the board.
        const rising = ints[2] - ints[3];
        const lags = new Uint8Array(buffer, buffer.byteLength - Math.ceil(rising / 4) * 4, rising);
        return {
          version: ints[1],
          durationMs: ints[6],
          frame: [ints[7], ints[8]],
          riseWarp: floats[5],
          earliest: Math.min(...lags),
          latest: Math.max(...lags),
        };
      }, source);
      expect(file.version).toBe(3);
      expect(file.durationMs).toBe(7000);
      expect(file.frame).toEqual([900, 581]);
      expect(file.riseWarp).toBeGreaterThan(0.1);
      // One side is ahead: the dots do not share one clock.
      expect(file.earliest).toBeLessThan(40);
      expect(file.latest).toBeGreaterThan(200);
    }
  });

  aesthetikTest('variants bake once in view, and again on a tap', async ({ page }, testInfo) => {
    aesthetikTest.skip(
      testInfo.project.name.endsWith('-reduced'),
      'animation runs without reduced motion',
    );
    aesthetikTest.setTimeout(90_000);
    await page.goto(PAGE);
    for (const id of VARIANTS) {
      const loaf = page.locator(variantLoaf(id));
      await loaf.scrollIntoViewIfNeeded();
      await expect(loaf).toHaveAttribute('data-loaf-state', 'baked', { timeout: 15_000 });
      // It stays baked: no loop.
      await page.waitForTimeout(400);
      await expect(loaf).toHaveAttribute('data-loaf-state', 'baked');
      await loaf.click({ position: { x: 20, y: 20 } });
      await expect(loaf).toHaveAttribute('data-loaf-state', 'baking');
      await expect(loaf).toHaveAttribute('data-loaf-state', 'baked', { timeout: 15_000 });
    }
    // The button bakes every baked loaf again.
    await page.locator('[data-laib-again]').click();
    for (const id of VARIANTS) {
      await expect(page.locator(variantLoaf(id))).toHaveAttribute('data-loaf-state', 'baking');
    }
  });

  aesthetikTest(
    'reduced motion: only the final frames, nothing loaded or drawn',
    async ({ page }, testInfo) => {
      aesthetikTest.skip(
        !testInfo.project.name.endsWith('-reduced'),
        'reduced-motion projects only',
      );
      const dotRequests: string[] = [];
      page.on('request', (request) => {
        if (/loaf-(a|oven-spring)\.[^/]*bin/.test(request.url())) dotRequests.push(request.url());
      });
      await page.goto(PAGE);
      for (const id of VARIANTS) {
        const loaf = page.locator(variantLoaf(id));
        await loaf.scrollIntoViewIfNeeded();
        await expect(loaf).toHaveCSS('background-image', new RegExp(`loaf-${id}\\.[^/]*webp`));
        await expect(loaf.locator('canvas')).toBeHidden();
        await expect(loaf).not.toHaveAttribute('data-loaf-state');
      }
      await page.waitForTimeout(600);
      expect(dotRequests).toEqual([]);
    },
  );
});
