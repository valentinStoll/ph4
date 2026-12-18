// Recipe photos: frontmatter stores "/photos/<file>", astro:assets needs the
// imported ImageMetadata from src/assets/photos.
import type { ImageMetadata } from 'astro';

const PHOTO_PREFIX = /^\/photos\//;

/** File name of a frontmatter photo path ("/photos/oval.jpg" → "oval.jpg"). */
export function photoFileName(path: string): string {
  return path.replace(PHOTO_PREFIX, '');
}

const photoModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/photos/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

/** Resolves a frontmatter photo path ("/photos/oval.jpg") for astro:assets. */
export function resolvePhoto(path: string): ImageMetadata {
  const module = photoModules[`../assets/photos/${photoFileName(path)}`];
  if (!module) throw new Error(`Photo ${path} not found in src/assets/photos`);
  return module.default;
}

/**
 * A photo that may not exist yet (round 11, block 67: Valentin's portrait):
 * its ImageMetadata, or undefined so the page shows "foto folgt".
 */
export function findPhoto(fileName: string): ImageMetadata | undefined {
  return photoModules[`../assets/photos/${fileName}`]?.default;
}
