/**
 * The sheets of the site in the order of the menu (ST-00, MH-00, BR-01 …),
 * each with its code, title, address and "stand" (MM/JJJJ). The title block
 * at the foot of every page (Footer.astro, Z-05) and the source title block
 * (BaseLayout.astro, N9-12) read it. Nothing here is new text: code, title
 * and stand are the ones the hang tags already show.
 */
import { execFileSync } from 'node:child_process';
import { FLOUR_PAGE } from '../content/site';
import { getStarter, getVisibleRecipes } from './recipes';
import { formatRevisionStamp, recipeRevisionDate } from './recipeStand';
import { withBase } from './url';

export interface SiteSheet {
  code: string;
  title: string;
  href: string;
  /** "MM/JJJJ" of its last change. */
  stand: string;
}

/** Date of the last commit that touched a file; undefined without git or for a new file. */
function lastCommitDate(filePath: string | undefined): Date | undefined {
  if (!filePath) return undefined;
  try {
    const output = execFileSync('git', ['log', '-1', '--format=%cI', '--', filePath], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return output ? new Date(output) : undefined;
  } catch {
    return undefined;
  }
}

/** "MM/JJJJ" of this build: the stand of pages that have no date of their own. */
export const BUILD_STAND = formatRevisionStamp(new Date());

let cached: Promise<SiteSheet[]> | undefined;

/** All sheets, once per build. */
export function getSiteSheets(): Promise<SiteSheet[]> {
  cached ??= (async () => {
    const starter = await getStarter();
    const recipes = await getVisibleRecipes();
    return [
      {
        code: starter.data.code,
        title: starter.data.title,
        href: withBase('/starter/'),
        stand: formatRevisionStamp(lastCommitDate(starter.filePath) ?? new Date()),
      },
      {
        code: FLOUR_PAGE.code,
        title: FLOUR_PAGE.title,
        href: withBase('/mehl/'),
        stand: BUILD_STAND,
      },
      ...recipes.map((entry) => ({
        code: entry.data.code,
        title: entry.data.title,
        href: withBase(`/rezepte/${entry.id}/`),
        stand: formatRevisionStamp(recipeRevisionDate(entry)),
      })),
    ];
  })();
  return cached;
}

const trimSlashes = (path: string) => path.replace(/\/+$/, '');

/** The sheet at a site path (base included), if the path is one. */
export function sheetAt(sheets: SiteSheet[], pathname: string): SiteSheet | undefined {
  return sheets.find((sheet) => trimSlashes(sheet.href) === trimSlashes(pathname));
}

/** True for the home page path (base included). */
export const isHomePath = (pathname: string): boolean =>
  trimSlashes(pathname) === trimSlashes(withBase('/'));
