/**
 * Dev server only (round 12, block 70): fresh images after a photo changes.
 *
 * In `astro dev` an image URL is built from the file name, its original size
 * and the requested size, with no content hash, and Astro serves it with
 * `Cache-Control: public, max-age=31536000`. When Valentin replaces a photo
 * under the same name and size (weizenbrot-krume-quadrat.jpg, rounds 7 to 10),
 * the URL stays the same and the browser keeps showing the old picture for a
 * year. `no-cache` makes it ask the dev server every time. The built site is
 * not affected: its file names carry a content hash.
 */
import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!import.meta.env.DEV || !context.url.pathname.endsWith('/_image')) return response;
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', 'no-cache');
  return new Response(response.body, { status: response.status, headers });
});
