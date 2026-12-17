// Proves that invalid recipe frontmatter fails the build (task 1.2).
// For each case: copy the recipes into a temp folder, break one rule in br-01,
// point the loader at it via PH4_CONTENT_DIR and expect `astro build` to fail
// with a schema error. Build output goes to the temp folder; dist/ stays untouched.
// Usage: node scripts/check-content-invalid.mjs
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const SOURCE_DIR = join(PROJECT_ROOT, 'src/content/recipes');
const BROKEN_FILE = 'br-01-weizenbrot.md';

// Each case breaks one rule in br-01 and names a fragment the error must contain.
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
    find: 'duration: "1–1,5 h" }',
    replace: 'duration: 1–1,5 h }',
    expect: 'duration must look like',
  },
  {
    name: 'missing published flag (B-074)',
    find: /^published: true$/m,
    replace: '',
    expect: 'published',
  },
  {
    name: 'published recipe without photos (B-074)',
    find: /^photos: .*$/m,
    replace: '',
    expect: 'needs photos',
  },
];

function runCase({ name, find, replace, expect }) {
  const tempRoot = mkdtempSync(join(tmpdir(), 'ph4-invalid-content-'));
  const contentDir = join(tempRoot, 'recipes');
  try {
    cpSync(SOURCE_DIR, contentDir, { recursive: true });
    const brokenPath = join(contentDir, BROKEN_FILE);
    const original = readFileSync(brokenPath, 'utf8');
    const broken = original.replace(find, replace);
    if (broken === original) throw new Error(`[${name}] pattern not found in ${BROKEN_FILE}`);
    writeFileSync(brokenPath, broken);

    const result = spawnSync('npx', ['astro', 'build', '--outDir', join(tempRoot, 'dist')], {
      cwd: PROJECT_ROOT,
      env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', PH4_CONTENT_DIR: contentDir },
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
