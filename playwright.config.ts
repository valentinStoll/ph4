import { defineConfig, devices } from '@playwright/test';
import { CHROMIUM_ARGS, ORIGIN } from './scripts/serve-dist.mjs';

// No webServer: the sandbox forbids binding ports. tests/fixtures.ts serves
// dist/ through request interception on the fake ORIGIN instead.
const desktop = {
  ...devices['Desktop Chrome'],
  viewport: { width: 1280, height: 800 },
};
const mobile = {
  ...devices['Desktop Chrome'],
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
};

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: ORIGIN,
    browserName: 'chromium',
    launchOptions: { args: CHROMIUM_ARGS },
  },
  projects: [
    { name: 'desktop', use: desktop },
    { name: 'mobile', use: mobile },
    {
      name: 'desktop-reduced',
      use: { ...desktop, contextOptions: { reducedMotion: 'reduce' } },
    },
    {
      name: 'mobile-reduced',
      use: { ...mobile, contextOptions: { reducedMotion: 'reduce' } },
    },
  ],
});
