import type { APIRoute } from 'astro';
import { withBase } from '../lib/url';

// robots.txt (B-051): allow all except the internal /test/ pages (also stripped from the deploy artifact); point to the sitemap only when the real site is known
// (PH4_SITE set), so local builds never advertise the astro.config.mjs fallback.
export const GET: APIRoute = () => {
  const lines = ['User-agent: *', 'Allow: /', `Disallow: ${withBase('/test/')}`];
  if (process.env.PH4_SITE) {
    lines.push(
      '',
      `Sitemap: ${new URL(withBase('/sitemap-index.xml'), process.env.PH4_SITE).href}`,
    );
  }
  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
