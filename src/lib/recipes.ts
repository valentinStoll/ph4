// Typed access to the content collections (no rendering here).
import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';

export type RecipeEntry = CollectionEntry<'recipes'>;
export type Recipe = RecipeEntry['data'];
export type RecipeVariant = Recipe['variants'][number];
export type Ingredient = RecipeVariant['ingredients'][number];
export type RecipePlan = Recipe['plans'][number];
export type RecipeStep = RecipePlan['steps'][number];
export type RecipeSchedule = RecipePlan['schedule'];
export type ScheduleSegment = RecipeSchedule['segments'][number];
export type ScheduleNote = RecipeSchedule['notes'][number];
export type FaqEntry = Recipe['faq'][number];
export type StarterEntry = CollectionEntry<'starter'>;
export type Starter = StarterEntry['data'];

/** All recipes sorted by `order`; fails the build on duplicate codes. */
export async function getSortedRecipes(): Promise<RecipeEntry[]> {
  const entries = await getCollection('recipes');
  const codes = new Set<string>();
  for (const entry of entries) {
    if (codes.has(entry.data.code)) {
      throw new Error(`Duplicate recipe code ${entry.data.code} (${entry.id})`);
    }
    codes.add(entry.data.code);
  }
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** The single starter entry (ST-00). */
export async function getStarter(): Promise<StarterEntry> {
  const entries = await getCollection('starter');
  if (entries.length !== 1) {
    throw new Error(`Expected exactly one starter entry, found ${entries.length}`);
  }
  return entries[0];
}

const photoModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

/** Resolves a frontmatter photo path ("/photos/oval.jpg") for astro:assets. */
export function getRecipePhoto(path: string): ImageMetadata {
  const module = photoModules[`../assets/photos/${path.replace(/^\/photos\//, '')}`];
  if (!module) throw new Error(`Photo ${path} not found in src/assets/photos`);
  return module.default;
}
