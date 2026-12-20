/**
 * The loaf photo of one variant of a recipe, by the rule of the recipe page
 * (src/pages/rezepte/[slug].astro, "Photos", round 7, block 47), so the photo
 * at a name in the flour finder is always the one the recipe shows:
 *
 *   - a recipe whose variants carry their own photos shows per variant its
 *     `photo`, or the "foto folgt" area for a variant without one;
 *   - any other recipe shows its recipe photo (`photos.loaf`) for every
 *     variant, with the small "foto folgt" tag (it will be replaced);
 *   - a recipe without photos shows the "foto folgt" area.
 *
 * Both read the same fields of the same content entry; a photo added to a
 * variant shows here and there at once.
 */
import type { ImageMetadata } from 'astro';
import { resolvePhoto } from '../../../lib/photos';
import type { Recipe, RecipeVariant } from '../../../lib/recipes';

export interface VariantPhoto {
  /** Missing: the page shows the "foto folgt" area (PhotoPlaceholder). */
  image?: ImageMetadata;
  /** The recipe's photo stands in for this variant: shown with the "foto folgt" tag. */
  pending: boolean;
}

export function variantLoafPhoto(recipe: Recipe, variant: RecipeVariant): VariantPhoto {
  const photosPerVariant = recipe.variants.some((other) => other.photo || other.crumbPhoto);
  const path = photosPerVariant ? variant.photo : recipe.photos?.loaf;
  return {
    image: path ? resolvePhoto(path) : undefined,
    pending: !photosPerVariant && recipe.photos !== undefined,
  };
}
