import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { builtRecipeIds } from '../scripts/recipe-sources.mjs';

// The raw notes are private input (CLAUDE.md): recipes may paraphrase them but
// never copy them. Fails if any run of RUN_LENGTH words from the notes appears
// in a recipe file or in the rendered text of the home, starter and recipe
// pages. The notes are git-ignored, so the tests skip where they are absent.
const NOTES = 'content/rohmaterial-aus-chat.md';
const RECIPES_DIR = 'src/content/recipes';
const RUN_LENGTH = 6;

const words = (text: string): string[] => text.toLowerCase().match(/[\p{L}\p{N}_]+/gu) ?? [];

function noteRuns(): Set<string> {
  const noteWords = words(readFileSync(NOTES, 'utf8'));
  const runs = new Set<string>();
  for (let i = 0; i + RUN_LENGTH <= noteWords.length; i++) {
    runs.add(noteWords.slice(i, i + RUN_LENGTH).join(' '));
  }
  return runs;
}

/** Word runs of `text` that also occur in the notes. */
function copiedRuns(text: string, runs: Set<string>): string[] {
  const textWords = words(text);
  const copied: string[] = [];
  for (let i = 0; i + RUN_LENGTH <= textWords.length; i++) {
    const run = textWords.slice(i, i + RUN_LENGTH).join(' ');
    if (runs.has(run)) copied.push(run);
  }
  return copied;
}

test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'text check, one project is enough');
  test.skip(!existsSync(NOTES), 'raw notes not present (git-ignored)');
});

test('recipes do not copy word runs from the private raw notes', () => {
  const runs = noteRuns();
  const copied: string[] = [];
  for (const file of readdirSync(RECIPES_DIR).filter((name) => name.endsWith('.md'))) {
    const source = readFileSync(join(RECIPES_DIR, file), 'utf8');
    copied.push(...copiedRuns(source, runs).map((run) => `${file}: "${run}"`));
  }
  expect(copied).toEqual([]);
});

// B-106: the source check misses runs that only form on the page, e.g. a FAQ
// question running on into its answer. This reads the rendered text of every
// element (hidden plans, variants and closed answers included), one text node
// after the other as the page reads.
const recipeSlugs = builtRecipeIds(); // round 6: only recipes in the build (no BR-08)
const PAGES = ['', 'starter/', ...recipeSlugs.map((slug) => `rezepte/${slug}/`)];

test('rendered home, starter and recipe pages do not copy the raw notes', async ({ page }) => {
  test.setTimeout(90_000);
  const runs = noteRuns();
  const copied: string[] = [];
  for (const path of PAGES) {
    await page.goto(`${basePath()}${path}`);
    const text = await page.evaluate(() => {
      const walker = document.createTreeWalker(document.querySelector('main') ?? document.body, 4);
      const parts: string[] = [];
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const parent = node.parentElement;
        if (parent?.closest('script, style, template')) continue;
        parts.push(node.textContent ?? '');
      }
      return parts.join(' ');
    });
    expect(words(text).length, path).toBeGreaterThan(50);
    copied.push(...copiedRuns(text, runs).map((run) => `/${path}: "${run}"`));
  }
  expect(copied).toEqual([]);
});
