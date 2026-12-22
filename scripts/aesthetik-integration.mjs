// Astro integration of the aesthetics round (docs/aesthetik/koordination.md).
//
// Normal build (`npm run build`): a Vite plugin replaces every `.astro` file
// under src/aesthetik/ with the empty src/lib/AesthetikOff.astro, so no
// variant markup, CSS or JS reaches dist/, and the gallery route does not
// exist.
//
// `astro dev` and the aesthetics build (`npm run build:aesthetik`,
// PH4_AESTHETIK=1, output dist-aesthetik/): the gallery /aesthetik/, the
// authenticity test pages /aesthetik/echtheit/ and /aesthetik/echtheit-2/ and
// the loaf variants /aesthetik/laib/ and the night round /aesthetik/nacht/
// (index plus one route per folder src/aesthetik/nacht/<slug>/Page.astro) are injected and the check videos from .shots/aesthetik/28-check/videos/ are
// served under /aesthetik-videos/ (dev: a middleware; aesthetics build:
// copied into dist-aesthetik/). The aesthetics build renders no PDFs,
// previews or icons of its own; it takes them from dist/.
import { cpSync, createReadStream, existsSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const AESTHETIK_DIR = join(ROOT, 'src', 'aesthetik') + sep;
const AESTHETIK_OFF = join(ROOT, 'src', 'lib', 'AesthetikOff.astro');

/** Output folder of the aesthetics build (git-ignored). */
export const AESTHETIK_DIST = 'dist-aesthetik';
/**
 * Where agent 28 puts the videos: `<number><version>-<1512|390>.webm` for a
 * proposal (e.g. `22a-1512.webm`), `thema-<n>-<1512|390>.webm` for a theme.
 */
export const VIDEO_DIR = join('.shots', 'aesthetik', '28-check', 'videos');
/** URL folder of the videos in dev and in the aesthetics build. */
export const VIDEO_ROUTE = 'aesthetik-videos';
const VIDEO_NAME = /^[a-z0-9-]+\.webm$/i;

/** Night round (progress.md, "Zusatzauftrag für die Nacht"): one folder per test page. */
const NIGHT_DIR = join(ROOT, 'src', 'aesthetik', 'nacht');
const NIGHT_SLUG = /^[a-z0-9-]+$/;

/** Slugs of the night-round folders that have a Page.astro. */
export function listNightPages() {
  if (!existsSync(NIGHT_DIR)) return [];
  return readdirSync(NIGHT_DIR)
    .filter((name) => NIGHT_SLUG.test(name) && existsSync(join(NIGHT_DIR, name, 'Page.astro')))
    .sort();
}

/** True for the aesthetics build; `astro dev` always has the variants. */
export const aesthetikBuild = () => process.env.PH4_AESTHETIK === '1';

/** File names of the videos that exist right now. */
export function listVideos() {
  // From the working directory (npm runs the builds in the repo root): the
  // gallery page imports this file too, and bundled into the prerender chunk
  // `import.meta.url` no longer points into scripts/.
  const dir = join(process.cwd(), VIDEO_DIR);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => VIDEO_NAME.test(name))
    .sort();
}

function aesthetikOffPlugin() {
  return {
    name: 'ph4-aesthetik-off',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (!importer || !source.endsWith('.astro') || !source.includes('aesthetik/')) return null;
      const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
      return resolved?.id.startsWith(AESTHETIK_DIR) ? AESTHETIK_OFF : null;
    },
  };
}

