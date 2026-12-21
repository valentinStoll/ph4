// Compares two baseline folders written by scripts/aesthetik-baseline.mjs
// (aesthetics round, docs/aesthetik/20-basis.md).
// Usage: node scripts/aesthetik-compare.mjs <folder-a> <folder-b> [--diff=<folder>] [--pixels-only]
// Per PNG in <a>/shots and <b>/shots: number of differing pixels (any channel
// differs). Missing files on either side count as differences. Unless
// --pixels-only, also compares dist-manifest.json (added / removed / changed
// files) and console.json (errors per capture). Against dist-aesthetik/ use
// --pixels-only: that build has other files by design (gallery, variant code).
// --diff writes a red-on-grey diff image for every differing shot.
// Exit code 1 on any difference, 0 when identical.
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import sharp from 'sharp';

const args = process.argv.slice(2);
const [dirA, dirB] = args.filter((arg) => !arg.startsWith('--')).map((dir) => resolve(dir));
const diffArg = args.find((arg) => arg.startsWith('--diff='));
const diffDir = diffArg ? resolve(diffArg.slice('--diff='.length)) : null;
const pixelsOnly = args.includes('--pixels-only');
if (!dirA || !dirB) {
  console.error(
    'Usage: node scripts/aesthetik-compare.mjs <folder-a> <folder-b> [--diff=<folder>] [--pixels-only]',
  );
  process.exit(2);
}
if (diffDir) mkdirSync(diffDir, { recursive: true });

const shotsIn = (dir) => {
  const shots = join(dir, 'shots');
  return existsSync(shots)
    ? readdirSync(shots)
        .filter((f) => f.endsWith('.png'))
        .sort()
    : [];
};
const filesA = shotsIn(dirA);
const filesB = shotsIn(dirB);
const setB = new Set(filesB);
const setA = new Set(filesA);

async function raw(file) {
  const { data, info } = await sharp(file)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

let differences = 0;
let identical = 0;
for (const file of filesA) {
  if (!setB.has(file)) {
    console.log(`MISSING in b: ${file}`);
    differences++;
    continue;
  }
  const bufA = readFileSync(join(dirA, 'shots', file));
  const bufB = readFileSync(join(dirB, 'shots', file));
  if (bufA.equals(bufB)) {
    identical++;
    continue;
  }
  const a = await raw(bufA);
  const b = await raw(bufB);
  if (a.width !== b.width || a.height !== b.height) {
    console.log(`SIZE ${file}: ${a.width}x${a.height} vs ${b.width}x${b.height}`);
    differences++;
    continue;
  }
  let count = 0;
  let minX = Infinity,
    minY = Infinity,
    maxX = -1,
    maxY = -1;
  const out = diffDir ? Buffer.alloc(a.data.length) : null;
  for (let i = 0; i < a.data.length; i += 4) {
    const differs =
      a.data[i] !== b.data[i] ||
      a.data[i + 1] !== b.data[i + 1] ||
      a.data[i + 2] !== b.data[i + 2] ||
      a.data[i + 3] !== b.data[i + 3];
    if (differs) {
      count++;
      const p = i / 4;
      const x = p % a.width;
      const y = Math.floor(p / a.width);
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
    if (out) {
      const grey = Math.round((a.data[i] + a.data[i + 1] + a.data[i + 2]) / 3 / 3 + 170);
      out[i] = differs ? 255 : grey;
      out[i + 1] = differs ? 0 : grey;
      out[i + 2] = differs ? 0 : grey;
      out[i + 3] = 255;
    }
  }
  if (count === 0) {
    identical++; // same pixels, different PNG encoding
    continue;
  }
  differences++;
  console.log(`DIFF ${file}: ${count} px, box x ${minX}-${maxX}, y ${minY}-${maxY}`);
  if (out) {
    await sharp(out, { raw: { width: a.width, height: a.height, channels: 4 } })
      .png()
      .toFile(join(diffDir, file));
  }
}
for (const file of filesB) {
  if (!setA.has(file)) {
    console.log(`MISSING in a: ${file}`);
    differences++;
  }
}
console.log(
  `shots: ${identical} identical, ${differences} different (a ${filesA.length}, b ${filesB.length})`,
);

if (!pixelsOnly) {
  const readJson = (dir, name) => {
    const file = join(dir, name);
    return existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : null;
  };
  const manA = readJson(dirA, 'dist-manifest.json');
  const manB = readJson(dirB, 'dist-manifest.json');
  if (manA && manB) {
    const mapA = new Map(manA.files.map((f) => [f.path, f]));
    const mapB = new Map(manB.files.map((f) => [f.path, f]));
    let manifestDiffs = 0;
    for (const [path, f] of mapA) {
      const g = mapB.get(path);
      if (!g) {
        console.log(`DIST removed: ${path} (${f.size} B)`);
        manifestDiffs++;
      } else if (g.sha256 !== f.sha256) {
        console.log(`DIST changed: ${path} (${f.size} -> ${g.size} B)`);
        manifestDiffs++;
      }
    }
    for (const [path, g] of mapB) {
      if (!mapA.has(path)) {
        console.log(`DIST added: ${path} (${g.size} B)`);
        manifestDiffs++;
      }
    }
    console.log(
      `dist manifest: ${manifestDiffs} difference(s) (a ${manA.files.length} files, b ${manB.files.length} files)`,
    );
    differences += manifestDiffs;
  } else {
    console.log('dist manifest: not present in both folders, skipped');
  }
  const conA = readJson(dirA, 'console.json');
  const conB = readJson(dirB, 'console.json');
  if (conA && conB) {
    const keys = new Set([...Object.keys(conA), ...Object.keys(conB)]);
    let consoleDiffs = 0;
    for (const key of [...keys].sort()) {
      const left = JSON.stringify(conA[key] ?? null);
      const right = JSON.stringify(conB[key] ?? null);
      if (left !== right) {
        console.log(`CONSOLE ${key}: ${left} -> ${right}`);
        consoleDiffs++;
      }
    }
    console.log(`console errors: ${consoleDiffs} page(s) differ`);
    differences += consoleDiffs;
  }
}

process.exitCode = differences ? 1 : 0;
