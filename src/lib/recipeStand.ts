/**
 * revision ("stand") date of a recipe (Schriftfeld, later the PDF signature): the
 * optional `updated` frontmatter date, else the last git commit date of the
 * recipe file, else the build date (uncommitted new file).
 */
import { execFileSync } from 'node:child_process';
import type { RecipeEntry } from './recipes';

function gitCommitDate(filePath: string): Date | undefined {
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

export function recipeRevisionDate(entry: RecipeEntry): Date {
  if (entry.data.updated) return entry.data.updated;
  return (entry.filePath && gitCommitDate(entry.filePath)) || new Date();
}

/** "MM/JJJJ", e.g. "12/2026" (UTC, so the stamp does not depend on the build machine's timezone). */
export function formatRevisionStamp(date: Date): string {
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  return `${month}/${date.getUTCFullYear()}`;
}

/** "MM/JJ", e.g. "12/26" (PDF signature). */
export function formatRevisionStampShort(date: Date): string {
  return `${formatRevisionStamp(date).slice(0, 3)}${String(date.getUTCFullYear()).slice(-2)}`;
}
