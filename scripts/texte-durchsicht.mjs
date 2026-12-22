// Writes docs/texte-durchsicht.md and docs/texte-durchsicht.tsv: every text a
// reader sees or hears on pH4, one block per text with an id, its place and
// source line, its status, the review findings about it and room for
// Valentin's own wording.
//
// Sources: the text list of scripts/export-texts.mjs (content, site.ts and the
// fixed labels), plus every further string found in the built pages (words in
// drawings, screen-reader texts) that the list does not have yet.
//
// Run `npm run build` first, then `node scripts/texte-durchsicht.mjs`.
// Refreshing keeps what was written by hand: the "Vorschlag" lines after
// <!-- vorschlag --> and the "Deine Fassung" lines (from the .md, or from the
// .tsv column when the .md line is empty), matched by id. Entries whose id is
// gone are kept at the end of the document.
import { createRequire } from 'node:module';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { groups } from './export-texts.mjs';
import { FINDINGS } from './texte-durchsicht-hinweise.mjs';

const ROOT = process.cwd();
const requireFromRoot = createRequire(join(ROOT, 'package.json'));
const YAML = requireFromRoot('yaml');
// ultrahtml (via Astro) is ESM only and has no package main.
const {
  parse: parseHtml,
  ELEMENT_NODE,
  TEXT_NODE,
} = await import(pathToFileURL(join(ROOT, 'node_modules/ultrahtml/dist/index.js')).href);

const DOC = 'docs/texte-durchsicht.md';
const TSV = 'docs/texte-durchsicht.tsv';
const MARKER = '<!-- vorschlag -->';

// ---------- small helpers ----------
const INVISIBLE = /[\u2060\u00ad\u200b\ufeff]/g;
const clean = (s) =>
  String(s)
    .replace(INVISIBLE, '')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
const fold = (s) => clean(s).toLowerCase();
/** Folded and without spaces: compares texts whose spans the page shows as separate lines. */
const squash = (s) => fold(s).replace(/\s+/g, '');
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
const slug = (s, words = 5) =>
  fold(s)
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/×/g, 'x')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, words)
    .join('-');
/** Placeholders of the text list (<Plan>) as ‹Plan›, like docs/TEXTE.md. */
const angle = (s) => s.replace(/</g, '‹').replace(/>/g, '›');
const hasPlaceholder = (s) => /[‹<][^›>]+[›>]/.test(s);

// ---------- pages of the build ----------
const recipeGroups = groups.filter((g) => /^BR-\d\d /.test(g.title));
const recipeSlugs = readdirSync('dist/rezepte').filter((d) =>
  existsSync(join('dist/rezepte', d, 'index.html')),
);
/** Id prefix and built HTML files per group of the text list. */
const PAGE = {
  Überall: { prefix: 'ALL', files: [] },
  Startseite: { prefix: 'START', files: ['dist/index.html', 'dist/og/default/index.html'] },
  Starter: { prefix: 'ST-00', files: ['dist/starter/index.html', 'dist/og/starter/index.html'] },
  Mehl: { prefix: 'MH-00', files: ['dist/mehl/index.html', 'dist/og/mehl/index.html'] },
  PDF: { prefix: 'PDF', files: recipeSlugs.map((s) => `dist/pdf/${s}/index.html`) },
  404: { prefix: '404', files: ['dist/404.html'] },
  Impressum: { prefix: 'IM', files: ['dist/impressum/index.html'] },
  Datenschutz: { prefix: 'DS', files: ['dist/datenschutz/index.html'] },
};
for (const g of recipeGroups) {
  const code = g.title.slice(0, 5);
  const dir = recipeSlugs.find((s) => s.startsWith(code.toLowerCase()));
  PAGE[g.title] = {
    prefix: code,
    files: [`dist/rezepte/${dir}/index.html`, `dist/og/${dir}/index.html`],
  };
}
PAGE['Überall'].files = Object.values(PAGE).flatMap((p) => p.files);
const readIf = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : '');
// Strings set by scripts in the browser (menu, overlays) live in the bundles.
const bundleText = squash(
  readdirSync('dist/_astro')
    .filter((f) => f.endsWith('.js'))
    .map((f) => readFileSync(join('dist/_astro', f), 'utf8'))
    .join('\n'),
);

// ---------- walking the built HTML ----------
const INLINE = new Set(
  'a abbr b bdi bdo br cite code data dfn em i kbd mark q s small span strong sub sup time u wbr tspan textpath'.split(
    ' ',
  ),
);
const SKIP = new Set(['script', 'style', 'template']);
const ATTRS = [
  'alt',
  'aria-label',
  'title',
  'aria-description',
  'aria-roledescription',
  'placeholder',
];
const META = ['description', 'og:title', 'og:description', 'twitter:title', 'twitter:description'];

function inlineText(node) {
  if (node.type === TEXT_NODE) return decode(node.value);
  if (node.type !== ELEMENT_NODE || SKIP.has(node.name)) return '';
  if (node.name === 'br') return ' ';
  return node.children.map(inlineText).join('');
}
const hasClass = (node, name) => (node.attributes?.class ?? '').split(/\s+/).includes(name);

