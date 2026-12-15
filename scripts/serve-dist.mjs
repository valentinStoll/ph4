// Serves the built site from dist/ to a Playwright browser context through
// request interception on a fake origin. The sandbox forbids binding local
// ports, so no HTTP server is involved. Shared by tests/ and scripts/.
import { existsSync, readdirSync, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ORIGIN = 'http://ph4.test';

// The macOS sandbox denies Chromium's Mach port rendezvous (bootstrap_check_in),
// so the multi-process browser aborts at launch; single-process mode works.
// A single-process browser dies once a context is closed, so callers must
// launch a fresh browser per context when SINGLE_PROCESS_CHROMIUM is true.
export const SINGLE_PROCESS_CHROMIUM = process.platform === 'darwin';
export const CHROMIUM_ARGS = SINGLE_PROCESS_CHROMIUM ? ['--single-process'] : [];

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

const CONTENT_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
};

/** Base path from PH4_BASE, normalised to start and end with "/". */
export function basePath() {
  const raw = process.env.PH4_BASE ?? '/';
  const trimmed = raw.replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

function resolveDistDir(distDir) {
  return resolve(PROJECT_ROOT, distDir);
}

function isFile(path) {
  return existsSync(path) && statSync(path).isFile();
}

/** Maps a URL pathname to a file inside dist, or null when missing. */
export function fileForPathname(pathname, distDir = 'dist') {
  const root = resolveDistDir(distDir);
  const base = basePath();
  let path = decodeURIComponent(pathname);
  if (base !== '/') {
    if (path === base.slice(0, -1)) path = '/';
    else if (path.startsWith(base)) path = path.slice(base.length - 1);
    else return null;
  }
  const target = resolve(root, '.' + path);
  if (target !== root && !target.startsWith(root + sep)) return null;
  if (path.endsWith('/')) {
    const index = join(target, 'index.html');
    return isFile(index) ? index : null;
  }
  if (isFile(target)) return target;
  const index = join(target, 'index.html');
  return isFile(index) ? index : null;
}

function contentTypeFor(file) {
  return CONTENT_TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream';
}

/**
 * Installs a route on the given Playwright BrowserContext that fulfils every
 * request to `origin` from `distDir`. Unknown paths get dist/404.html (404).
 */
export async function serveDist(context, { distDir = 'dist', origin = ORIGIN } = {}) {
  const root = resolveDistDir(distDir);
  if (!existsSync(root)) {
    throw new Error(`serveDist: ${root} does not exist; run "npm run build" first.`);
  }
  const notFoundPage = join(root, '404.html');
  await context.route(`${origin}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());
    const file = fileForPathname(pathname, distDir);
    if (file) {
      await route.fulfill({ status: 200, path: file, contentType: contentTypeFor(file) });
    } else if (isFile(notFoundPage)) {
      await route.fulfill({ status: 404, path: notFoundPage, contentType: CONTENT_TYPES['.html'] });
    } else {
      await route.fulfill({ status: 404, contentType: 'text/plain', body: 'Not found' });
    }
  });
}

/**
 * Lists routes (with base prefix and trailing slash) for every index.html in
 * dist. Routes under /test/ are skipped unless includeTest is set.
 */
export function discoverRoutes({ distDir = 'dist', includeTest = false } = {}) {
  const root = resolveDistDir(distDir);
  const routes = [];
  const walk = (dir, rel) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) walk(join(dir, entry.name), `${rel}${entry.name}/`);
      else if (entry.name === 'index.html') routes.push(rel);
    }
  };
  if (existsSync(root)) walk(root, '/');
  const base = basePath();
  return routes
    .filter((route) => includeTest || !route.startsWith('/test/'))
    .sort()
    .map((route) => base + route.slice(1));
}

/** File-name slug for a route: "/" → "home", "/rezepte/br-01/" → "rezepte-br-01". */
export function routeSlug(route) {
  const base = basePath();
  const path = route.startsWith(base) ? route.slice(base.length) : route.replace(/^\//, '');
  const slug = path.replace(/\/+$/, '').replace(/\//g, '-');
  return slug || 'home';
}