/** Dev server: answers `<base>aesthetik-videos/<name>.webm` from VIDEO_DIR, with byte ranges. */
function videoMiddleware(base) {
  const prefix = `${base.endsWith('/') ? base : `${base}/`}${VIDEO_ROUTE}/`;
  return (request, response, next) => {
    const pathname = (request.url ?? '').split('?')[0];
    if (!pathname.startsWith(prefix)) return next();
    const name = pathname.slice(prefix.length);
    const file = join(process.cwd(), VIDEO_DIR, name);
    if (!VIDEO_NAME.test(name) || !existsSync(file)) {
      response.statusCode = 404;
      response.end('Not found');
      return;
    }
    const { size } = statSync(file);
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? '');
    const start = range && range[1] ? Number(range[1]) : 0;
    const end = range && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    response.setHeader('Content-Type', 'video/webm');
    response.setHeader('Accept-Ranges', 'bytes');
    response.setHeader('Cache-Control', 'no-cache');
    if (range && start <= end) {
      response.statusCode = 206;
      response.setHeader('Content-Range', `bytes ${start}-${end}/${size}`);
    }
    response.setHeader('Content-Length', String(end - start + 1));
    createReadStream(file, { start, end }).pipe(response);
  };
}

/** Aesthetics build: PDFs, previews, link previews and icons come from the normal build. */
function copyGeneratedAssets(outDir, logger) {
  const dist = join(process.cwd(), 'dist');
  if (!existsSync(dist)) {
    logger.warn('dist/ is missing: run "npm run build" first, then PDFs and icons are copied.');
    return 0;
  }
  let copied = 0;
  const copyMatching = (folder, pattern) => {
    const from = join(dist, folder);
    if (!existsSync(from)) return;
    for (const name of readdirSync(from)) {
      if (!pattern.test(name)) continue;
      cpSync(join(from, name), join(outDir, folder, name));
      copied++;
    }
  };
  copyMatching('pdf', /\.(pdf|webp)$/);
  copyMatching('og', /\.(png|jpg)$/);
  copyMatching('', /^(favicon\.ico|favicon\.svg|apple-touch-icon\.png|icon-512\.png)$/);
  return copied;
}

export default function aesthetik() {
  let base = '/';
  return {
    name: 'ph4-aesthetik',
    hooks: {
      'astro:config:setup': ({ command, config, injectRoute, updateConfig }) => {
        base = config.base;
        if (command === 'dev' || aesthetikBuild()) {
          injectRoute({
            pattern: '/aesthetik',
            entrypoint: './src/aesthetik/gallery/AesthetikPage.astro',
          });
          // Authenticity test page (docs/aesthetik/31-echtheit.md): before/after pairs, nothing on the site.
          injectRoute({
            pattern: '/aesthetik/echtheit',
            entrypoint: './src/aesthetik/echtheit/EchtheitPage.astro',
          });
          // Second authenticity round (docs/aesthetik/echtheit-2.md): material, print, drawing style, light.
          injectRoute({
            pattern: '/aesthetik/echtheit-2',
            entrypoint: './src/aesthetik/echtheit-2/Echtheit2Page.astro',
          });
          // Loaf variants (docs/laib-plan.md, "Varianten"): the loaf of the site beside V-A and V-B.
          injectRoute({
            pattern: '/aesthetik/laib',
            entrypoint: './src/aesthetik/laib/LaibPage.astro',
          });
          // Night round: index page and every folder src/aesthetik/nacht/<slug>/Page.astro.
          injectRoute({
            pattern: '/aesthetik/nacht',
            entrypoint: './src/aesthetik/nacht/NachtIndex.astro',
          });
          for (const slug of listNightPages()) {
            injectRoute({
              pattern: `/aesthetik/nacht/${slug}`,
              entrypoint: `./src/aesthetik/nacht/${slug}/Page.astro`,
            });
          }
        } else {
          updateConfig({ vite: { plugins: [aesthetikOffPlugin()] } });
        }
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use(videoMiddleware(base));
      },
      'astro:build:done': ({ dir, logger }) => {
        if (!aesthetikBuild()) return;
        const outDir = fileURLToPath(dir);
        const assets = copyGeneratedAssets(outDir, logger);
        const videos = listVideos();
        for (const name of videos) {
          cpSync(join(process.cwd(), VIDEO_DIR, name), join(outDir, VIDEO_ROUTE, name));
        }
        logger.info(
          `aesthetics build: ${assets} generated file(s) and ${videos.length} video(s) copied`,
        );
      },
    },
  };
}
