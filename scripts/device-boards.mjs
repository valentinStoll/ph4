// Overview boards of the device shots (scripts/shoot-devices.mjs): one HTML
// page and one PNG per board, every page side by side, one row per device and
// turn. Usage:
//   node scripts/device-boards.mjs <shots-dir> <out-dir>
// Writes <out-dir>/iphone.html|.png (iPhone 12 mini and iPhone 15, upright
// and on the side) and <out-dir>/ipad-mini.html|.png (iPad mini, both turns).
// The HTML links the full-size shots (relative paths); the PNG shrinks them
// to the board's column width.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import sharp from 'sharp';

const [shotsArg, outArg] = process.argv.slice(2);
if (!shotsArg || !outArg) {
  console.error('Usage: node scripts/device-boards.mjs <shots-dir> <out-dir>');
  process.exit(1);
}
const shotsDir = resolve(shotsArg);
const outDir = resolve(outArg);
mkdirSync(outDir, { recursive: true });

const BOARDS = {
  iphone: ['iphone-12-mini-hoch', 'iphone-15-hoch', 'iphone-12-mini-quer', 'iphone-15-quer'],
  'ipad-mini': ['ipad-mini-hoch', 'ipad-mini-quer'],
};
const TITLES = {
  'iphone-12-mini-hoch': 'iPhone 12 mini, hoch (375 × 812)',
  'iphone-15-hoch': 'iPhone 15, hoch (393 × 852)',
  'iphone-12-mini-quer': 'iPhone 12 mini, quer (812 × 375)',
  'iphone-15-quer': 'iPhone 15, quer (852 × 393)',
  'ipad-mini-hoch': 'iPad mini, hoch (768 × 1024)',
  'ipad-mini-quer': 'iPad mini, quer (1024 × 768)',
};
const RECIPES = [
  'rezepte-br-01-weizenbrot',
  'rezepte-br-02-halbvollkornbrot',
  'rezepte-br-03-weizenroggenbrot',
  'rezepte-br-04-saatenbrot',
  'rezepte-br-05-sauerteig-toast',
  'rezepte-br-06-focaccia',
  'rezepte-br-07-ciabatta',
];
/** Pages in site order; a recipe on a phone on its side is the bake mode, its page after "zur seite" beside it. */
const PAGE_ORDER = [
  'home',
  'mehl',
  'starter',
  ...RECIPES.flatMap((recipe) => [recipe, `${recipe}-seite`]),
  'impressum',
  'datenschutz',
  '404',
];
/** Column width on the PNG board, px. */
const COLUMN = 220;
const GAP = 16;
const LABEL = 28;

const escape = (text) =>
  text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

for (const [board, rows] of Object.entries(BOARDS)) {
  const present = rows.filter((row) => existsSync(join(shotsDir, row)));
  const pages = PAGE_ORDER.filter((page) =>
    present.some((row) => existsSync(join(shotsDir, row, `${page}.png`))),
  );
  // HTML
  const html = `<!doctype html><html lang="de"><meta charset="utf-8"><title>Geräte: ${board}</title>
<style>body{margin:16px;font:12px/1.4 monospace;background:#ddd}table{border-collapse:separate;border-spacing:${GAP}px 8px}
th{text-align:left;vertical-align:bottom;font-weight:normal}td{vertical-align:top}img{display:block;width:${COLUMN}px;background:#fff}a{color:inherit}</style>
<h1 style="font-size:14px">${board}: alle Seiten, ${present.map((row) => TITLES[row]).join(' · ')}</h1>
<table><tr><th></th>${pages.map((page) => `<th>${page}</th>`).join('')}</tr>
${present
  .map(
    (row) =>
      `<tr><th style="writing-mode:vertical-rl;transform:rotate(180deg)">${escape(TITLES[row])}</th>${pages
        .map((page) => {
          const file = join(shotsDir, row, `${page}.png`);
          if (!existsSync(file)) return '<td></td>';
          const href = relative(outDir, file);
          return `<td><a href="${href}"><img src="${href}" alt="${page}, ${escape(TITLES[row])}" loading="lazy"></a></td>`;
        })
        .join('')}</tr>`,
  )
  .join('\n')}
</table></html>`;
  writeFileSync(join(outDir, `${board}.html`), html);

  // PNG: shrink every shot to the column width, rows as tall as their tallest shot.
  const tiles = [];
  let top = LABEL;
  const labels = [];
  for (const row of present) {
    labels.push({ text: TITLES[row], top });
    top += LABEL;
    let rowHeight = 0;
    for (const [index, page] of pages.entries()) {
      const file = join(shotsDir, row, `${page}.png`);
      if (!existsSync(file)) continue;
      const input = await sharp(file, { limitInputPixels: false })
        .resize({ width: COLUMN })
        .png()
        .toBuffer();
      const { height } = await sharp(input).metadata();
      tiles.push({ input, left: GAP + index * (COLUMN + GAP), top });
      rowHeight = Math.max(rowHeight, height);
    }
    top += rowHeight + GAP * 2;
  }
  const width = GAP + pages.length * (COLUMN + GAP);
  const head = pages
    .map(
      (page, index) =>
        `<text x="${GAP + index * (COLUMN + GAP)}" y="18" font-family="monospace" font-size="13">${escape(page.replace(/^rezepte-/, ''))}</text>`,
    )
    .join('');
  const rowLabels = labels
    .map(
      ({ text, top: y }) =>
        `<text x="${GAP}" y="${y + 19}" font-family="monospace" font-size="15" font-weight="bold">${escape(text)}</text>`,
    )
    .join('');
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${top}">${head}${rowLabels}</svg>`,
  );
  await sharp({
    create: { width, height: top, channels: 3, background: '#dddddd' },
    limitInputPixels: false,
  })
    .composite([{ input: svg, left: 0, top: 0 }, ...tiles])
    .png()
    .toFile(join(outDir, `${board}.png`));
  console.log(`${board}: ${pages.length} pages × ${present.length} rows, ${width} × ${top}px`);
}
