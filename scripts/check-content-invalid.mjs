// Proves that invalid recipe and FAQ frontmatter fails the build (task 1.2;
// FAQ since FQ1). For each case: copy the recipes (or the FAQ) into a temp
// folder, break one rule in br-01 (or general.md), point the loader at it via
// PH4_CONTENT_DIR (or PH4_FAQ_DIR) and expect `astro build` to fail with a
// schema error. Build output goes to the temp folder; dist/ stays untouched.
// Usage: node scripts/check-content-invalid.mjs
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
// Where each kind of case breaks its rule, and the variable that points the loader there.
const TARGETS = {
  recipe: { dir: 'src/content/recipes', file: 'br-01-weizenbrot.md', env: 'PH4_CONTENT_DIR' },
  faq: { dir: 'src/content/faq', file: 'general.md', env: 'PH4_FAQ_DIR' },
};

// Each case breaks one rule in its target (default: recipe) and names a
// fragment the error must contain.
const CASES = [
  { name: 'invalid code', find: /^code: BR-01$/m, replace: 'code: X1', expect: 'code' },
  {
    name: 'overlapping schedule segments',
    find: '{ from: 16, to: 16.75, kind: dough',
    replace: '{ from: 15, to: 16.75, kind: dough',
    expect: 'must not overlap',
  },
  {
    // YAML flow trap (B-026): the comma ends an unquoted value, leaving "1–1".
    name: 'unquoted duration with a comma',
    // Valentin's text pass (2026-12-22): BR-01 has no "1–1,5 h" any more.
    find: 'duration: "1–2 h" }',
    replace: 'duration: 1–2,5 h }',
    expect: 'duration must look like',
  },
  {
    name: 'missing published flag (B-074)',
    find: /^published: true$/m,
    replace: '',
    expect: 'published',
  },
  // The tag scheme of the FAQ: four kinds, every question has one (Valentin,
  // 2026-12-23; the old "abkürzung" is "tipp" now).
  {
    name: 'FAQ: unknown tag',
    target: 'faq',
    find: 'tag: faustregel',
    replace: 'tag: abkürzung',
    expect: 'tag',
  },
  {
    name: 'FAQ: question without a tag',
    target: 'faq',
    find: /^ {4}tag: grundlagen\n/m,
    replace: '',
    expect: 'tag',
  },
  {
    name: 'FAQ: ref to a recipe that does not exist',
    target: 'faq',
    find: 'refs: [BR-05]',
    replace: 'refs: [BR-99]',
    expect: 'no recipe with this code',
  },
];

function runCase({ name, target = 'recipe', find, replace, expect }) {
  const { dir, file, env } = TARGETS[target];
  const tempRoot = mkdtempSync(join(tmpdir(), 'ph4-invalid-content-'));
  const contentDir = join(tempRoot, target);
  try {
    cpSync(join(PROJECT_ROOT, dir), contentDir, { recursive: true });
    const brokenPath = join(contentDir, file);
    const original = readFileSync(brokenPath, 'utf8');
    const broken = original.replace(find, replace);
    if (broken === original) throw new Error(`[${name}] pattern not found in ${file}`);
    writeFileSync(brokenPath, broken);

    const result = spawnSync('npx', ['astro', 'build', '--outDir', join(tempRoot, 'dist')], {
      cwd: PROJECT_ROOT,
      env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', [env]: contentDir },
      encoding: 'utf8',
    });
    const output = `${result.stdout}\n${result.stderr}`;
    const tail = output.trim().split('\n').slice(-12).join('\n');

    if (result.status === 0) {
      console.error(`FAIL [${name}]: build succeeded with invalid frontmatter.`);
      return false;
    }
    if (!output.includes('does not match collection schema') || !output.includes(expect)) {
      console.error(`FAIL [${name}]: build failed, but not with the expected schema error:`);
      console.error(tail);
      return false;
    }
    console.log(`PASS [${name}]: astro build exited ${result.status}. Output tail:`);
    console.log(tail, '\n');
    return true;
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
}

const results = CASES.map(runCase);
process.exit(results.every(Boolean) ? 0 : 1);