/** Every string of one page: { text, kind, context, draftCarrier } in document order. */
function pageStrings(file) {
  const html = readIf(file);
  if (!html) return { strings: [], drafts: [], full: '' };
  const doc = parseHtml(html);
  const strings = [];
  const drafts = [];
  const fullParts = [];
  let heading = '';
  /** Screen-reader texts and "entwurf" marks of one element (also inside runs of inline elements). */
  const attrsOf = (node) => {
    for (const attr of ATTRS) {
      const value = node.attributes?.[attr];
      if (!value) continue;
      const text = clean(decode(value));
      if (!text) continue;
      const kind = attr === 'title' ? 'Tooltip' : 'vorgelesen';
      strings.push({ text, kind, context: heading });
      fullParts.push(text);
    }
    if (hasClass(node, 'draft-tag')) drafts.push(leafTexts(node.parent).join(' '));
  };
  const attrsInline = (node) => {
    if (node.type !== ELEMENT_NODE) return;
    attrsOf(node);
    node.children.forEach(attrsInline);
  };
  const visit = (node, state) => {
    if (node.type !== ELEMENT_NODE && node.type !== 0) return;
    const name = node.name;
    if (SKIP.has(name)) return;
    const next = { ...state };
    if (name === 'svg') next.svg = true;
    if (name === 'figcaption') next.caption = true;
    if (name === 'title' && !state.svg) next.docTitle = true;
    if (hasClass(node, 'visually-hidden')) next.hidden = true;
    const label = node.attributes?.['aria-label'];
    if (label && clean(label).length <= 40) next.context = clean(decode(label));
    if (name === 'meta') {
      const key = node.attributes.name ?? node.attributes.property;
      if (META.includes(key)) {
        const text = clean(decode(node.attributes.content ?? ''));
        strings.push({ text, kind: `Kopf der Seite (${key})`, context: '' });
        fullParts.push(text);
      }
    }
    attrsOf(node);
    if (/^h[1-3]$/.test(name)) heading = clean(inlineText(node));
    // Runs of text and inline elements directly in this element.
    let run = [];
    const flush = () => {
      const text = clean(run.map(inlineText).join(''));
      const leaves = run.flatMap(leafTexts);
      run = [];
      if (!text) return;
      fullParts.push(text, ...leaves);
      const kind = next.docTitle
        ? 'Browser-Tab'
        : next.hidden
          ? 'vorgelesen'
          : next.svg
            ? 'Wort in der Zeichnung'
            : next.caption
              ? 'Bildunterschrift'
              : 'sichtbar';
      strings.push({ text, leaves, kind, context: next.context ?? heading });
    };
    for (const child of node.children ?? []) {
      const inline =
        child.type === TEXT_NODE ||
        (child.type === ELEMENT_NODE && INLINE.has(child.name) && !hasInlineBlock(child));
      if (inline) {
        run.push(child);
        attrsInline(child);
      } else {
        flush();
        visit(child, next);
      }
    }
    flush();
  };
  visit(doc, {});
  // For "is this text in the build": the text with the tags taken out, and
  // every attribute value (data for scripts) on its own.
  const body = html
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/\\u([0-9a-f]{4})/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
  const values = [...body.matchAll(/="([^"]*)"/g)].map((m) => decode(m[1]));
  const raw = decode(body.replace(/<[^>]+>/g, '')) + ' ¦ ' + values.join(' ¦ ');
  return { strings, drafts, full: squash(fullParts.join(' ¦ ') + ' ¦ ' + raw) };
}
/** The text nodes under a node, each on its own (spans shown as blocks are not glued). */
function leafTexts(node) {
  if (node.type === TEXT_NODE) {
    const text = clean(decode(node.value));
    return text ? [text] : [];
  }
  if (node.type !== ELEMENT_NODE || SKIP.has(node.name)) return [];
  return node.children.flatMap(leafTexts);
}
/** An inline element that holds block elements (e.g. a span around a div) is walked, not flattened. */
function hasInlineBlock(node) {
  return (node.children ?? []).some(
    (c) => c.type === ELEMENT_NODE && (!INLINE.has(c.name) || hasInlineBlock(c)),
  );
}
/** ASCII drawings, numbers and markup leftovers are no texts. */
const isText = (s) => {
  if (s.length < 2) return /\p{L}/u.test(s);
  const letters = (s.match(/\p{L}/gu) ?? []).length;
  if (letters === 0) return false;
  if (/^[~:oO.\s|_\-]+$/.test(s)) return false;
  return letters / s.replace(/\s/g, '').length > 0.3 || s.length < 12;
};

