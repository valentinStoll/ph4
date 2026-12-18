// Recipe source files for scripts and tests: which recipes the build is
// expected to contain. Mirrors getVisibleRecipes() (src/lib/recipes.ts):
// unpublished recipes are built only with PH4_SHOW_UNPUBLISHED=1.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PROJECT_ROOT } from './serve-dist.mjs';

export const RECIPES_DIR = join(PROJECT_ROOT, 'src/content/recipes');

/** True when the build under test includes unpublished recipes. */
export const DRAFTS_BUILD = process.env.PH4_SHOW_UNPUBLISHED === '1';

/** All recipe files: `{ id, source, published }` (id = file name = URL slug). */
export function readRecipeSources() {
  return readdirSync(RECIPES_DIR)
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => {
      const source = readFileSync(join(RECIPES_DIR, file), 'utf8');
      return {
        id: file.replace(/\.md$/, ''),
        source,
        published: /^published: true$/m.test(source),
      };
    });
}

/** Ids of the recipes the dist under test contains. */
export function builtRecipeIds() {
  return readRecipeSources()
    .filter((recipe) => recipe.published || DRAFTS_BUILD)
    .map((recipe) => recipe.id);
}
