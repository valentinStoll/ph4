import { test, expect } from './fixtures';
import { ORIGIN, basePath, discoverRoutes, fileForPathname } from '../scripts/serve-dist.mjs';

const routes = discoverRoutes({ includeTest: true });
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
  expect(fileForPathname(`${base}test/assets`)).toEqual({ redirect: `${base}test/assets/` });
  const redirectResponse = page.waitForResponse((response) =>
    response.url().endsWith(`${base}test/assets`),
  );
  // In the sandboxed single-process Chromium the redirected request bypasses
  // route interception and fails to resolve the fake origin, so the navigation
  // itself may reject; the 301 is what this test is about.
  await page.goto(`${base}test/assets`).catch(() => null);
  const response = await redirectResponse;
  expect(response.status()).toBe(301);
  expect(response.headers().location).toBe(`${ORIGIN}${base}test/assets/`);
});
