import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test, expect } from '@playwright/test';
import { DRAFTS_BUILD, readRecipeSources } from '../scripts/recipe-sources.mjs';

// B-074 / round 6 block 29: unpublished recipes (BR-08) must not appear anywhere
// in the build, and every published recipe has a consistent overnight and
// same-day plan. File-system checks only (no browser). The dist check is
// skipped for a preview build with PH4_SHOW_UNPUBLISHED=1.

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
      // HTML, sitemap, robots, scripts and styles: slug, code and the title as
      // a link or heading text (the flour list may still name the bread, e.g.
      // "Baguette, Landbrot" as a use of T65).
      const needles = [recipe.id, code, `>${title}<`];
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

// Round 6 (urgent fix): the build has exactly the pages of BR-01 to BR-07, the
// home page lists and the nav links all seven, BR-08 Baguette is not built.
const ONLINE_RECIPES = [
  'br-01-weizenbrot',
  'br-02-halbvollkornbrot',
  'br-03-weizenroggenbrot',
  'br-04-saatenbrot',
  'br-05-sauerteig-toast',
  'br-06-focaccia',
  'br-07-ciabatta',
];

test.describe('BR-01 to BR-07 are online, BR-08 is not', () => {
  test.skip(DRAFTS_BUILD, 'preview build includes unpublished recipes on purpose');
  test.skip(!existsSync(DIST), 'dist/ missing, run npm run build first');

  test('dist has exactly the seven recipe pages', () => {
    const pages = readdirSync(join(DIST, 'rezepte'))
      .filter((name) => existsSync(join(DIST, 'rezepte', name, 'index.html')))
      .sort();
    expect(pages).toEqual(ONLINE_RECIPES);
    expect(existsSync(join(DIST, 'rezepte', 'br-08-baguette'))).toBe(false);
  });

  test('home list and nav link every online recipe, none links BR-08', () => {
    const home = readFileSync(join(DIST, 'index.html'), 'utf8');
    const rows = home.match(/class="recipe-row"/g) ?? [];
    expect(rows).toHaveLength(ONLINE_RECIPES.length);
    for (const id of ONLINE_RECIPES) {
      // Home row and the nav panel template (plus the no-JS nav list).
      const links = home.match(new RegExp(`href="[^"]*/rezepte/${id}/"`, 'g')) ?? [];
      expect(links.length, id).toBeGreaterThanOrEqual(3);
    }
    expect(home).not.toContain('br-08-baguette');
  });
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
      // Valentin's text pass (2026-12-22): the same-day plan also starts with the
      // starter out of the fridge, and a Quellstück or Kochstück made the evening
      // before may wait there; the dough itself never goes in.
      const AHEAD = /Starter aus dem Kühlschrank|am Vorabend/;
      expect(tagStepTexts.filter((text) => FRIDGE_TEXT.test(text) && !AHEAD.test(text))).toEqual(
        [],
      );
      // Both plans share the recipe's variants (one ingredient list per variant).
      expect(recipe.source.match(/^variants:/gm)).toHaveLength(1);
    });
  }

  test('every recipe is flagged published, BR-01 to BR-07 without a draft flag', () => {
    for (const recipe of recipes) {
      expect(recipe.source, recipe.id).toMatch(/^published: (true|false)$/m);
    }
    expect(published.map((recipe) => field(recipe.source, 'code'))).toEqual([
      'BR-01',
      'BR-02',
      'BR-03',
      'BR-04',
      'BR-05',
      'BR-06',
      'BR-07',
    ]);
    for (const recipe of published) {
      expect(recipe.source, recipe.id).not.toMatch(/^draft:/m);
    }
    expect(unpublished.map((recipe) => recipe.id)).toEqual(['br-08-baguette']);
  });
});

// Go-live (docs/livegang.md): no "TODO" text reaches a reader. Placeholders keep
// their TODO(valentin) in the source only; HTML comments, scripts and styles do
// not show.
test.describe('no TODO text is visible in the build', () => {
  test.skip(!existsSync(DIST), 'dist/ missing, run npm run build first');

  test('public HTML pages and PDF sheets show no TODO', () => {
    const hits = walk(DIST)
      .filter((file) => file.endsWith('.html'))
      .flatMap((file) => {
        const shown = readFileSync(file, 'utf8')
          .replace(/<!--[\s\S]*?-->/g, '')
          .replace(/<script[\s\S]*?<\/script>/g, '')
          .replace(/<style[\s\S]*?<\/style>/g, '');
        return shown.includes('TODO') ? [relative(DIST, file)] : [];
      });
    expect(hits).toEqual([]);
  });
});
