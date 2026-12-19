// Astro integration of the ideas round (docs/ideen/koordination.md).
//
// Normal build (`npm run build`): a Vite plugin replaces every `.astro` file
// under src/ideas/ with the empty src/lib/IdeaOff.astro, so no idea markup,
// CSS or JS reaches dist/, and the gallery route does not exist.
//
// `astro dev` and the ideas build (`npm run build:ideen`, PH4_IDEEN=1, output
// dist-ideen/): the gallery /ideen/ is injected and the check videos from
// .shots/ideen/20-check/videos/ are served under /ideen-videos/ (dev: a
// middleware; ideas build: copied into dist-ideen/). The ideas build renders
// no PDFs, previews or icons of its own; it takes them from dist/.
import { cpSync, createReadStream, existsSync, readdirSync, statSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const IDEAS_DIR = join(ROOT, 'src', 'ideas') + sep;
const IDEA_OFF = join(ROOT, 'src', 'lib', 'IdeaOff.astro');

/** Output folder of the ideas build (git-ignored). */
export const IDEAS_DIST = 'dist-ideen';
/** Where agent 20 puts the videos: `<number><version>-<1512|390>.webm`, e.g. `3b-1512.webm`. */
export const VIDEO_DIR = join('.shots', 'ideen', '20-check', 'videos');
/** URL folder of the videos in dev and in the ideas build. */
export const VIDEO_ROUTE = 'ideen-videos';
const VIDEO_NAME = /^[a-z0-9-]+\.webm$/i;

/** True for the ideas build; `astro dev` always has the ideas. */
export const ideasBuild = () => process.env.PH4_IDEEN === '1';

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

function ideasOffPlugin() {
  return {
    name: 'ph4-ideas-off',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (!importer || !source.endsWith('.astro') || !source.includes('ideas/')) return null;
      const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
      return resolved?.id.startsWith(IDEAS_DIR) ? IDEA_OFF : null;
    },
  };
}

/** Dev server: answers `<base>ideen-videos/<name>.webm` from VIDEO_DIR, with byte ranges. */
function videoMiddleware(base) {
  const prefix = `${base.endsWith('/') ? base : `${base}/`}${VIDEO_ROUTE}/`;
  return (request, response, next) => {
    const pathname = (request.url ?? '').split('?')[0];
    if (!pathname.startsWith(prefix)) return next();
    const name = pathname.slice(prefix.length);
    const file = join(ROOT, VIDEO_DIR, name);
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

/** Ideas build: PDFs, previews, link previews and icons come from the normal build. */
function copyGeneratedAssets(outDir, logger) {
  const dist = join(ROOT, 'dist');
  if (!existsSync(dist)) {
    logger.warn('dist/ is missing: run "npm run build" first, then PDFs and icons are copied.');
    return;
  }
  const copyMatching = (folder, pattern) => {
    const from = join(dist, folder);
    if (!existsSync(from)) return;
    for (const name of readdirSync(from)) {
      if (pattern.test(name)) cpSync(join(from, name), join(outDir, folder, name));
    }
  };
  copyMatching('pdf', /\.(pdf|webp)$/);
  copyMatching('og', /\.png$/);
  copyMatching('', /^(favicon\.ico|favicon\.svg|apple-touch-icon\.png|icon-512\.png)$/);
}

export default function ideas() {
  let base = '/';
  return {
    name: 'ph4-ideas',
    hooks: {
      'astro:config:setup': ({ command, config, injectRoute, updateConfig }) => {
        base = config.base;
        if (command === 'dev' || ideasBuild()) {
          injectRoute({ pattern: '/ideen', entrypoint: './src/ideas/gallery/IdeenPage.astro' });
        } else {
          updateConfig({ vite: { plugins: [ideasOffPlugin()] } });
        }
      },
      'astro:server:setup': ({ server }) => {
        server.middlewares.use(videoMiddleware(base));
      },
      'astro:build:done': ({ dir, logger }) => {
        if (!ideasBuild()) return;
        const outDir = fileURLToPath(dir);
        copyGeneratedAssets(outDir, logger);
        const videos = listVideos();
        for (const name of videos) {
          cpSync(join(ROOT, VIDEO_DIR, name), join(outDir, VIDEO_ROUTE, name));
        }
        logger.info(`ideas build: ${videos.length} video(s) copied`);
      },
    },
  };
}
