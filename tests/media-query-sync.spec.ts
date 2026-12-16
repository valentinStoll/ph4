import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from '@playwright/test';
import {
  MOBILE_QUERY,
  REDUCED_MOTION_QUERY,
  SHORT_TOUCH_LANDSCAPE_QUERY,
} from '../src/lib/pageInit';

// File-only: the mobile and landscape conditions are hand-copied into every
// stylesheet (CSS cannot import a TS constant). This guards against drift.

/** Intentionally broader copy: hit areas that touch tablets get too (PartsList, Footer). */
const TOUCH_HIT_AREA_QUERY = '(max-width: 767px), (pointer: coarse)';
const ALLOWED = [MOBILE_QUERY, SHORT_TOUCH_LANDSCAPE_QUERY, TOUCH_HIT_AREA_QUERY];
const SOURCE_FILE = /\.(css|astro|ts)$/;

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'file-only check, runs once');
});

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return SOURCE_FILE.test(entry.name) ? [path] : [];
  });
}

const normalize = (condition: string) => condition.replace(/\s+/g, ' ').trim();

/** Conditions of every `@media` rule that deals with the mobile or short-touch breakpoints. */
function mobileMediaConditions(source: string): string[] {
  return [...source.matchAll(/@media\s+([^{]+)\{/g)]
    .map((match) => normalize(match[1]))
    .filter(
      (condition) =>
        condition.includes('max-width: 767px') ||
        condition.includes('(pointer: coarse) and (max-height: 500px)'),
    );
}

test('every mobile and landscape @media copy equals the shared constant', () => {
  const offenders: string[] = [];
  let found = 0;
  for (const file of sourceFiles('src')) {
    for (const condition of mobileMediaConditions(readFileSync(file, 'utf8'))) {
      found += 1;
      if (!ALLOWED.includes(condition)) offenders.push(`${file}: @media ${condition}`);
    }
  }
  expect(found).toBeGreaterThan(20);
  expect(offenders).toEqual([]);
});

test('the inline reveal script uses the inverted REDUCED_MOTION_QUERY', () => {
  const layout = readFileSync('src/layouts/BaseLayout.astro', 'utf8');
  const inverted = REDUCED_MOTION_QUERY.replace(': reduce)', ': no-preference)');
  expect(inverted).not.toBe(REDUCED_MOTION_QUERY);
  expect(layout).toContain(`window.matchMedia('${inverted}')`);
  expect(layout).toContain('inline copy of');
});
