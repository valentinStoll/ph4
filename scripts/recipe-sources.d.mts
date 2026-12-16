export const RECIPES_DIR: string;
export const DRAFTS_BUILD: boolean;
export interface RecipeSource {
  id: string;
  source: string;
  published: boolean;
}
export function readRecipeSources(): RecipeSource[];
export function builtRecipeIds(): string[];
