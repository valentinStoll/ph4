import { readFileSync, readdirSync } from 'node:fs';
import { test, expect } from './fixtures';
import { ORIGIN, basePath, discoverRoutes, fileForPathname } from '../scripts/serve-dist.mjs';

const routes = discoverRoutes();
const GOOGLE_FONT_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com'];

test('dist contains routes', () => {
  expect(routes.length).toBeGreaterThan(0);
});

for (const route of routes) {
  test(`route ${route} loads offline-clean`, async ({ page, context }) => {
    const externalRequests: string[] = [];
    // Anything not on the fake origin is aborted and recorded as a failure.
    await context.route(
      (url) => url.origin !== ORIGIN,
      async (route) => {
        externalRequests.push(route.request().url());
        await route.abort();
      },
    );
    // Overlaps with externalRequests, kept for a clearer failure message when
    // a page falls back to Google Fonts instead of the self-hosted files.
    const fontRequests: string[] = [];
    page.on('request', (request) => {
      const { hostname } = new URL(request.url());
      if (GOOGLE_FONT_HOSTS.includes(hostname)) fontRequests.push(request.url());
    });

    const response = await page.goto(route, { waitUntil: 'load' });
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await page.evaluate(() => document.fonts.ready);

    expect(fontRequests, 'requests to Google Fonts').toEqual([]);
    expect(externalRequests, 'requests outside the site').toEqual([]);
  });
}

test('directory path without trailing slash redirects to the slashed path', async ({ page }) => {
  const base = basePath();
  expect(fileForPathname(`${base}starter`)).toEqual({ redirect: `${base}starter/` });
  const redirectResponse = page.waitForResponse((response) =>
    response.url().endsWith(`${base}starter`),
  );
  // In the sandboxed single-process Chromium the redirected request bypasses
  // route interception and fails to resolve the fake origin, so the navigation
  // itself may reject; the 301 is what this test is about.
  await page.goto(`${base}starter`).catch(() => null);
  const response = await redirectResponse;
  expect(response.status()).toBe(301);
  expect(response.headers().location).toBe(`${ORIGIN}${base}starter/`);
});

// Anti-slop pass (task 5.1): flat design, no rounded cards, shadows or glows in the built CSS.
test.describe('built CSS stays flat', () => {
  const cssFiles = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory()
        ? cssFiles(`${dir}/${entry.name}`)
        : entry.name.endsWith('.css')
          ? [`${dir}/${entry.name}`]
          : [],
    );

  test('no box-shadow, text-shadow or drop-shadow', () => {
    const css = cssFiles('dist')
      .map((file) => readFileSync(file, 'utf8'))
      .join('\n');
    expect(css).not.toMatch(/box-shadow\s*:\s*(?!none)/);
    // Second authenticity round (Valentin, 2026-12-22: "F5a übernehmen"): the
    // only text-shadow is the blind emboss of the mark in the parts list, two
    // hard edges without blur (surfaces.css).
    const embossed = [...css.matchAll(/([^{}]+)\{[^{}]*text-shadow\s*:\s*(?!none)([^;}]+)/g)];
    for (const [, selector, shadow] of embossed) {
      expect(selector).toMatch(/parts-list__name:{1,2}after$/);
      // Each edge is "x y colour" or "x y 0 colour": no blur radius.
      for (const edge of shadow.split(/,(?![^(]*\))/)) {
        const lengths = edge
          .replace(/#[0-9a-f]+|rgba?\([^)]*\)/gi, '')
          .trim()
          .split(/\s+/);
        expect(lengths.length === 2 || (lengths.length === 3 && lengths[2] === '0')).toBe(true);
      }
    }
    // Round 7: the only drop-shadow is the logo emboss (Valentin's variant C)
    // on the home wordmark (the /test/logo/ variants are gone, Valentin 2026-12-22).
    const shadowSelectors = [...css.matchAll(/([^{}]+)\{[^{}]*drop-shadow\(/g)].map((m) => m[1]);
    for (const selector of shadowSelectors) expect(selector).toMatch(/home-wordmark/);
  });

  test('border-radius only as 50 % (circle) or from CSS variables', () => {
    const css = cssFiles('dist')
      .map((file) => readFileSync(file, 'utf8'))
      .join('\n');
    // Round 7, block 42: radii are concentric and set through variables,
    // never as fixed values.
    const radii = [...css.matchAll(/border-radius\s*:\s*([^;}]+)/g)].map((m) => m[1].trim());
    for (const radius of radii) expect(radius).toMatch(/^(0|50%|none|.*var\(--.*)$/);
  });
});

test('numbers and units are glued with a non-breaking space (BR-02 "+30–40 %")', () => {
  const html = readFileSync(`dist/rezepte/br-02-halbvollkornbrot/index.html`, 'utf8');
  expect(html).toContain('40 %');
  expect(html).not.toContain('40 %');
});
