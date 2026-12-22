/**
 * N9-12 (Valentin, 2026-12-22: "Ja: … N9-12"): the title block for those who
 * read the page source or open the console. Plain ASCII, so every font keeps
 * the columns: sheet, stand, build date, commit, tool, where the source is.
 * Built at build time; BaseLayout puts it in a comment right after the
 * doctype, src/lib/consoleTitleBlock.ts prints that comment once.
 * Design: /aesthetik/nacht/details/ (N9-12).
 */
import { execFileSync } from 'node:child_process';
import { GITHUB_URL } from '../config';
import { BUILD_STAND } from './sheets';

/** Short hash of the commit the site was built from; a copy without git has none. */
function commitHash(): string {
  try {
    return execFileSync('git', ['rev-parse', '--short', 'HEAD'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

const COMMIT = commitHash() || 'ohne git gebaut';
const now = new Date();
const twoDigits = (value: number) => String(value).padStart(2, '0');
const BUILD_DATE = `${twoDigits(now.getUTCDate())}.${twoDigits(now.getUTCMonth() + 1)}.${now.getUTCFullYear()}`;

/** The block for one page: `sheet` as "BR-01 weizenbrot", "start" or the page title. */
export function sourceTitleBlock(sheet: string, stand = BUILD_STAND): string {
  const rows: [string, string][] = [
    ['blatt', sheet],
    ['stand', stand],
    ['gebaut', BUILD_DATE],
    ['code', COMMIT],
    // TODO(valentin): entwurf, working words of the test page.
    ['werkzeug', 'astro, statisch, ohne tracker'],
    ['quelltext', GITHUB_URL.replace('https://', '')],
  ];
  const labelWidth = Math.max(...rows.map(([label]) => label.length));
  const valueWidth = Math.max(...rows.map(([, value]) => value.length));
  const rule = `+${'-'.repeat(labelWidth + 2)}+${'-'.repeat(valueWidth + 2)}+`;
  return [
    `+${'-'.repeat(labelWidth + valueWidth + 5)}+`,
    `| ${'pH4'.padEnd(labelWidth + valueWidth + 3)} |`,
    rule,
    ...rows.map(
      ([label, value]) => `| ${label.padEnd(labelWidth)} | ${value.padEnd(valueWidth)} |`,
    ),
    rule,
  ].join('\n');
}
