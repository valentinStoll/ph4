import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test as base, expect } from './fixtures';
import { PROJECT_ROOT, serveDist } from '../scripts/serve-dist.mjs';
import { AESTHETIK_DIST } from '../scripts/aesthetik-integration.mjs';

// Aesthetics round: tests of the variants run against the aesthetics build
// (`npm run build:aesthetik`, dist-aesthetik/) instead of dist/. Without that
// folder they are skipped, so the normal `npm run test:visual` does not depend on it.
export const aesthetikBuilt = existsSync(join(PROJECT_ROOT, AESTHETIK_DIST, 'index.html'));

/**
 * Like the `test` of ./fixtures, but the fake origin serves dist-aesthetik/ (the later route wins).
 * The skip is an auto fixture, not a top-level beforeEach: a hook registered at module load
 * attaches only to the first test file that imports this module in a worker.
 */
export const aesthetikTest = base.extend<{ requireAesthetikBuild: void }>({
  requireAesthetikBuild: [
    async ({}, use, testInfo) => {
      testInfo.skip(
        !aesthetikBuilt,
        'dist-aesthetik/ is missing: run "npm run build" and then "npm run build:aesthetik" first',
      );
      await use();
    },
    { auto: true },
  ],
  context: async ({ context }, use) => {
    if (aesthetikBuilt) await serveDist(context, { distDir: AESTHETIK_DIST });
    await use(context);
  },
});

export { expect };
