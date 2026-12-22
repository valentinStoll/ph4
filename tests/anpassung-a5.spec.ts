import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test, expect } from './fixtures';

// Valentin, 2026-12-22: "Alle Test-Schalter (?transition usw.) und die
// Testseiten unter /test/ vor dem Livegang ausbauen. Ganz wichtig."
// Checked on the production build (dist/), as the workflow uploads it.
const DIST = 'dist';

/** Every file under dir, recursively. */
function walk(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

/** The URL parameters the site reads on purpose: recipe state and the flour finder. */
const FEATURE_PARAMS = ['variante', 'plan', 'menge', 'mehl'];

test.describe('the production build carries no test pages and no test switches', () => {
  test.beforeEach(({}, testInfo) => {
    test.skip(testInfo.project.name !== 'desktop', 'file checks run once');
    test.skip(!existsSync(DIST), 'dist/ missing, run npm run build first');
  });

  test('no /test/ folder, and no page, sitemap or robots.txt names one', () => {
    expect(existsSync(join(DIST, 'test'))).toBe(false);
    const texts = walk(DIST).filter((file) => /\.(html|xml|txt)$/.test(file));
    expect(texts.length).toBeGreaterThan(10);
    const naming = texts.filter((file) =>
      /["'(\s]\/(?:[\w-]+\/)*test\//.test(readFileSync(file, 'utf8')),
    );
    expect(naming.map((file) => relative(DIST, file))).toEqual([]);
    expect(readFileSync(join(DIST, 'robots.txt'), 'utf8')).not.toContain('/test/');
  });

  test('no ?transition switch and no variant code of the page change', () => {
    const scripts = walk(DIST).filter((file) => /\.(js|html)$/.test(file));
    const withSwitch = scripts.filter((file) => {
      const text = readFileSync(file, 'utf8');
      return text.includes('ph4-transition') || /[?&]transition=/.test(text);
    });
    expect(withSwitch.map((file) => relative(DIST, file))).toEqual([]);
    expect(walk(DIST).filter((file) => /pageVariants/.test(file))).toEqual([]);
  });

  test('the scripts read only the feature parameters and keep nothing in localStorage', () => {
    const scripts = walk(DIST)
      .filter((file) => file.endsWith('.js'))
      .map((file) => [relative(DIST, file), readFileSync(file, 'utf8')] as const);
    // Only sessionStorage (recipe row, work-plan bookmark), as the privacy page says.
    expect(
      scripts.filter(([, text]) => text.includes('localStorage')).map(([file]) => file),
    ).toEqual([]);
    // Every literal `.get("<name>")` on a URLSearchParams is a feature parameter.
    const read = scripts.flatMap(([file, text]) =>
      text.includes('URLSearchParams')
        ? [...text.matchAll(/URLSearchParams\([^)]*\)\.get\(\s*["'`]([\w-]+)["'`]/g)].map(
            ([, name]) => `${file}: ${name}`,
          )
        : [],
    );
    for (const entry of read) expect(FEATURE_PARAMS, entry).toContain(entry.split(': ')[1]);
  });
});