// ---------- source index (src without the aesthetics lab and test pages) ----------
const SRC_FILES = [];
(function collect(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (path === 'src/aesthetik' || path === 'src/pages/test') continue;
    if (statSync(path).isDirectory()) collect(path);
    else if (/\.(astro|ts|mjs|js|md|yaml|css)$/.test(name) && !name.endsWith('.d.ts'))
      SRC_FILES.push(path);
  }
})('src');
const SRC = new Map(
  SRC_FILES.map((p) => {
    const text = readFileSync(p, 'utf8');
    return [p, { text, lines: text.split('\n'), folded: text.split('\n').map((l) => fold(l)) }];
  }),
);
const CONTENT_FIRST = (a, b) => rank(a) - rank(b);
function rank(p) {
  if (p.startsWith('src/content/')) return 0;
  if (p.startsWith('src/components/')) return 1;
  if (p.startsWith('src/pages/')) return 2;
  return 3;
}
/** File tokens of the text list ("rezepte/[slug].astro", "MorphNav.astro") to paths. */
function resolveFile(token) {
  const hits = SRC_FILES.filter((p) => p === `src/${token}` || p.endsWith(`/${token}`));
  return hits.sort(CONTENT_FIRST)[0];
}
/** Pieces of a text worth searching for, longest first. */
function needles(text) {
  const base = clean(text).replace(/[‹<][^›>]*[›>]/g, '¦');
  const pieces = base
    .split(/ \/ |¦/)
    .map((p) => p.trim())
    .filter((p) => p.length >= 2);
  const out = new Set();
  for (const p of pieces.sort((a, b) => b.length - a.length)) {
    out.add(p.slice(0, 48));
    // A sentence split by markup in the source: its first words still match.
    if (p.length > 24) out.add(p.split(/[.,:;]/)[0].slice(0, 32));
  }
  for (const p of base.split(/[\d„“"()¦/·:]+/).map((p) => p.trim()))
    if (p.length >= 8) out.add(p.slice(0, 40));
  return [...out].filter((n) => n.length >= 2);
}
function findIn(path, text, fromLine = 0, toLine = Infinity) {
  const file = SRC.get(path);
  if (!file) return undefined;
  for (const needle of needles(text)) {
    const folded = fold(needle);
    for (let i = fromLine; i < Math.min(file.lines.length, toLine + 1); i++) {
      if (file.folded[i].includes(folded)) return i + 1;
    }
  }
  return undefined;
}
/** A short label of a drawing: look for it as a whole string literal first, in components before content. */
function findLiteral(text) {
  const t = clean(text);
  const forms = [`'${t}'`, `"${t}"`, `>${t}<`, `\`${t}\``, `: ${t}`].map(fold);
  const order = [...SRC.keys()].sort((a, b) => rank2(a) - rank2(b));
  for (const form of forms)
    for (const path of order) {
      const file = SRC.get(path);
      const i = file.folded.findIndex((l, n) => l.includes(form) && !isComment(file.lines[n]));
      if (i >= 0) return { path, line: i + 1 };
    }
  return undefined;
}
function rank2(p) {
  if (p.startsWith('src/components/') || p.startsWith('src/lib/')) return 0;
  if (p.startsWith('src/pages/')) return 1;
  return 2;
}
function findAnywhere(text) {
  for (const needle of needles(text)) {
    if (fold(needle).length < 4 && needles(text).length > 1) continue;
    const folded = fold(needle);
    const hits = [];
    for (const [path, file] of SRC) {
      const i = file.folded.findIndex((l, n) => l.includes(folded) && !isComment(file.lines[n]));
      if (i >= 0) hits.push({ path, line: i + 1 });
    }
    if (hits.length) return hits.sort((a, b) => CONTENT_FIRST(a.path, b.path))[0];
  }
  return undefined;
}

// YAML field paths ("plans.nacht.steps[3].text") to lines.
const yamlCache = new Map();
function yamlDoc(path) {
  if (!yamlCache.has(path)) {
    const text = SRC.get(path).text;
    let offset = 0;
    let body = text;
    if (path.endsWith('.md')) {
      const start = text.indexOf('---\n') + 4;
      const end = text.indexOf('\n---', start);
      offset = start;
      body = text.slice(start, end + 1);
    }
    yamlCache.set(path, { doc: YAML.parseDocument(body), offset, text });
  }
  return yamlCache.get(path);
}
function yamlLines(path, field) {
  const { doc, offset, text } = yamlDoc(path);
  const segments = field
    .replace(/\[(\d+)\]/g, '.$1')
    .split('.')
    .filter(Boolean);
  let node = doc.contents;
  for (const seg of segments) {
    if (!node) return undefined;
    if (YAML.isSeq(node)) {
      node = /^\d+$/.test(seg)
        ? node.items[+seg]
        : node.items.find((item) => YAML.isMap(item) && item.get('id') === seg);
    } else if (YAML.isMap(node)) {
      node = node.get(seg, true);
    } else return undefined;
  }
  if (!node?.range) return undefined;
  const lineOf = (at) => text.slice(0, offset + at).split('\n').length;
  return { from: lineOf(node.range[0]), to: lineOf(node.range[1]) };
}

/** Source of a row of the text list: { path, line }. */
function locate(ort, text) {
  const last = ort.split(' · ').at(-1);
  const [filesPart, fieldPart] = last.split(' › ');
  const tokens = [...(filesPart.match(/[\w\-.[\]/]+\.(?:astro|ts|md|yaml|mjs)/g) ?? [])];
  const paths = tokens.map(resolveFile).filter(Boolean);
  // Content first: the field after "›" belongs to the content file.
  paths.sort(CONTENT_FIRST);
  const field = fieldPart
    ?.replace(/\s*\(.*$/, '')
    .split(',')[0]
    .trim();
  for (const path of paths) {
    if (field && /\.(md|yaml)$/.test(path)) {
      const range = yamlLines(path, field);
      if (range) {
        const line = findIn(path, text, range.from - 1, range.to - 1) ?? range.from;
        return { path, line };
      }
    }
    const line = findIn(path, text);
    if (line) return { path, line };
  }
  // A text put together in the named file (e.g. "Weizenbrot · pH4"): the file, no line.
  if (paths.length) return { path: paths[0] };
  return findAnywhere(text);
}

// ---------- code notes around a source line (draft reasons) ----------
const NOTE_WORDS = /TODO|draft|entwurf|Arbeitstitel|confirm|bestätig|prüfen|placeholder/i;
const indentOf = (l) => l.match(/^\s*/)[0].length;
const isComment = (l) => /^\s*(#|\/\/|\/\*|\*)/.test(l);
const inlineComment = (l) => /\s(?:#|\/\/)\s(.*)$/.exec(l)?.[1];
function codeNotes(path, line) {
  const file = SRC.get(path);
  if (!file || !line) return { own: [], inherited: [] };
  const lines = file.lines;
  let notes = [];
  const own = [];
  const commentsAbove = (i) => {
    const block = [];
    for (let j = i - 1; j >= 0 && isComment(lines[j]); j--) block.unshift(lines[j]);
    return block.map((l) => l.replace(/^\s*(#|\/\/|\/\*\*?|\*\/?)\s?/, '').trim()).join(' ');
  };
  const take = (i) => {
    const above = commentsAbove(i);
    if (above) notes.push(above);
    const inline = inlineComment(lines[i]);
    if (inline) notes.push(inline);
  };
  let i = line - 1;
  take(i);
  own.push(...notes);
  notes = [];
  let indent = indentOf(lines[i]);
  for (let j = i - 1; j >= 0 && indent > 0; j--) {
    const l = lines[j];
    if (!l.trim() || isComment(l) || l.trim() === '---') continue;
    if (indentOf(l) < indent) {
      take(j);
      indent = indentOf(l);
    }
  }
  const keep = (list) => [...new Set(list)].filter((n) => NOTE_WORDS.test(n));
  return { own: keep(own), inherited: keep(notes).filter((n) => !own.includes(n)) };
}

// ---------- rows ----------
const STATUS_VALENTIN = 'Valentins Text';
const STATUS_DRAFT = 'Entwurf';
const STATUS_LABEL = 'technisches Label';
const LABEL_ORT =
  /vorgelesen|Spaltenköpfe|· Code|Faktoren|Skala|Pfeil|Aufklapp|Wortmarke|Tagesnamen|Zähler|Feldnamen|stand \(|Browser-Tab|Legende|Bereich|Markierung|Tabellenbeschriftung|Dateititel|Große Zahl|Unterschrift|Platzhalter|Foto fehlt|foto folgt|Hinweis am Foto|Muster|Faktor/;
/** Places that hold wording even when the place also names a label (e.g. the note at the wordmark). */
const WORDING_ORT = /Randnotiz|Satz|Absatz|Überschrift|Zeile darunter|Text\b|Halbsatz/;
const isContentPath = (p) => p?.startsWith('src/content/');
/** Rows of the list that describe a rare case or stand for other texts. */
const SPECIAL_CASE = /solange|ohne Datei|ohne JavaScript|\(siehe /;
/** A placeholder the build leaves out until Valentin's value is there (TF: no TODO visible to readers). */
const hiddenPlaceholder = (row) =>
  !row.inBuild && /TODO\(valentin\)/.test(row.text) && !SPECIAL_CASE.test(row.ort + ' ' + row.text);

const rows = [];
for (const g of groups) {
  const page = PAGE[g.title];
  for (const [ort, text, status] of g.rows) {
    // "Entwurf: " before a text shows as the mark "entwurf" on the page.
    const marked = text.startsWith('Entwurf: ');
    rows.push({
      group: g.title,
      prefix: page.prefix,
      ort,
      text: angle(marked ? text.slice(9) : text),
      status: marked ? 'Entwurf' : status,
      marked,
      origin: 'list',
    });
  }
}

// Strings in the build that the text list does not have. A string counts as
// known when a text of its own page (or of "Überall") has it; titles and codes
// (the menu lists them on every page) count everywhere.
const piecesOf = (list) =>
  new Set(list.flatMap((r) => [fold(r.text), ...r.text.split(' / ').map(fold)]));
const patternsOf = (list) =>
  list
    .filter((r) => hasPlaceholder(r.text))
    .flatMap((r) => r.text.split(' / '))
    .filter(hasPlaceholder)
    // Patterns that are only placeholders ("‹Tag› ‹Uhrzeit›: ‹Handgriff›") match anything.
    .filter((t) => (t.replace(/‹[^›]*›/g, '').match(/\p{L}/gu) ?? []).length >= 4)
    .map(
      (t) =>
        new RegExp(
          '^' +
            fold(t)
              .split(/‹[^›]*›/)
              .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
              .join('.+') +
            '$',
        ),
    );
// Shared on many pages: titles, codes, variant names, bag labels and the
// questions (the starter and recipe pages show their own questions again).
const sharedRows = rows.filter(
  (r) =>
    /Titel|· Code|Zeile BR-|Umschalter mehl|Etiketten/.test(r.ort) ||
    r.ort.startsWith('Was ich gelernt habe'),
);
const titlePieces = piecesOf(sharedRows);
const sharedCorpus = sharedRows.map((r) => fold(r.text)).join(' ¦ ');
const localIndex = new Map();
function covered(text, title, shared = true) {
  if (!localIndex.has(title)) {
    const list = rows.filter((r) => r.group === title || r.group === 'Überall');
    localIndex.set(title, {
      pieces: piecesOf(list),
      corpus: list.map((r) => fold(r.text)).join(' ¦ '),
      patterns: patternsOf(list),
    });
  }
  const index = localIndex.get(title);
  const f = fold(text);
  if (index.pieces.has(f) || (shared && titlePieces.has(f))) return true;
  if (f.length >= 25 && (index.corpus.includes(f) || sharedCorpus.includes(f))) return true;
  return index.patterns.some((re) => re.test(f)) || GENERATED.some((re) => re.test(f));
}
/** Screen-reader lines of the schedule, one per segment and handgrip (patterns in "Überall"). */
const DAY = '(?:vorabend|tag \\d) \\d\\d:\\d\\d';
const GENERATED = [new RegExp(`^${DAY}: .+$`), new RegExp(`^.+, .+: ${DAY} bis ${DAY}$`), /^← .+$/];

const HAND_ORT = /Übergang|Handschrift|Randnotiz|Notiz/;
const handTexts = new Map();
function inHandText(title, text) {
  if (!handTexts.has(title))
    handTexts.set(
      title,
      rows
        .filter((r) => (r.group === title || r.group === 'Überall') && HAND_ORT.test(r.ort))
        .map((r) => ` ${fold(r.text.replace(/ \/ /g, ' '))} `),
    );
  const f = ` ${fold(text)} `;
  return f.trim().length > 0 && handTexts.get(title).some((t) => t.includes(f));
}

/** A block that is several texts of the list in a row (e.g. two sentences in one paragraph). */
function coveredByParts(title, text) {
  let rest = squash(text).replace(/entwurf$/, '');
  const parts = rows
    .filter((r) => r.group === title && r.text.length >= 10)
    .map((r) => squash(r.text))
    .sort((a, b) => b.length - a.length);
  for (const part of parts) if (rest.includes(part)) rest = rest.replace(part, '');
  return rest.length <= 3;
}

const pageData = new Map();
for (const [title, page] of Object.entries(PAGE)) {
  if (title === 'Überall') continue;
  for (const file of page.files) if (!pageData.has(file)) pageData.set(file, pageStrings(file));
}
const pageFull = (title) => PAGE[title].files.map((f) => pageData.get(f)?.full ?? '').join(' ¦ ');

// Gather uncovered strings per page; strings on two or more recipe pages go to "Überall".
const extra = new Map(); // key text -> { text, kind, context, titles:Set }
for (const [title, page] of Object.entries(PAGE)) {
  if (title === 'Überall' || title === 'PDF') continue;
  for (const file of page.files.filter((f) => !f.includes('/og/'))) {
    for (const s of pageData.get(file).strings) {
      if (!isText(s.text) || covered(s.text, title)) continue;
      if (s.kind.startsWith('Kopf der Seite') && /^(website|summary)/.test(s.text)) continue;
      // A run of several text nodes: its parts are separate texts unless it is
      // one long sentence with some markup in it.
      const leaves = s.leaves ?? [];
      // Handwriting set word by word and line by line: its words belong to a
      // text of the list on the same page.
      const words = leaves.filter((l) => l !== 'entwurf');
      if (inHandText(title, words.length > 1 ? words.join(' ') : s.text)) continue;
      if (coveredByParts(title, s.text)) continue;
      const split =
        leaves.length > 1 &&
        (leaves.every((l) => l.length < 60) || leaves.some((l) => covered(l, title)));
      // A word next to a new word of the same block (the type plate) is new too,
      // even when a title elsewhere has the same word.
      const newBlock = split && leaves.some((l) => !covered(l, title));
      for (const text of split ? leaves : [s.text]) {
        if (!isText(text) || text === 'entwurf' || inHandText(title, text)) continue;
        if (covered(text, title, !newBlock)) continue;
        // One block for the numbered carousel labels ("Bilder zu Schritt 060").
        const shown = text.replace(/^(Bilder zu Schritt) \d+$/, '$1 ‹Nr›');
        const key = `${s.kind}¦${shown}`;
        if (!extra.has(key)) extra.set(key, { ...s, text: shown, titles: new Set() });
        extra.get(key).titles.add(title);
      }
    }
  }
}
const extraRows = [];
for (const s of extra.values()) {
  const titles = [...s.titles];
  const recipeTitles = titles.filter((t) => /^BR-/.test(t));
  const group = titles.length > 1 ? 'Überall' : titles[0];
  const where = titles.length > 1 ? ` · auf ${titles.map((t) => PAGE[t].prefix).join(', ')}` : '';
  const ctx = s.context ? ` · bei „${s.context}“` : '';
  extraRows.push({
    group,
    prefix: PAGE[group].prefix,
    ort: `${s.kind}${ctx}${where}`,
    text: s.text,
    status: s.kind === 'vorgelesen' ? 'fertig' : 'Zeichnung',
    origin: 'build',
    section:
      group === 'Überall' && recipeTitles.length > 1
        ? 'Zeichnungen und weitere Texte der Rezeptseiten (aus dem Build)'
        : 'Weitere Texte aus dem Build (Zeichnungen, vorgelesene Texte)',
  });
}
// A drawing word set on two lines ("fein" / "gesiebt") is part of its one-line form.
for (let i = extraRows.length - 1; i >= 0; i--) {
  const r = extraRows[i];
  const whole = extraRows.some(
    (o) =>
      o !== r &&
      o.group === r.group &&
      o.ort.startsWith('Wort in der Zeichnung') &&
      o.text.includes(' ') &&
      o.text.length <= 30 &&
      ` ${o.text} `.includes(` ${r.text} `),
  );
  if (whole && !r.text.includes(' ')) extraRows.splice(i, 1);
}
// Keep the build rows after the list rows of their page.
for (const r of extraRows) {
  let at = -1;
  rows.forEach((row, i) => {
    if (row.group === r.group) at = i;
  });
  rows.splice(at + 1, 0, r);
}

// Visible "entwurf" marks per page.
const draftCarriers = new Map();
for (const [title, page] of Object.entries(PAGE)) {
  if (title === 'Überall') continue;
  draftCarriers.set(
    title,
    page.files.flatMap((f) => pageData.get(f)?.drafts ?? []).map((c) => squash(c)),
  );
}

// ---------- per row: source, id, status, notes ----------
const FILE_KEY = {
  'src/content/faq/general.md': 'faq',
  'src/content/flours/flours.yaml': 'mehle',
  'src/content/site.ts': 'site',
  'src/content/starter/st-00-starter.md': 'starter',
};
const ownFile = (row, path) =>
  (row.prefix === 'ST-00' && path === 'src/content/starter/st-00-starter.md') ||
  (/^BR-/.test(row.prefix) && path?.includes(`/recipes/${row.prefix.toLowerCase()}`));
const usedIds = new Map();
for (const row of rows) {
  const src =
    row.origin === 'list'
      ? locate(row.ort, row.text)
      : (findLiteral(row.text) ?? (row.text.length >= 12 ? findAnywhere(row.text) : undefined));
  row.path = src?.path;
  row.line = src?.line;
  // Id
  let base;
  const last = row.ort.split(' · ').at(-1);
  const field = row.origin === 'list' ? last.split(' › ')[1] : undefined;
  if (row.origin === 'build') base = `${row.prefix}.extra.${slug(row.text, 6)}`;
  else if (field && row.path) {
    const fileKey = ownFile(row, row.path)
      ? ''
      : (FILE_KEY[row.path] ??
          /recipes\/(br-\d\d)/.exec(row.path)?.[1] ??
          slug(row.path.split('/').at(-1), 2)) + '.';
    const fieldSlug = field
      .replace(/\s*\(.*$/, '')
      .split(',')
      .map((f) => f.trim())
      .join('+')
      .replace(/\[(\d+)\]/g, (_, n) => '.' + String(+n + 1).padStart(2, '0'))
      .toLowerCase()
      .replace(/[^a-z0-9.+_-]+/g, '-');
    base = `${row.prefix}.${fileKey}${fieldSlug}`;
  } else {
    const parts = row.ort.split(' · ');
    if (parts.length > 1) parts.pop();
    base = `${row.prefix}.${parts
      .map((p) => slug(p, 5))
      .filter(Boolean)
      .join('.')}`;
  }
  const n = (usedIds.get(base) ?? 0) + 1;
  usedIds.set(base, n);
  row.id = n === 1 ? base : `${base}.${n}`;
  // Section: the first part of the place (the topic for the questions).
  row.section ??= sectionOf(row.ort);
  // In the build?
  const textFolded = squash(row.text);
  if (row.origin === 'list' && !hasPlaceholder(row.text) && !/^Link-Vorschau-Bild/.test(row.ort)) {
    const full =
      row.group === 'Überall'
        ? [...pageData.values()].map((p) => p.full).join(' ¦ ')
        : pageFull(row.group);
    const pieces = row.text
      .split(/ \/ | · /)
      .map(squash)
      .filter((p) => p.length >= 2);
    row.inBuild = pieces.every((p) => full.includes(p) || bundleText.includes(p));
  } else row.inBuild = true;
  // Visible "entwurf" mark: the text stands in a block that carries one.
  const carriers = draftCarriers.get(row.group) ?? [];
  row.visibleDraft = textFolded.length >= 4 && carriers.some((c) => carries(c, row, textFolded));
  row.visibleTodo =
    row.text.includes('TODO(valentin)') &&
    row.group !== 'PDF' &&
    pageFull(row.group).includes(squash(row.text.split(' / ')[0]).replace(/‹.*$/, ''));
  // Status
  const found = codeNotes(row.path, row.line);
  row.codeNotes = [...found.own, ...found.inherited];
  row.inheritedNotes = found.inherited;
  const notes = row.codeNotes;
  if (row.status.startsWith('TODO')) {
    row.state = STATUS_DRAFT;
    row.why = 'Platzhalter: hier fehlt noch dein Text oder Wert (TODO(valentin)).';
  } else if (row.status === 'fertig (bestätigen)') {
    row.state = STATUS_DRAFT;
    row.why = 'Aus dem freigegebenen Mockup übernommen, im Code aber noch „bitte bestätigen“.';
  } else if (row.status === 'Entwurf' || row.visibleDraft) {
    row.state = STATUS_DRAFT;
    row.why = draftReason(row);
  } else if (row.origin === 'build') {
    row.state = notes.length ? STATUS_DRAFT : STATUS_LABEL;
    if (notes.length) row.why = 'Im Code als Entwurf oder offen markiert.';
  } else if (LABEL_ORT.test(row.ort) && !WORDING_ORT.test(row.ort)) row.state = STATUS_LABEL;
  else if (isContentPath(row.path)) row.state = STATUS_VALENTIN;
  // Headings, buttons and sentences of the approved mockups count as Valentin's;
  // short lower-case words of the components are labels.
  else
    row.state =
      /^\p{Lu}/u.test(row.text) && row.text.includes(' ') ? STATUS_VALENTIN : STATUS_LABEL;
}

/** Does the block around an "entwurf" mark hold this text? Handwriting carries the mark on its last line. */
function carries(carrier, row, text) {
  const base = carrier.replace(/entwurf$/, '');
  const hand = HAND_ORT.test(row.ort);
  if (hand && base.length >= 4 && text.endsWith(base)) return true;
  if (!base.includes(text)) return false;
  if (row.origin === 'build') return true;
  return text.length >= 0.3 * base.length || base.startsWith(text);
}

function sectionOf(ort) {
  const [first, second] = ort.split(' · ');
  if (/^(Browser-Tab|Suchmaschinen|Link-Vorschau)/.test(first))
    return 'Browser-Tab, Suchmaschinen und Link-Vorschau';
  if (first === 'Wortmarke oben') return 'Wortmarke';
  if (first.startsWith('Was ich gelernt habe') && second?.startsWith('Thema „'))
    return `${first} · ${second}`;
  return first;
}
/** Reading order of the home page; other pages keep the order of the text list. */
const SECTION_ORDER = {
  Startseite: [
    'Browser-Tab, Suchmaschinen und Link-Vorschau',
    'Wortmarke',
    'Einleitung',
    'Starter',
    'Mehl',
    'Rezepte',
    'Was ich gelernt habe',
  ],
};

function draftReason(row) {
  const p = row.path ?? '';
  if (row.marked) return 'Im Text als „Entwurf:“ markiert; auf der Seite mit der Marke „entwurf“.';
  if (row.visibleDraft && !(row.status === 'Entwurf'))
    return 'Steht auf der Seite mit der Marke „entwurf“.';
  if (/\/recipes\//.test(p))
    return 'Rezepttext aus deinen Notizen übertragen, noch nicht von dir freigegeben.';
  if (p.endsWith('general.md'))
    return 'Deine Fragen und Antworten, wörtlich übernommen, aber noch nicht bestätigt (draft: true).';
  if (p.endsWith('flours.yaml')) return 'Mehl-Liste, noch als Entwurf markiert (draft: true).';
  if (p.endsWith('site.ts')) return 'Von Claude geschrieben, noch nicht von dir freigegeben.';
  if (p.includes('st-00-starter')) return 'Startertext, noch nicht von dir freigegeben.';
  return 'Neutraler Satz, von Claude ohne Vorlage geschrieben.';
}

// A code note above a whole block (e.g. over all plans of a recipe) is said
// once per page, not at every text.
const pageNotes = new Map();
for (const group of new Set(rows.map((r) => r.group))) {
  const inGroup = rows.filter((r) => r.group === group && r.state === STATUS_DRAFT);
  const counts = new Map();
  for (const r of inGroup)
    for (const n of r.inheritedNotes) counts.set(n, (counts.get(n) ?? 0) + 1);
  const shared = [...counts].filter(([, c]) => c >= 8).map(([n]) => n);
  pageNotes.set(group, shared);
  for (const r of rows.filter((x) => x.group === group))
    r.codeNotes = r.codeNotes.filter((n) => !shared.includes(n));
}

// Review findings.
const pageMatches = (pages, prefix) =>
  pages.some((p) => p === prefix || (p === 'BR-*' && /^BR-/.test(prefix)));
for (const row of rows) {
  row.hints = [];
  const f = fold(row.text);
  for (const finding of FINDINGS) {
    const hit = finding.match.some(
      (m) =>
        pageMatches(m.pages, row.prefix) &&
        (m.exact
          ? f === fold(m.text) || row.text.split(' / ').some((p) => fold(p) === fold(m.text))
          : f.includes(fold(m.text))) &&
        (!m.ort || row.ort.includes(m.ort)),
    );
    if (hit)
      row.hints.push(
        finding.settled
          ? `${finding.source}, ${finding.no} (erledigt): ${finding.settled} Früher (${finding.severity}): ${finding.summary}`
          : `${finding.source}, ${finding.no} (${finding.severity}): ${finding.summary}`,
      );
  }
  if (row.visibleDraft)
    row.hints.push(
      'Livegang (docs/livegang.md): steht heute mit der Marke „entwurf“ auf der Seite. Vor dem Livegang freigeben oder ersetzen.',
    );
  if (row.visibleTodo)
    row.hints.push(
      'Livegang (docs/livegang.md): das TODO ist heute auf der Seite sichtbar. Vor dem Livegang ersetzen.',
    );
  if (hiddenPlaceholder(row))
    row.hints.push(
      'Steht heute nicht auf der Seite: Solange dein Text oder Wert fehlt, lässt der Build die Stelle weg (kein sichtbares TODO). Was du hier einträgst, kommt an diese Stelle.',
    );
  else if (!row.inBuild && SPECIAL_CASE.test(row.ort + ' ' + row.text))
    row.hints.push('Erscheint nur in einem Sonderfall und steht heute auf keiner Seite.');
  else if (!row.inBuild)
    row.hints.push(
      'Im Build von HEAD so nicht gefunden: die Textliste (scripts/export-texts.mjs) ist hier veraltet oder der Text wird anders zusammengesetzt. Bitte an der Seite prüfen.',
    );
  if (row.codeNotes.length && row.state === STATUS_DRAFT)
    row.hints.push(`Notiz im Code (englisch): ${row.codeNotes.join(' / ')}`);
}

// ---------- keeping the hand-written lines ----------
function readKept() {
  const kept = new Map();
  if (existsSync(DOC)) {
    let current;
    let mode;
    for (const line of readFileSync(DOC, 'utf8').split('\n')) {
      const head = /^\*\*`([^`]+)`\*\*/.exec(line);
      if (head) {
        current = { proposals: [], own: [] };
        kept.set(head[1], current);
        mode = undefined;
        continue;
      }
      if (!current) continue;
      if (/^#{1,4} /.test(line) || line.startsWith('---')) {
        current = undefined;
        continue;
      }
      if (line.trim() === MARKER) mode = 'proposals';
      else if (/^- \*\*Hinweise:\*\*/.test(line)) mode = undefined;
      else if (/^- \*\*Deine Fassung:\*\*/.test(line)) {
        mode = 'own';
        current.own.push(line);
      } else if (/^- \*\*Aktuell:\*\*/.test(line)) mode = undefined;
      else if (mode === 'proposals') current.proposals.push(line);
      else if (mode === 'own') current.own.push(line);
    }
    for (const entry of kept.values()) {
      while (entry.proposals.length && !entry.proposals.at(-1).trim()) entry.proposals.pop();
      while (entry.proposals.length && !entry.proposals[0].trim()) entry.proposals.shift();
      while (entry.own.length && !entry.own.at(-1).trim()) entry.own.pop();
    }
  }
  if (existsSync(TSV)) {
    const [head, ...lines] = readFileSync(TSV, 'utf8').split('\n');
    const cols = head.split('\t');
    const at = (name) => cols.indexOf(name);
    for (const line of lines.filter(Boolean)) {
      const cells = line.split('\t').map((c) => c.replace(/\\n/g, '\n').replace(/\\t/g, '\t'));
      const id = cells[at('id')];
      const own = cells[at('deine_fassung')]?.trim();
      if (!id || !own) continue;
      const entry = kept.get(id) ?? { proposals: [], own: [] };
      const mdOwn = ownText(entry.own);
      if (!mdOwn) entry.own = [`- **Deine Fassung:** ${own}`];
      else if (mdOwn !== own)
        console.warn(
          `texte-durchsicht: ${id}: .md and .tsv differ in "Deine Fassung"; keeping the .md line.`,
        );
      kept.set(id, entry);
    }
  }
  return kept;
}
const ownText = (lines) =>
  lines
    .join('\n')
    .replace(/^- \*\*Deine Fassung:\*\*/, '')
    .trim();
const proposalText = (lines, n) => {
  const joined = lines.join('\n');
  const m = new RegExp(`- \\*\\*Vorschlag ${n}:\\*\\*([\\s\\S]*?)(?=\\n- \\*\\*Vorschlag|$)`).exec(
    joined,
  );
  return m ? m[1].trim() : '';
};

// Rows of one section together, sections in reading order (stable otherwise).
{
  const sorted = [];
  for (const group of [...new Set(rows.map((r) => r.group))]) {
    const inGroup = rows.filter((r) => r.group === group);
    const order = [...new Set(inGroup.map((r) => r.section))];
    const fixed = SECTION_ORDER[group] ?? [];
    const rankOf = (section) => {
      const i = fixed.findIndex((f) => section === f || section.startsWith(`${f} · `));
      return i >= 0
        ? i
        : section.includes('aus dem Build')
          ? 1000
          : order.indexOf(section) + fixed.length;
    };
    const sections = [...order].sort(
      (a, b) => rankOf(a) - rankOf(b) || order.indexOf(a) - order.indexOf(b),
    );
    for (const section of sections) sorted.push(...inGroup.filter((r) => r.section === section));
  }
  rows.splice(0, rows.length, ...sorted);
}

// ---------- output ----------
const esc = (s) =>
  s
    .replace(/([*_`\\])/g, '\\$1')
    .replace(/</g, '‹')
    .replace(/>/g, '›');
const kept = readKept();
const ids = new Set(rows.map((r) => r.id));
const count = (pred) => rows.filter(pred).length;
const total = rows.length;
const drafts = count((r) => r.state === STATUS_DRAFT);
const withHints = count((r) => r.hints.some((h) => !h.startsWith('Notiz im Code')));
const withFindings = count((r) =>
  r.hints.some((h) => h.startsWith('Bäcker') || h.startsWith('Durchsicht')),
);
const visible = rows.filter((r) => r.visibleDraft || r.visibleTodo);
const fromBuild = count((r) => r.origin === 'build');
const notInBuild = rows.filter(
  (r) => !r.inBuild && !hiddenPlaceholder(r) && !SPECIAL_CASE.test(r.ort + ' ' + r.text),
);
const srcRef = (r) =>
  r.path ? `\`${r.path}${r.line ? `:${r.line}` : ''}\`` : 'Quelle nicht gefunden';

const out = [];
out.push('# Texte zur Durchsicht');
out.push('');
out.push(
  '<!-- For agents adding wording proposals: write them as "- **Vorschlag 1:** …" and "- **Vorschlag 2:** …" lines right after the vorschlag marker of a block, only where needed. Do not change ids or the other lines; refresh with node scripts/texte-durchsicht.mjs after npm run build (it keeps proposals and "Deine Fassung" and syncs the .tsv). -->',
);
out.push('');
out.push(
  `Stand: ${new Date().toISOString().slice(0, 10)}, Build von \`${gitHead()}\`. Alle Texte, die man auf pH4 liest oder hört, nach Seiten in Lesereihenfolge. Geändert wird nichts an der Seite; dieses Dokument ist nur zum Durchsehen und Eintragen.`,
);
out.push('');
out.push(...proposalSummary());
out.push('## So gehst du vor');
out.push('');
out.push(
  '1. Zuerst die Liste „Heute sichtbare Entwürfe“ unten: Das sind die Texte, die vor dem Livegang freigegeben oder ersetzt werden müssen.',
);
out.push('2. Dann Seite für Seite. Jeder Text ist ein kleiner Block:');
out.push(
  '   - die Kennung in Fett (z. B. `BR-01.plans.nacht.steps.04.text`), der Status, der Ort auf der Seite und die Quelldatei mit Zeile;',
);
out.push(
  '   - **Aktuell:** der Text, wie er heute auf der Seite steht (wörtlich; „ / “ trennt Teile, die getrennt angezeigt werden; ‹…› wird automatisch gefüllt);',
);
out.push('   - **Vorschlag 1 / 2:** Vorformulierungen, nur wo es nötig schien;');
out.push(
  '   - **Hinweise:** was die Prüfungen zu diesem Text sagen (Bäcker-Prüfung, Livegang, Notizen im Code);',
);
out.push(
  '   - **Deine Fassung:** leer. Schreib hier deinen Text hinter den Doppelpunkt. „ok“ heißt: so lassen. Nichts eintragen heißt: noch nicht angesehen.',
);
out.push(
  '3. Wer lieber in einer Tabelle arbeitet: `docs/texte-durchsicht.tsv` hat dieselben Texte mit einer Spalte `deine_fassung`. Beides geht; bei Unterschieden gilt das Dokument.',
);
out.push(
  '4. Der Status: **Valentins Text** = von dir oder mit dir abgestimmt. **Entwurf** = noch nicht freigegeben (dabei steht, warum). **technisches Label** = Beschriftungen, Knöpfe, vorgelesene Bezeichnungen und Wörter in Zeichnungen, die beim Bauen entstanden sind.',
);
out.push(
  '5. Das Dokument lässt sich neu erzeugen (`npm run build`, dann `node scripts/texte-durchsicht.mjs`). Dabei bleiben deine Fassungen und die Vorschläge erhalten; nur „Aktuell“, Ort, Status und Hinweise werden neu geschrieben.',
);
out.push('');
out.push('## Zahlen');
out.push('');
out.push(
  `- Texte gesamt: **${total}** (davon ${fromBuild} aus dem Build ergänzt, die in der alten Textliste fehlten)`,
);
out.push(`- Valentins Text: ${count((r) => r.state === STATUS_VALENTIN)}`);
out.push(
  `- Entwurf: **${drafts}** (davon ${count((r) => r.status.startsWith('TODO'))} Platzhalter mit TODO)`,
);
out.push(`- technisches Label: ${count((r) => r.state === STATUS_LABEL)}`);
out.push(
  `- Texte mit Hinweisen: **${withHints}** (davon ${withFindings} mit einem Fund der Bäcker-Prüfung oder der Gesamt-Durchsicht)`,
);
out.push(`- heute sichtbare Entwürfe: **${visible.length}**`);
out.push('');
out.push(
  'Fund 23 der Bäcker-Prüfung (heißes Wasser aufs Blech) betrifft BR-08 Baguette. Das Rezept ist nicht veröffentlicht und steht deshalb nicht in diesem Dokument.',
);
out.push('');
out.push('## Heute sichtbare Entwürfe');
out.push('');
const markCounts = [...draftCarriers.entries()]
  .filter(([, c]) => c.length)
  .map(([title, c]) => `${PAGE[title].prefix} ${c.length}`);
const markTotal = [...draftCarriers.values()].reduce((sum, c) => sum + c.length, 0);
out.push(
  `Texte, die heute mit der Marke „entwurf“ oder mit einem sichtbaren TODO auf der Seite stehen (docs/livegang.md, „Muss vor dem Livegang“). Heute sind es ${markTotal} Marken (${markCounts.join(', ')}); eine Marke kann für mehrere Texte stehen, z. B. für alle Wörter einer Zeichnung. Diese zuerst freigeben oder ersetzen.`,
);
out.push('');
for (const r of visible)
  out.push(`- [\`${r.id}\`](#${anchor(r.id)}) · ${r.group} · ${esc(short(r.text))}`);
out.push('');
if (notInBuild.length) {
  out.push('## Im Build nicht gefunden');
  out.push('');
  out.push(
    'Diese Zeilen der alten Textliste stehen so nicht im Build von HEAD. Meist hat sich der Text geändert und die Liste nicht. Den heutigen Text findest du dann meist als eigenen Block „aus dem Build“ auf derselben Seite.',
  );
  out.push('');
  for (const r of notInBuild) out.push(`- \`${r.id}\` · ${esc(short(r.text))}`);
  out.push('');
}
let lastGroup;
let lastSection;
for (const r of rows) {
  if (r.group !== lastGroup) {
    const inGroup = rows.filter((x) => x.group === r.group);
    out.push(`## ${pageTitle(r.group)}`);
    out.push('');
    out.push(
      `${inGroup.length} Texte: ${inGroup.filter((x) => x.state === STATUS_VALENTIN).length} Valentins Text, ${inGroup.filter((x) => x.state === STATUS_DRAFT).length} Entwurf, ${inGroup.filter((x) => x.state === STATUS_LABEL).length} technisches Label.`,
    );
    out.push('');
    const shared = pageNotes.get(r.group) ?? [];
    if (shared.length) {
      out.push('Notizen im Code, die für viele Entwürfe dieser Seite gelten (englisch, wörtlich):');
      out.push('');
      for (const n of shared) out.push(`- ${esc(n)}`);
      out.push('');
    }
    lastGroup = r.group;
    lastSection = undefined;
  }
  if (r.section !== lastSection) {
    out.push(`### ${esc(r.section)}`);
    out.push('');
    lastSection = r.section;
  }
  const status = r.state === STATUS_DRAFT && r.why ? `${r.state}: ${r.why}` : r.state;
  out.push(
    `**\`${r.id}\`** · ${esc(status)} · ${esc(
      r.ort
        .split(' · ')
        .slice(0, r.origin === 'list' ? -1 : undefined)
        .join(' · ') || r.ort,
    )} · ${srcRef(r)} <a id="${anchor(r.id)}"></a>`,
  );
  out.push('');
  out.push(`- **Aktuell:** ${esc(r.text)}`);
  out.push(MARKER);
  const k = kept.get(r.id);
  if (k?.proposals.length) out.push(...k.proposals);
  out.push(`- **Hinweise:** ${r.hints.length ? r.hints.map(esc).join(' · ') : '–'}`);
  out.push(...(k?.own.length ? k.own : ['- **Deine Fassung:**']));
  out.push('');
}
const orphans = [...kept.entries()].filter(
  ([id, k]) => !ids.has(id) && (k.proposals.length || ownText(k.own)),
);
if (orphans.length) {
  out.push('## Einträge ohne aktuellen Text');
  out.push('');
  out.push(
    'Diese Kennungen gibt es nicht mehr (der Text wurde geändert oder entfernt). Deine Einträge bleiben hier stehen.',
  );
  out.push('');
  for (const [id, k] of orphans) {
    out.push(`**\`${id}\`** · nicht mehr im Build`);
    out.push('');
    out.push(MARKER);
    out.push(...k.proposals);
    out.push(...(k.own.length ? k.own : ['- **Deine Fassung:**']));
    out.push('');
  }
}
writeFileSync(DOC, out.join('\n'));
execFileSync('npx', ['prettier', '--write', DOC], { stdio: 'ignore' });

const cell = (s) =>
  String(s ?? '')
    .replace(/\t/g, '\\t')
    .replace(/\r?\n/g, '\\n');
const tsv = [
  [
    'id',
    'seite',
    'ort',
    'quelle',
    'status',
    'aktuell',
    'hinweise',
    'vorschlag_1',
    'vorschlag_2',
    'deine_fassung',
  ].join('\t'),
  ...rows.map((r) => {
    const k = kept.get(r.id);
    return [
      r.id,
      pageTitle(r.group),
      r.ort,
      r.path ? `${r.path}${r.line ? `:${r.line}` : ''}` : '',
      r.state === STATUS_DRAFT && r.why ? `${r.state}: ${r.why}` : r.state,
      r.text,
      r.hints.join(' · '),
      k ? proposalText(k.proposals, 1) : '',
      k ? proposalText(k.proposals, 2) : '',
      k ? ownText(k.own) : '',
    ]
      .map(cell)
      .join('\t');
  }),
].join('\n');
writeFileSync(TSV, tsv + '\n');

console.log(
  `texte-durchsicht: ${total} texts (${fromBuild} from the build), ${drafts} drafts, ${withHints} with hints, ${visible.length} visible drafts, ${notInBuild.length} list rows not in the build, ${orphans.length} orphans`,
);

function anchor(id) {
  return 't-' + id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
function short(s) {
  return s.length > 90 ? s.slice(0, 88) + ' …' : s;
}
function pageTitle(group) {
  if (group === 'Überall') return 'Überall (auf jeder Seite oder jeder Rezeptseite)';
  if (group === 'Mehl') return 'Mehl (MH-00)';
  if (group === 'Starter') return 'Starter (ST-00)';
  if (group === 'PDF') return 'PDF (Rezept zum Mitnehmen)';
  if (group === '404') return '404 (Seite nicht gefunden)';
  return group;
}
function gitHead() {
  if (process.env.TEXTE_HEAD) return process.env.TEXTE_HEAD;
  try {
    return execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim();
  } catch {
    return 'unbekannt';
  }
}

/**
 * Section "Wo ich Vorschläge gemacht habe" (TX2): how many texts carry a
 * proposal, per page, and the ten most important ones with a short reason.
 * Counts come from the proposals kept in the document; an id of the top list
 * that no longer exists is left out and reported on the console.
 */
function proposalSummary() {
  const TOP_PROPOSALS = [
    {
      id: 'ALL.site.site_notes.closing',
      why: 'Die Küchentemperatur zu deinen Zeiten fehlt (Bäcker-Prüfung, Fund 1). Ein Satz am Schlusssatz löst es für alle Rezepte. Die Zahl setzt du ein.',
    },
    {
      id: 'BR-01.plans.tag.steps.01.text',
      why: 'Plan „An einem Tag“: Die Fütterung am Vorabend fehlt (Fund 2). Derselbe Vorschlag steht bei allen 7 Rezepten.',
    },
    {
      id: 'BR-03.title',
      why: '„Roggenmischbrot“ ist der einzige Fund mit „falsch“ (Fund 10): Vorschlag „Weizenmischbrot“ oder „Mischbrot mit Roggen“, an allen Stellen mit dem Namen.',
    },
    {
      id: 'MH-00.mehle.fineprint',
      why: 'Der Leitsatz der Mehl-Seite gilt nur für helles Weizenmehl (Fund 26). Dazu gehört der Satz im Kopf:',
      more: ['MH-00.site.flour_page.protein'],
    },
    {
      id: 'BR-04.plans.nacht.steps.02.text',
      why: 'Saatenbrot über Nacht: Das Quellstück steht rund 17 h warm (Fund 14). Vorschlag 1 stellt es kühl, Vorschlag 2 setzt es erst morgens an.',
    },
    {
      id: 'BR-05.plans.tag.steps.02.text',
      why: 'Toast: Das Kochstück vom Vorabend gehört in den Kühlschrank (Fund 17).',
    },
    {
      id: 'BR-05.plans.nacht.steps.09.text',
      why: 'Toast über Nacht: 1–2 h am Morgen sind wahrscheinlich knapp (Fund 16). Der Vorschlag stellt die Höhe als Ziel nach vorn und lässt deine Zeit stehen.',
    },
    {
      id: 'BR-07.plans.tag.steps.05.text',
      why: 'Ciabatta: +70 % in etwa 4 h passen nicht zu den anderen Rezepten (Fund 21). Vorschlag „Stockgare warm“ mit deiner Temperatur.',
    },
    {
      id: 'START.faq.entries.07.answer',
      why: 'Fragen: Es fehlt, wann ein Starter wirklich weg muss (Fund 25). Dazu die Kerntemperatur als Zahl (Fund 29):',
      more: ['START.faq.entries.21.answer'],
    },
    {
      id: 'BR-06.loaf.sizeplaceholder',
      why: 'Maße von Focaccia und Ciabatta: Seit TF steht auf der Seite keine Maßzeile mehr, solange die Maße fehlen; das TODO steht nur noch in der Rezeptdatei. Deine Maße fehlen weiter. Ebenso fehlt der Tipp in drei PDFs (sie erscheinen bis dahin ohne Tipp):',
      more: [
        'BR-07.loaf.sizeplaceholder',
        'PDF.br-05-sauerteig-toast-an.tipp',
        'PDF.br-06-focaccia-an-einem.tipp',
        'PDF.br-07-ciabatta-an-einem.tipp',
      ],
    },
  ];
  const link = (id) => `[\`${id}\`](#${anchor(id)})`;
  const hasProposal = (r) => Boolean(kept.get(r.id) && proposalText(kept.get(r.id).proposals, 1));
  const perPage = new Map();
  for (const r of rows) {
    const page = pageTitle(r.group);
    const entry = perPage.get(page) ?? { withProposal: 0, all: 0 };
    entry.all += 1;
    if (hasProposal(r)) entry.withProposal += 1;
    perPage.set(page, entry);
  }
  const withProposal = rows.filter(hasProposal);
  const distinct = new Set(
    withProposal.map((r) => `${r.text}\u0000${proposalText(kept.get(r.id).proposals, 1)}`),
  ).size;
  const missing = [];
  const known = (id) => ids.has(id) || (missing.push(id), false);
  const lines = [
    '## Wo ich Vorschläge gemacht habe',
    '',
    `Vorschläge stehen bei **${withProposal.length} von ${total} Texten**. Viele Sätze stehen wortgleich in mehreren Rezepten, es sind deshalb nur ${distinct} verschiedene Formulierungen. Alle anderen Texte haben keinen Vorschlag, weil ich dort keinen Bedarf sehe.`,
    '',
    '- Vorschlag 1 ist immer die kleinste Änderung, Vorschlag 2 (wenn es einen gibt) die freiere Fassung.',
    '- ‹deine …› in einem Vorschlag heißt: Hier fehlt ein Wert, den nur du kennst. Ich habe keine Zahl erfunden.',
    '- Mengen, Zeiten und Temperaturen sind in allen Vorschlägen unverändert.',
    '- Wo keine Prüfung etwas gesagt hatte, steht der Grund für den Vorschlag unter „Hinweise“ („Textvorschlag, Grund …“).',
    '- Schnell finden: im Dokument nach „Vorschlag 1:“ suchen, oder in der Tabelle die Spalte `vorschlag_1` filtern.',
    '',
    '| Seite | Texte mit Vorschlag | Texte gesamt |',
    '| --- | --- | --- |',
    ...[...perPage].map(([page, n]) => `| ${page} | ${n.withProposal} | ${n.all} |`),
    '',
    'Die 10 wichtigsten:',
    '',
  ];
  let n = 0;
  for (const { id, why, more = [] } of TOP_PROPOSALS) {
    if (!known(id)) continue;
    const extra = more.filter(known);
    n += 1;
    lines.push(`${n}. ${link(id)}: ${why}${extra.length ? ' ' + extra.map(link).join(', ') : ''}`);
  }
  lines.push('');
  if (missing.length)
    console.warn(`texte-durchsicht: summary ids no longer in the document: ${missing.join(', ')}`);
  return lines;
}
