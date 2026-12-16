import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from '@playwright/test';

// The raw notes are private input (CLAUDE.md): recipes may paraphrase them but
// never copy them. Fails if any run of RUN_LENGTH words from the notes appears in
// a recipe file. The notes are git-ignored, so the test skips where they are absent.
const NOTES = 'content/rohmaterial-aus-chat.md';
const RECIPES_DIR = 'src/content/recipes';
const RUN_LENGTH = 6;

const words = (text: string): string[] => text.toLowerCase().match(/[\p{L}\p{N}_]+/gu) ?? [];

test('recipes do not copy word runs from the private raw notes', ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop', 'file check, one project is enough');
  test.skip(!existsSync(NOTES), 'raw notes not present (git-ignored)');
  const noteWords = words(readFileSync(NOTES, 'utf8'));
  const noteRuns = new Set<string>();
  for (let i = 0; i + RUN_LENGTH <= noteWords.length; i++) {
    noteRuns.add(noteWords.slice(i, i + RUN_LENGTH).join(' '));
  }
  const copied: string[] = [];
  for (const file of readdirSync(RECIPES_DIR).filter((name) => name.endsWith('.md'))) {
    const recipeWords = words(readFileSync(join(RECIPES_DIR, file), 'utf8'));
    for (let i = 0; i + RUN_LENGTH <= recipeWords.length; i++) {
      const run = recipeWords.slice(i, i + RUN_LENGTH).join(' ');
      if (noteRuns.has(run)) copied.push(`${file}: "${run}"`);
    }
  }
  expect(copied).toEqual([]);
});
