import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { MIN_TAP_TARGET } from './helpers';

/** The no-JS fallback list is collapsed to (almost) nothing / expanded to a real list (px). */
const COLLAPSED_MAX_PX = 2;
const EXPANDED_MIN_PX = 40;

/** Every built HTML page. */
function builtPages(dir = 'dist'): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return builtPages(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

test.describe('built output (B-049, B-051)', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file checks run once');
  });

  // axe 4.x no longer reports duplicate ids, so check the markup directly.
  test('no page has a duplicate id', () => {
    for (const file of builtPages()) {
      const ids = [...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(
        (match) => match[1],
      );
      const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
      expect(duplicates, file).toEqual([]);
    }
  });

  test('robots.txt allows all and names the sitemap only with a real site', () => {
    const robots = readFileSync('dist/robots.txt', 'utf8');
    expect(robots).toContain('User-agent: *');
    // The /test/ pages are gone (Valentin, 2026-12-22: "Testseiten unter /test/ vor dem
    // Livegang ausbauen"), so robots.txt names no Disallow.
    expect(robots).not.toContain('Disallow');
    if (process.env.PH4_SITE) expect(robots).toMatch(/^Sitemap: https?:\/\/.+sitemap-index\.xml$/m);
    else expect(robots).not.toContain('example.org');
  });
});

test.describe('without JS (B-050)', () => {
  test.use({ javaScriptEnabled: false });

  test('the "rezepte +" toggle reveals the fallback links on hover', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'one viewport is enough');
    await page.goto('/rezepte/br-01-weizenbrot/');
    const fallback = page.locator('.morph-nav-fallback');
    expect((await fallback.boundingBox())?.height ?? 0).toBeLessThan(COLLAPSED_MAX_PX);
    await page.locator('[data-morph-nav-toggle]').hover();
    await expect(fallback.getByRole('link', { name: 'Weizenbrot' })).toBeVisible();
    expect((await fallback.boundingBox())?.height ?? 0).toBeGreaterThan(EXPANDED_MIN_PX);
    // B-058: touch-sized hit areas.
    const heights = await fallback
      .locator('a')
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
    for (const height of heights) expect(height).toBeGreaterThanOrEqual(MIN_TAP_TARGET);
  });
});
