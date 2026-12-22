/**
 * Base-aware URL helpers. Every internal link goes through `withBase` so the
 * site works under a sub-path (PH4_BASE, e.g. GitHub Pages `/ph4/`).
 */

const BASE = import.meta.env.BASE_URL;

/** True when the last path segment looks like a file (`og/default.jpg`). */
function isFilePath(path: string): boolean {
  const lastSegment = path.split('/').pop() ?? '';
  return lastSegment.includes('.');
}

/**
 * Prefixes a site path with the configured base. Page paths always get a
 * trailing slash (trailingSlash: 'always'); file paths keep theirs as is.
 * Hash and query parts are preserved.
 */
export function withBase(path: string): string {
  const match = /^([^?#]*)(.*)$/.exec(path);
  const pathname = match?.[1] ?? '';
  const suffix = match?.[2] ?? '';
  const trimmedBase = BASE.replace(/\/+$/, '');
  const trimmedPath = pathname.replace(/^\/+/, '');
  let joined = `${trimmedBase}/${trimmedPath}`;
  if (!isFilePath(trimmedPath) && !joined.endsWith('/')) joined += '/';
  return joined + suffix;
}

/**
 * Absolute URL on the configured `site` origin, base-aware. Throws when
 * `site` is not set (astro.config.mjs always provides one).
 */
export function absoluteUrl(path: string, site: URL | undefined): string {
  if (!site) throw new Error('absoluteUrl: `site` is not configured in astro.config.mjs');
  return new URL(withBase(path), site).href;
}
