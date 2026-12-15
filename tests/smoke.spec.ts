import { test, expect } from './fixtures';
import { ORIGIN, discoverRoutes } from '../scripts/serve-dist.mjs';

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
      async (request) => {
        externalRequests.push(request.request().url());
        await request.abort();
      },
    );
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
