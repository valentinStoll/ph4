import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';

// Night round, N2 "Grafiken" (docs/aesthetik/nacht/grafiken.md;
// src/aesthetik/nacht/grafiken/): four more stipple drawings with a film
// each, the starter with two endings. The page exists only in the aesthetics
// build (dist-aesthetik/).
const PAGE = `${basePath()}aesthetik/nacht/grafiken/`;
/** Proposal id → duration of its film in ms and its frame. */
const FILMS = {
  'N2-01a': { durationMs: 6500, frame: [400, 540] },
  'N2-01b': { durationMs: 8500, frame: [400, 540] },
  'N2-02': { durationMs: 7000, frame: [760, 460] },
  'N2-03': { durationMs: 7500, frame: [480, 572] },
  'N2-04': { durationMs: 5500, frame: [760, 600] },
};
const film = (id: string) => `[data-proposal="${id}"] [data-stipple-film]`;
const isReduced = (name: string) => name.endsWith('-reduced');

test.describe('normal build does not know the drawings test page', () => {
  test('no route', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'once is enough');
    expect(existsSync(join(PROJECT_ROOT, 'dist', 'aesthetik'))).toBe(false);
    const response = await page.goto(PAGE);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('drawings test page', () => {
  aesthetikTest('shows the four motifs, today beside them, and the questions', async ({ page }) => {
    await page.goto(PAGE);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Grafiken wie der Laib' }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    for (const id of Object.keys(FILMS)) {
      await expect(page.locator(film(id))).toHaveAttribute('role', 'img');
      await expect(page.locator(film(id))).toHaveAttribute('aria-label', /Gestippelt/);
    }
    // "Heute": the real jar of the starter page and the real head drawing of the flour page.
    await expect(page.locator('#starter [data-starter-jar]')).toHaveCount(1);
    await expect(page.locator('#sieb .grafiken__today svg').first()).toBeAttached();
    await expect(page.locator('#fragen li')).toHaveCount(8);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  aesthetikTest('each film file has its duration and frame and stays small', async ({ page }) => {
    await page.goto(PAGE);
    for (const [id, expected] of Object.entries(FILMS)) {
      const source = await page.locator(film(id)).getAttribute('data-film-src');
      const file = await page.evaluate(async (url) => {
        const buffer = await (await fetch(url!)).arrayBuffer();
        const ints = new Uint32Array(buffer, 0, 12);
        return {
          magic: ints[0],
          version: ints[1],
          dots: ints[2],
          durationMs: ints[6],
          frame: [ints[7], ints[8]],
          bytes: buffer.byteLength,
        };
      }, source);
      expect(file.magic).toBe(0x50495453);
      expect(file.version).toBe(2);
      expect(file.durationMs).toBe(expected.durationMs);
      expect(file.frame).toEqual(expected.frame);
      expect(file.dots).toBeGreaterThan(8000);
      // Smaller than the loaf of the home page (291 kB).
      expect(file.bytes).toBeLessThan(200_000);
    }
  });

  aesthetikTest('films play once in view, and again on a tap', async ({ page }, testInfo) => {
    aesthetikTest.skip(isReduced(testInfo.project.name), 'films run without reduced motion');
    aesthetikTest.setTimeout(150_000);
    await page.goto(PAGE);
    for (const id of Object.keys(FILMS)) {
      const target = page.locator(film(id));
      await target.scrollIntoViewIfNeeded();
      await expect(target).toHaveAttribute('data-film-state', 'done', { timeout: 20_000 });
      // It stays at its last frame: no loop.
      await page.waitForTimeout(400);
      await expect(target).toHaveAttribute('data-film-state', 'done');
      const inked = await target.locator('canvas').evaluate((canvas: HTMLCanvasElement) => {
        const { data } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height);
        let pixels = 0;
        for (let index = 3; index < data.length; index += 4) if (data[index] > 128) pixels += 1;
        return pixels / (canvas.width * canvas.height);
      });
      expect(inked).toBeGreaterThan(0.03);
      await target.click({ position: { x: 20, y: 20 } });
      await expect(target).toHaveAttribute('data-film-state', 'playing');
      await expect(target).toHaveAttribute('data-film-state', 'done', { timeout: 20_000 });
    }
    // The button plays every finished film again.
    await page.locator('[data-grafiken-again]').click();
    for (const id of Object.keys(FILMS)) {
      await expect(page.locator(film(id))).toHaveAttribute('data-film-state', 'playing');
    }
  });

  aesthetikTest('reduced motion shows the last frame as an image', async ({ page }, testInfo) => {
    aesthetikTest.skip(!isReduced(testInfo.project.name), 'only with reduced motion');
    await page.goto(PAGE);
    for (const id of Object.keys(FILMS)) {
      const target = page.locator(film(id));
      await target.scrollIntoViewIfNeeded();
      await expect(target.locator('canvas')).toBeHidden();
      await expect(target).toHaveCSS('background-image', /\.webp/);
      await expect(target).not.toHaveAttribute('data-film-state', /.+/);
    }
  });
});
