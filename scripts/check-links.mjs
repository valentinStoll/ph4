// Static link and head check of a built dist folder. No browser, no network.
// - every internal href/src/srcset/poster/og:image and CSS url() resolves to a file in dist;
// - every #anchor (same page or other page) matches an id on the target page;
// - every page (except /pdf/, /og/, /test/) has favicon, apple-touch-icon,
//   og:image and twitter:image; with --site set, the image URLs must be absolute
//   on that origin; og images are 1200x630 as declared;
// - external links are listed (not fetched).
// Usage: node scripts/check-links.mjs [distDir] [--base /ph4/] [--site https://host]
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import sharp from 'sharp';

const args = process.argv.slice(2);
const flag = (name) => {
  const index = args.indexOf(name);
  return index >= 0 ? args.splice(index, 2)[1] : undefined;
};
const base = flag('--base') ?? '/';
const site = flag('--site');
const distDir = resolve(args[0] ?? 'dist');

const htmlFiles = [];
const cssFiles = [];
(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) walk(path);
    else if (entry.name.endsWith('.html')) htmlFiles.push(path);
    else if (entry.name.endsWith('.css')) cssFiles.push(path);
  }
})(distDir);

/** URL path of a dist file ("/ph4/mehl/" for mehl/index.html). */
function pagePath(file) {
  const rel = relative(distDir, file).split(sep).join('/');
  return base + rel.replace(/index\.html$/, '');
}

/** Dist file for a site path, or null. Mirrors GitHub Pages (dir → index.html). */
function fileFor(pathname) {
  let path;
  try {
    path = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (!path.startsWith(base)) return null;
  const target = resolve(distDir, '.' + path.slice(base.length - 1));
  if (!target.startsWith(distDir)) return null;
  if (existsSync(target) && statSync(target).isFile()) return target;
  const index = join(target, 'index.html');
  return existsSync(index) ? index : null;
}

const idsByFile = new Map();
function idsOf(file) {
  if (!idsByFile.has(file)) {
    const html = readFileSync(file, 'utf8');
    idsByFile.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1])));
  }
  return idsByFile.get(file);
}

