// Typed access to the content collections (no rendering here).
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
export type FaqTag = FaqEntry['tag'];
export type GeneralFaqEntry = CollectionEntry<'generalFaq'>['data']['entries'][number];
export type GeneralFaqTag = GeneralFaqEntry['tag'];
export type FlourList = CollectionEntry<'flours'>['data'];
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

/**
 * Until launch, unpublished recipes (`published: false`) are shown in dev and
 * production, with an "entwurf" tag. PH4_ONLY_PUBLISHED=1 (env, at build or dev
 * start) drops them everywhere: pages, lists, nav, sitemap, PDFs, og cards.
 */
export const SHOW_UNPUBLISHED = process.env.PH4_ONLY_PUBLISHED !== '1';

/**
 * Recipes that are listed and routed: every page, nav, list, sitemap, PDF and
 * og card derives from this. Use it instead of getSortedRecipes().
 */
export async function getVisibleRecipes(): Promise<RecipeEntry[]> {
  const recipes = await getSortedRecipes();
  return SHOW_UNPUBLISHED ? recipes : recipes.filter(({ data }) => data.published);
}

/** The single starter entry (ST-00). */
export async function getStarter(): Promise<StarterEntry> {
  const entries = await getCollection('starter');
  if (entries.length !== 1) {
    throw new Error(`Expected exactly one starter entry, found ${entries.length}`);
  }
  return entries[0];
}

/** General questions (src/content/faq/general.md), shown once on the home page. */
export async function getGeneralFaq(): Promise<GeneralFaqEntry[]> {
  const entries = await getCollection('generalFaq');
  if (entries.length !== 1) {
    throw new Error(`Expected exactly one general FAQ file, found ${entries.length}`);
  }
  return entries[0].data.entries;
}

/** The flour list (src/content/flours/flours.yaml) for the general FAQ. */
export async function getFlours(): Promise<FlourList> {
  const entries = await getCollection('flours');
  if (entries.length !== 1) {
    throw new Error(`Expected exactly one flour file, found ${entries.length}`);
  }
  return entries[0].data;
}

export interface LessonGroup {
  tag: GeneralFaqTag;
  entries: GeneralFaqEntry[];
}

/** "Was ich gelernt habe" tags: two columns, then "erste schritte" below them. */
const LESSON_COLUMN_TAGS: GeneralFaqTag[] = ['ging schief', 'abkürzung'];
const LESSON_BELOW_TAG: GeneralFaqTag = 'erste schritte';

const groupByTag = (entries: GeneralFaqEntry[], tag: GeneralFaqTag): LessonGroup => ({
  tag,
  entries: entries.filter((entry) => entry.tag === tag),
});

/** Home page "Was ich gelernt habe": the general FAQ entries grouped per tag. */
export function getLessonGroups(entries: GeneralFaqEntry[]): {
  columns: LessonGroup[];
  below: LessonGroup;
} {
  return {
    columns: LESSON_COLUMN_TAGS.map((tag) => groupByTag(entries, tag)),
    below: groupByTag(entries, LESSON_BELOW_TAG),
  };
}
