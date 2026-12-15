import { test as base, expect, type BrowserContextOptions } from '@playwright/test';
import { SINGLE_PROCESS_CHROMIUM, serveDist } from '../scripts/serve-dist.mjs';

// Every test context gets dist/ served on the fake origin (see playwright.config.ts).

const sharedBrowserTest = base.extend({
  context: async ({ context }, use) => {
    await serveDist(context);
    await use(context);
  },
});

// In single-process mode the worker's shared browser dies as soon as a test
// closes its context, so every test launches and closes its own browser.
const ownBrowserTest = base.extend({
  context: async (
    {
      playwright,
      browserName,
      launchOptions,
      contextOptions,
      viewport,
      deviceScaleFactor,
      isMobile,
      hasTouch,
      userAgent,
      baseURL,
      locale,
      colorScheme,
      reducedMotion,
      forcedColors,
      javaScriptEnabled,
      timezoneId,
      screen,
      geolocation,
      permissions,
      offline,
      extraHTTPHeaders,
      ignoreHTTPSErrors,
      bypassCSP,
      acceptDownloads,
    },
    use,
  ) => {
    const browser = await playwright[browserName].launch(launchOptions);
    try {
      // Mirror Playwright's own context fixture: explicit options override
      // contextOptions only when they are set.
      const explicitOptions: BrowserContextOptions = {
        viewport,
        deviceScaleFactor,
        isMobile,
        hasTouch,
        userAgent,
        baseURL,
        locale,
        colorScheme,
        reducedMotion,
        forcedColors,
        javaScriptEnabled,
        timezoneId,
        screen,
        geolocation,
        permissions,
        offline,
        extraHTTPHeaders,
        ignoreHTTPSErrors,
        bypassCSP,
        acceptDownloads,
      };
      const definedOptions = Object.fromEntries(
        Object.entries(explicitOptions).filter(([, value]) => value !== undefined),
      );
      const context = await browser.newContext({ ...contextOptions, ...definedOptions });
      await serveDist(context);
      await use(context);
    } finally {
      await browser.close();
    }
  },
});

export const test = SINGLE_PROCESS_CHROMIUM ? ownBrowserTest : sharedBrowserTest;
export { expect };
