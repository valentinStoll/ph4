// Typed access to the content collections (no rendering here).
import { getCollection, type CollectionEntry } from 'astro:content';
import { GENERAL_FAQ_TOPICS } from './faqTopics';

export type RecipeEntry = CollectionEntry<'recipes'>;
export type Recipe = RecipeEntry['data'];
export type RecipeVariant = Recipe['variants'][number];
export type Ingredient = RecipeVariant['ingredients'][number];
export type RecipePlan = Recipe['plans'][number];
export type RecipeStep = RecipePlan['steps'][number];
export type RecipeSchedule = RecipePlan['schedule'];
export type ScheduleSegment = RecipeSchedule['segments'][number];
export type ScheduleNote = RecipeSchedule['notes'][number];
export type GeneralFaqEntry = CollectionEntry<'generalFaq'>['data']['entries'][number];
export type FaqTag = NonNullable<GeneralFaqEntry['tag']>;
export type GeneralFaqTopic = GeneralFaqEntry['topic'];
export type FlourList = CollectionEntry<'flours'>['data'];
export type StarterEntry = CollectionEntry<'starter'>;
export type Starter = StarterEntry['data'];

/**
 * The preselected variant (Valentin, 2026-12-20): the first one of the toggle
 * bar. With one row that is the first variant; with the two-row toggle
 * (`variantAxes`, BR-02) the variant of the first option of every axis (the
 * schema makes sure it exists). Only a variant link (`?variante=…`) opens
 * another one.
 */
export function getDefaultVariant(recipe: Recipe): RecipeVariant {
  const axes = recipe.variantAxes;
  if (!axes) return recipe.variants[0];
  return (
    recipe.variants.find((variant) =>
      axes.every((axis) => variant.axes?.[axis.id] === axis.options[0]?.id),
    ) ?? recipe.variants[0]
  );
}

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
 * Unpublished recipes (`published: false`, round 6: only BR-08) are left out
 * everywhere: pages, lists, nav, sitemap, PDFs, og cards. PH4_SHOW_UNPUBLISHED=1
 * (env, at build or dev start) shows them for a preview, with an "entwurf" tag.
 */
export const SHOW_UNPUBLISHED = process.env.PH4_SHOW_UNPUBLISHED === '1';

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

/** The flour list (src/content/flours/flours.yaml) for the home section "Mehle". */
export async function getFlours(): Promise<FlourList> {
  const entries = await getCollection('flours');
  if (entries.length !== 1) {
    throw new Error(`Expected exactly one flour file, found ${entries.length}`);
  }
  return entries[0].data;
}

export interface LessonTopic {
  topic: GeneralFaqTopic;
  entries: GeneralFaqEntry[];
}

/**
 * Home page "Was ich gelernt habe": the general FAQ entries grouped by topic,
 * in GENERAL_FAQ_TOPICS order; topics without entries are left out.
 */
export function getLessonTopics(entries: GeneralFaqEntry[]): LessonTopic[] {
  return GENERAL_FAQ_TOPICS.map((topic) => ({
    topic,
    entries: entries.filter((entry) => entry.topic === topic),
  })).filter(({ entries: topicEntries }) => topicEntries.length > 0);
}
