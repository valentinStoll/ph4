// Single source of truth for the test/screenshot viewports (SPEC: desktop
// 1280, mobile 390, laptop 1512×860 = 14" MacBook default scaling minus
// browser chrome, the above-the-fold target). Used by playwright.config.ts
// and scripts/shoot.mjs.
import { devices } from '@playwright/test';

export const VIEWPORTS = {
  desktop: {
    userAgent: devices['Desktop Chrome'].userAgent,
    viewport: { width: 1280, height: 800 },
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
  },
  laptop: {
    userAgent: devices['Desktop Chrome'].userAgent,
    viewport: { width: 1512, height: 860 },
    deviceScaleFactor: 1,
    isMobile: false,
    hasTouch: false,
  },
  mobile: {
    // A mobile Chromium UA, so the site never sees a desktop UA on mobile.
    userAgent: devices['Pixel 7'].userAgent,
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  },
  // Phone turned sideways: short touch viewport, must get the mobile layout.
  landscape: {
    userAgent: devices['Pixel 7'].userAgent,
    viewport: { width: 844, height: 390 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
  },
};
