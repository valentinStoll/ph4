import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test as base, expect } from './fixtures';
import { PROJECT_ROOT, serveDist } from '../scripts/serve-dist.mjs';
import { IDEAS_DIST } from '../scripts/ideas-integration.mjs';

// Ideas round: tests of the prototypes run against the ideas build
// (`npm run build:ideen`, dist-ideen/) instead of dist/. Without that folder
// they are skipped, so the normal `npm run test:visual` does not depend on it.
export const ideasBuilt = existsSync(join(PROJECT_ROOT, IDEAS_DIST, 'index.html'));

/** Like the `test` of ./fixtures, but the fake origin serves dist-ideen/ (the later route wins). */
export const ideasTest = base.extend({
  context: async ({ context }, use) => {
    if (ideasBuilt) await serveDist(context, { distDir: IDEAS_DIST });
    await use(context);
  },
});

ideasTest.beforeEach(() => {
  ideasTest.skip(!ideasBuilt, 'dist-ideen/ is missing: run "npm run build:ideen" first');
});

export { expect };
