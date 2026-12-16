import { defineConfig } from '@playwright/test';
import { CHROMIUM_ARGS, ORIGIN } from './scripts/serve-dist.mjs';
import { VIEWPORTS } from './scripts/viewports.mjs';

// No webServer: the sandbox forbids binding ports. tests/fixtures.ts serves
// dist/ through request interception on the fake ORIGIN instead.
const { desktop, laptop, mobile, landscape } = VIEWPORTS;
const LANDSCAPE_SPEC = /landscape\.spec\.ts/;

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
    { name: 'desktop', use: desktop, testIgnore: LANDSCAPE_SPEC },
    { name: 'laptop', use: laptop, testIgnore: LANDSCAPE_SPEC },
    { name: 'mobile', use: mobile, testIgnore: LANDSCAPE_SPEC },
    // Phone landscape runs only its own spec (tests/landscape.spec.ts).
    { name: 'landscape', use: landscape, testMatch: LANDSCAPE_SPEC },
    {
      name: 'desktop-reduced',
      use: { ...desktop, contextOptions: { reducedMotion: 'reduce' } },
      testIgnore: LANDSCAPE_SPEC,
    },
    {
      name: 'laptop-reduced',
      use: { ...laptop, contextOptions: { reducedMotion: 'reduce' } },
      testIgnore: LANDSCAPE_SPEC,
    },
    {
      name: 'mobile-reduced',
      use: { ...mobile, contextOptions: { reducedMotion: 'reduce' } },
      testIgnore: LANDSCAPE_SPEC,
    },
  ],
});
