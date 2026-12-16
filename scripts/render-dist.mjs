// Shared helper for the build scripts that render pages of the built site
// (scripts/build-pdfs.mjs, scripts/build-icons.mjs): one Chromium per page
// (a single-process browser dies with its context), dist/ served through
// request interception, fonts verified, and any failed same-origin request
// (status >= 400 or network error) turned into an error.
import { join } from 'node:path';
import { assertFontsLoaded } from './font-check.mjs';
import { PROJECT_ROOT } from './serve-dist.mjs';

process.env.PLAYWRIGHT_BROWSERS_PATH ??= join(PROJECT_ROOT, '.playwright-browsers');

const { chromium } = await import('@playwright/test');
const { CHROMIUM_ARGS, ORIGIN, basePath, serveDist } = await import('./serve-dist.mjs');

export { PROJECT_ROOT };
export const DIST = join(PROJECT_ROOT, 'dist');

/**
 * Opens `<base><path>` of the built site and runs `work({ page, context })`.
 * Throws when a same-origin request fails or answers >= 400, or when one of
 * `fonts` ({ font, family }[]) is not loaded.
 */
export async function withDistPage(
  { path, viewport, deviceScaleFactor = 1, fonts = [] },
  work,
) {
  const browser = await chromium.launch({ args: CHROMIUM_ARGS });
  try {
    const context = await browser.newContext({ baseURL: ORIGIN, viewport, deviceScaleFactor });
    await serveDist(context);
    const page = await context.newPage();
    const problems = [];
    const sameOrigin = (url) => url.startsWith(`${ORIGIN}/`);
    page.on('response', (response) => {
      if (sameOrigin(response.url()) && response.status() >= 400) {
        problems.push(`${response.status()} ${response.url()}`);
      }
    });
    page.on('requestfailed', (request) => {
      if (sameOrigin(request.url())) {
        problems.push(`failed ${request.url()} (${request.failure()?.errorText})`);
      }
    });
    const check = () => {
      if (problems.length > 0) throw new Error(`requests failed: ${problems.join('; ')}`);
    };
    await page.goto(`${basePath()}${path}`, { waitUntil: 'load' });
    await assertFontsLoaded(page, fonts);
    check();
    const result = await work({ page, context });
    check();
    return result;
  } finally {
    await browser.close();
  }
}

/** Prints the failures of one script and sets exit code 1. */
export function reportFailures(name, failures) {
  if (failures.length === 0) return;
  console.error(`${name} failed:\n  ${failures.join('\n  ')}`);
  process.exitCode = 1;
}
