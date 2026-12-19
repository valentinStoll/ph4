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

// Build-in of Valentin's decisions (einbau): the kept ideas move into the
// normal build one by one and their tests into the normal specs. What is left
// here are the prototypes of a round that is over; they no longer run and
// leave with the switch (einbau-10).
ideasTest.beforeEach(() => {
  ideasTest.skip(true, 'ideas round is over: prototypes are built in or removed (einbau)');
});

export { expect };