const decode = (value) =>
  value
    .replace(/&amp;/g, '&')
    .replace(/&#38;/g, '&')
    .replace(/&quot;/g, '"');

const broken = [];
const unusedPaintRefs = new Set();
const external = new Map();
let internalCount = 0;
let anchorCount = 0;

function checkUrl(raw, fromFile, kind) {
  const value = decode(raw.trim());
  if (!value || /^(mailto:|tel:|data:|javascript:|blob:)/.test(value)) return;
  if (value.includes('${') || value.includes('{{')) return;
  const pageUrl = new URL(pagePath(fromFile), 'http://site.test');
  let url;
  try {
    url = new URL(value, pageUrl);
  } catch {
    broken.push({ from: pagePath(fromFile), kind, value, why: 'unparsable' });
    return;
  }
  const siteOrigin = site ? new URL(site).origin : null;
  if (url.origin !== 'http://site.test' && url.origin !== siteOrigin) {
    const list = external.get(url.href) ?? new Set();
    list.add(pagePath(fromFile));
    external.set(url.href, list);
    return;
  }
  internalCount += 1;
  const target =
    url.pathname === pageUrl.pathname && !value.startsWith('/') ? fromFile : fileFor(url.pathname);
  if (!target) {
    broken.push({ from: pagePath(fromFile), kind, value, why: 'missing file' });
    return;
  }
  if (url.hash && url.hash.length > 1 && target.endsWith('.html')) {
    anchorCount += 1;
    const id = decodeURIComponent(url.hash.slice(1));
    if (!idsOf(target).has(id))
      broken.push({ from: pagePath(fromFile), kind, value, why: `no id "${id}" on target` });
  }
}

const isPublicPage = (path) => !/\/(pdf|og|test)\//.test(path);
const headProblems = [];
const ogImages = new Map();

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  // Inline scripts and templates stay in: links in <template> are real once cloned.
  const scan = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '');
  for (const match of scan.matchAll(/\s(href|src|poster|data-src|data-href)="([^"]*)"/g))
    checkUrl(match[2], file, match[1]);
  for (const match of scan.matchAll(/\ssrcset="([^"]*)"/g))
    for (const part of match[1].split(',')) checkUrl(part.trim().split(/\s+/)[0], file, 'srcset');
  // url(#id) in a stylesheet is an SVG paint server; shared CSS may name one the
  // page does not use, so a missing id there is only a warning.
  for (const match of scan.matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
    if (!match[2].startsWith('#')) checkUrl(match[2], file, 'style url()');
    else if (!idsOf(file).has(match[2].slice(1)))
      unusedPaintRefs.add(`${pagePath(file)} ${match[2]}`);
  }
  for (const match of scan.matchAll(
    /<meta\s+(?:property|name)="(og:image|twitter:image)"\s+content="([^"]*)"/g,
  )) {
    checkUrl(match[2], file, match[1]);
  }

  const path = pagePath(file);
  if (!isPublicPage(path)) continue;
  const head = html.slice(0, html.indexOf('</head>'));
  const need = {
    'icon (ico)': /rel="icon"[^>]*favicon\.ico/,
    'icon (svg)': /rel="icon"[^>]*favicon\.svg/,
    'apple-touch-icon': /rel="apple-touch-icon"/,
    'og:image': /property="og:image"/,
    'twitter:image': /name="twitter:image"/,
    'og:title': /property="og:title"/,
    'og:description': /property="og:description"/,
    'meta description': /name="description"/,
  };
  for (const [label, pattern] of Object.entries(need))
    if (!pattern.test(head)) headProblems.push({ page: path, problem: `missing ${label}` });
  const og = head.match(/property="og:image" content="([^"]*)"/)?.[1];
  const twitter = head.match(/name="twitter:image" content="([^"]*)"/)?.[1];
  if (og) {
    if (site && !og.startsWith(new URL(site).origin + base))
      headProblems.push({ page: path, problem: `og:image not absolute on site: ${og}` });
    if (!site && !/^https?:/.test(og))
      headProblems.push({ page: path, problem: `og:image is relative (${og}); PH4_SITE not set` });
    if (twitter !== og)
      headProblems.push({ page: path, problem: `twitter:image differs: ${twitter}` });
    ogImages.set(og, [...(ogImages.get(og) ?? []), path]);
  }
  if (!/rel="manifest"/.test(head))
    headProblems.push({ page: path, problem: 'no web manifest (optional)' });
  if (site && !/rel="canonical"/.test(head) && !/name="robots" content="noindex"/.test(head))
    headProblems.push({ page: path, problem: 'no canonical' });
}

for (const file of cssFiles)
  for (const match of readFileSync(file, 'utf8').matchAll(/url\((['"]?)([^'")]+)\1\)/g)) {
    // CSS url() is relative to the stylesheet.
    const value = match[2];
    if (value.startsWith('data:') || value.startsWith('#')) continue;
    internalCount += 1;
    const url = new URL(value, new URL(pagePath(file), 'http://site.test'));
    if (!fileFor(url.pathname))
      broken.push({ from: pagePath(file), kind: 'css url()', value, why: 'missing file' });
  }

const ogSizes = [];
for (const [url, pages] of ogImages) {
  const file = fileFor(new URL(url, site ?? 'http://site.test').pathname);
  if (!file) {
    headProblems.push({ page: pages.join(' '), problem: `og image missing: ${url}` });
    continue;
  }
  const meta = await sharp(file).metadata();
  const bytes = statSync(file).size;
  ogSizes.push({
    url,
    width: meta.width,
    height: meta.height,
    kb: Math.round(bytes / 1024),
    pages: pages.length,
  });
  if (meta.width !== 1200 || meta.height !== 630)
    headProblems.push({
      page: pages.join(' '),
      problem: `og image is ${meta.width}x${meta.height}, declared 1200x630`,
    });
}

const uniqueBroken = [
  ...new Map(broken.map((item) => [`${item.from} ${item.value}`, item])).values(),
];
console.log(
  JSON.stringify(
    {
      distDir,
      base,
      site: site ?? null,
      htmlFiles: htmlFiles.length,
      internalChecked: internalCount,
      anchorsChecked: anchorCount,
      broken: uniqueBroken,
      unusedPaintRefs: [...unusedPaintRefs],
      external: [...external].map(([href, pages]) => ({
        href,
        pages: [...pages].length,
        example: [...pages][0],
      })),
      headProblems,
      ogImages: ogSizes,
    },
    null,
    2,
  ),
);
process.exitCode = uniqueBroken.length ? 1 : 0;
