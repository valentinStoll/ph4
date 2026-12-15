import { defineConfig } from '@playwright/test';
import { CHROMIUM_ARGS, ORIGIN } from './scripts/serve-dist.mjs';
import { VIEWPORTS } from './scripts/viewports.mjs';

// No webServer: the sandbox forbids binding ports. tests/fixtures.ts serves
// dist/ through request interception on the fake ORIGIN instead.
const { desktop, laptop, mobile } = VIEWPORTS;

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
    { name: 'laptop', use: laptop },
    { name: 'mobile', use: mobile },
    {
      name: 'desktop-reduced',
      use: { ...desktop, contextOptions: { reducedMotion: 'reduce' } },
    },
    {
      name: 'laptop-reduced',
      use: { ...laptop, contextOptions: { reducedMotion: 'reduce' } },
    },
    {
      name: 'mobile-reduced',
      use: { ...mobile, contextOptions: { reducedMotion: 'reduce' } },
    },
  ],
});
