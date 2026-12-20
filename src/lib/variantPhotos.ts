/**
 * Which loaf photo a recipe shows for a variant (round 7, block 47). One rule
 * for the recipe page (src/pages/rezepte/[slug].astro: hero and crumb frames)
 * and the flour finder (src/components/flour-finder/BreadList.astro: the
 * photo at a name), so the finder always shows the photo the recipe shows:
 *
 *   - a recipe whose variants carry their own photos (`variants[].photo`,
 *     `crumbPhoto`) shows per variant its own photo, or the "foto folgt"
 *     area for a variant without one;
 *   - any other recipe shows its recipe photo (`photos.loaf`) for every
 *     variant, with the small "foto folgt" tag (it will be replaced);
 *   - a recipe without photos shows the "foto folgt" area.
 */
import type { ImageMetadata } from 'astro';
import { resolvePhoto } from './photos';
import type { Recipe, RecipeVariant } from './recipes';

/** The variants carry their own loaf and crumb photos. */
export function hasPhotosPerVariant(recipe: Recipe): boolean {
  return recipe.variants.some((variant) => variant.photo || variant.crumbPhoto);
}

/** The recipe's photos stand in for every variant: shown with the "foto folgt" tag. */
export function hasPendingPhotos(recipe: Recipe): boolean {
  return !hasPhotosPerVariant(recipe) && recipe.photos !== undefined;
}

export interface VariantPhoto {
  /** Missing: the page shows the "foto folgt" area (PhotoPlaceholder). */
  image?: ImageMetadata;
  /** The recipe's photo stands in for this variant: shown with the "foto folgt" tag. */
  pending: boolean;
}

export function variantLoafPhoto(recipe: Recipe, variant: RecipeVariant): VariantPhoto {
  const path = hasPhotosPerVariant(recipe) ? variant.photo : recipe.photos?.loaf;
  return {
    image: path ? resolvePhoto(path) : undefined,
    pending: hasPendingPhotos(recipe),
  };
}
