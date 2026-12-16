import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test, expect } from '@playwright/test';
import { DRAFTS_BUILD, readRecipeSources } from '../scripts/recipe-sources.mjs';

// B-074: unpublished recipes must not appear anywhere in the production build,
// when PH4_ONLY_PUBLISHED=1, and every published recipe has a consistent
// overnight and same-day plan. File-system checks only (no browser). The dist
// check is skipped for the default build, which includes unpublished recipes.

const DIST = 'dist';
const recipes = readRecipeSources();
const unpublished = recipes.filter((recipe) => !recipe.published);
const published = recipes.filter((recipe) => recipe.published);

/** Frontmatter lines of one recipe that carry the given key. */
const field = (source: string, key: string) =>
  source.match(new RegExp(`^${key}: (.+)$`, 'm'))?.[1].replace(/^"|"$/g, '') ?? '';

function walk(directory: string): string[] {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const TEXT_FILE = /\.(html|xml|txt|js|css|json|svg|webmanifest)$/;

test.describe('unpublished recipes stay out of the production build', () => {
  test.skip(DRAFTS_BUILD, 'drafts build includes unpublished recipes on purpose');
  test.skip(!existsSync(DIST), 'dist/ missing, run npm run build first');

  test('there is something to check', () => {
    expect(published.length).toBeGreaterThan(0);
    expect(unpublished.length).toBeGreaterThan(0);
  });

  for (const recipe of unpublished) {
    const code = field(recipe.source, 'code');
    const title = field(recipe.source, 'title');

    test(`${recipe.id}: no file, route, pdf, og image, nav or text mentions it`, () => {
      const files = walk(DIST);
      // Routes, PDFs, previews and OG images carry the slug in their path.
      const byPath = files.filter((file) => relative(DIST, file).includes(recipe.id));
      expect(byPath).toEqual([]);
      // HTML, sitemap, robots, scripts and styles: slug, code and title.
      const needles = [recipe.id, code, title];
      const hits = files
        .filter((file) => TEXT_FILE.test(file))
        .flatMap((file) => {
          const text = readFileSync(file, 'utf8');
          return needles
            .filter((needle) => text.includes(needle))
            .map((needle) => `${file}: ${needle}`);
        });
      expect(hits).toEqual([]);
    });
  }
});

const FRIDGE_TEXT = /kühlschrank|\bkühlen\b|gefrierfach/i;

/** Plan blocks of a recipe source: `{ id, block }` split at "  - id:" lines inside `plans:`. */
function planBlocks(source: string) {
  const plans = source.slice(source.indexOf('\nplans:'), source.indexOf('\nfaq:'));
  return plans
    .split(/^ {2}- id: /m)
    .slice(1)
    .map((block) => ({ id: block.split('\n')[0].trim(), block }));
}

test.describe('published recipes have both plans', () => {
  test('there are published recipes', () => {
    expect(published.length).toBeGreaterThan(0);
  });

  for (const recipe of published) {
    test(`${recipe.id}: nacht and tag plans, same-day plan without fridge`, () => {
      const plans = planBlocks(recipe.source);
      expect(plans.map((plan) => plan.id).sort()).toEqual(['nacht', 'tag']);
      const nacht = plans.find((plan) => plan.id === 'nacht')!.block;
      const tag = plans.find((plan) => plan.id === 'tag')!.block;
      // Overnight: the dough rests in the fridge. Same day: no fridge segment or step.
      expect(nacht).toContain('kind: fridge');
      expect(tag).not.toContain('kind: fridge');
      const tagStepTexts = [...tag.matchAll(/text: "([^"]*)"/g)].map((match) => match[1]);
      expect(tagStepTexts.length).toBeGreaterThan(0);
      expect(tagStepTexts.filter((text) => FRIDGE_TEXT.test(text))).toEqual([]);
      // Both plans share the recipe's variants (one ingredient list per variant).
      expect(recipe.source.match(/^variants:/gm)).toHaveLength(1);
      // Photos are required for a published recipe.
      expect(recipe.source).toMatch(
        /^photos: \{ loaf: \/photos\/[\w.-]+, crumb: \/photos\/[\w.-]+ \}$/m,
      );
    });
  }

  test('every recipe is flagged draft and published', () => {
    for (const recipe of recipes) {
      expect(recipe.source, recipe.id).toMatch(/^draft: (true|false)$/m);
      expect(recipe.source, recipe.id).toMatch(/^published: (true|false)$/m);
    }
  });
});
