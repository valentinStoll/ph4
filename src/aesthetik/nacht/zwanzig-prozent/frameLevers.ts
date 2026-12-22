/**
 * Applies the chosen levers to one real page shown in a frame of the test
 * page /aesthetik/nacht/zwanzig-prozent/ (same origin). Styles come from
 * ./leverStyles; four levers also touch the framed document: Z-03 binds
 * figures to their units in text nodes, Z-05 builds the title block at the
 * foot, Z-06 the row to the neighbouring sheets, Z-08 notes the white before the
 * first letter of each large heading. Every change is taken back when
 * its lever is switched off. The site itself is untouched.
 */
import { EDGE_HEADINGS, GUIDE_FLAG, LEVER_STYLE_SHEET, leverFlag } from './leverStyles';
import type { LeverId } from './levers';

/** One sheet of the site, in the order of the menu. */
export interface SheetLink {
  code: string;
  title: string;
  href: string;
  /** "MM/JJJJ" of its last change. */
  stand: string;
}

export interface FrameConfig {
  homeHref: string;
  privacyHref: string;
  githubHref: string;
  /** "MM/JJJJ" of this build, for pages without a date of their own. */
  siteStand: string;
  sheets: SheetLink[];
}

/** Id of the <style> element in a framed document. */
export const STYLE_ID = 'nacht-zwanzig-prozent';
const MADE = 'data-zp-made';
const NBSP = '\u00a0';
const UNITS = 'kg|g|ml|l|h|min|cm|mm|µm|°C|%';
/** Text these rules leave alone: drawings, the hand, labels in mono, tables of amounts. */
const SKIP_TEXT =
  'script, style, svg, template, input, textarea, dl, .parts-list, .schedule, [class*="margin-note"], .t-hand, .t-mono, .visually-hidden';

interface TextChange {
  node: Text;
  original: string;
}

const textChanges = new WeakMap<Document, TextChange[]>();

/**
 * White before the ink of a capital in Big Shoulders Display 900, in em
 * (measured in the browser, 2026-12-22). Letters not listed start with a
 * straight stem: 0.04 em.
 */
const LEFT_BEARING: Record<string, number> = {
  A: 0.01,
  C: 0.035,
  G: 0.035,
  O: 0.035,
  Q: 0.035,
  S: 0.025,
  T: 0.006,
  V: 0.01,
  W: 0.017,
  Y: 0.01,
  Z: 0.018,
  Ü: 0.031,
  Ö: 0.035,
  Ä: 0.01,
};
const STEM_BEARING = 0.04;

function noteEdges(framed: Document) {
  for (const heading of framed.querySelectorAll<HTMLElement>(EDGE_HEADINGS)) {
    const first = heading.textContent?.trim().charAt(0).toUpperCase() ?? '';
    heading.style.setProperty('--zp-edge', `${LEFT_BEARING[first] ?? STEM_BEARING}em`);
  }
}

/** A framed document was swapped for another page: what was noted about the old one is void. */
export function forgetPage(framed: Document) {
  textChanges.delete(framed);
}

/** A fixed space between a figure and its unit, so a line never ends between them. */
export function bindUnits(text: string): string {
  return text
    .replace(new RegExp(`(\\d) (?=(?:${UNITS})(?![A-Za-zÄÖÜäöüß]))`, 'g'), `$1${NBSP}`)
    .replace(/\b(ca\.|etwa|mind\.) (?=\d)/g, `$1${NBSP}`)
    .replace(/\bz\. ?B\./g, `z.${NBSP}B.`);
}

function restoreText(framed: Document) {
  for (const change of textChanges.get(framed) ?? []) change.node.data = change.original;
  textChanges.delete(framed);
}

function rewriteText(framed: Document) {
  restoreText(framed);
  const main = framed.querySelector('main');
  if (!main) return;
  const changes: TextChange[] = [];
  const walker = framed.createTreeWalker(main, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (!node.parentElement || node.parentElement.closest(SKIP_TEXT)) continue;
    const next = bindUnits(node.data);
    if (next === node.data) continue;
    changes.push({ node, original: node.data });
    node.data = next;
  }
  textChanges.set(framed, changes);
}

function element<K extends keyof HTMLElementTagNameMap>(
  framed: Document,
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const made = framed.createElement(tag);
  made.className = className;
  if (text !== undefined) made.textContent = text;
  return made;
}

const samePath = (a: string, b: string) => a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

function currentSheet(framed: Document, config: FrameConfig): SheetLink | undefined {
  const path = framed.location.pathname;
  return config.sheets.find((sheet) => samePath(sheet.href, path));
}

/** The three fields of the title block: sheet, title, date. Only what the site already knows. */
function footFields(framed: Document, config: FrameConfig): [string, string][] {
  const sheet = currentSheet(framed, config);
  if (sheet) {
    return [
      ['blatt', sheet.code],
      ['titel', sheet.title],
      ['stand', sheet.stand],
    ];
  }
  if (samePath(framed.location.pathname, config.homeHref)) {
    return [
      ['blatt', 'Start'],
      ['blätter', String(config.sheets.length)],
      ['stand', config.siteStand],
    ];
  }
  const heading = framed.querySelector('h1')?.textContent?.trim() ?? '';
  return [
    ['blatt', '–'],
    ['titel', heading],
    ['stand', config.siteStand],
  ];
}

function buildFoot(framed: Document, config: FrameConfig): HTMLElement {
  const foot = element(framed, 'footer', 'zp-foot');
  foot.setAttribute(MADE, 'foot');

  const head = element(framed, 'div', 'zp-foot__head');
  const mark = element(framed, 'a', 'zp-foot__mark', 'pH4');
  mark.href = config.homeHref;
  mark.setAttribute('aria-label', 'pH4, zur Startseite');
  const fields = element(framed, 'dl', 'zp-foot__fields');
  for (const [label, value] of footFields(framed, config)) {
    const field = element(framed, 'div', 'zp-foot__field');
    field.append(element(framed, 'dt', '', label), element(framed, 'dd', '', value));
    fields.append(field);
  }
  head.append(mark, fields);

  const body = element(framed, 'div', 'zp-foot__body');
  const sheetsCell = element(framed, 'nav', 'zp-foot__sheets-cell');
  sheetsCell.setAttribute('aria-label', 'Alle Blätter');
  const list = element(framed, 'ul', 'zp-foot__sheets');
  const here = currentSheet(framed, config);
  for (const sheet of config.sheets) {
    const row = framed.createElement('li');
    const link = framed.createElement('a');
    link.href = sheet.href;
    if (sheet === here) link.setAttribute('aria-current', 'page');
    const code = element(framed, 'span', 'zp-foot__code', sheet.code);
    code.setAttribute('aria-hidden', 'true');
    link.append(code, element(framed, 'span', 'zp-foot__name', sheet.title));
    row.append(link);
    list.append(row);
  }
  sheetsCell.append(element(framed, 'p', 'zp-foot__label', 'alle blätter'), list);

  const links = element(framed, 'ul', 'zp-foot__links');
  for (const [label, href] of [
    ['datenschutz', config.privacyHref],
    ['github', config.githubHref],
  ]) {
    const row = framed.createElement('li');
    const link = framed.createElement('a');
    link.href = href;
    link.textContent = label;
    row.append(link);
    links.append(row);
  }
  body.append(sheetsCell, links);
  foot.append(head, body);
  return foot;
}

function buildNext(framed: Document, config: FrameConfig): HTMLElement | null {
  const here = currentSheet(framed, config);
  if (!here) return null;
  const index = config.sheets.indexOf(here);
  const nav = element(framed, 'nav', 'zp-next');
  nav.setAttribute(MADE, 'next');
  nav.setAttribute('aria-label', 'Blatt davor und Blatt danach');
  const neighbours: ['prev' | 'next', string, SheetLink | undefined][] = [
    ['prev', 'blatt davor', config.sheets[index - 1]],
    ['next', 'nächstes blatt', config.sheets[index + 1]],
  ];
  for (const [side, label, sheet] of neighbours) {
    if (!sheet) continue;
    const link = element(framed, 'a', `zp-next__link zp-next__link--${side}`);
    link.href = sheet.href;
    link.append(
      element(framed, 'span', 'zp-next__label', side === 'prev' ? `← ${label}` : `${label} →`),
      element(framed, 'span', 'zp-next__code', sheet.code),
      element(framed, 'span', 'zp-next__name', sheet.title),
    );
    nav.append(link);
  }
  return nav;
}

/** Puts a made element before or after the real footer, or takes it away. */
function place(
  framed: Document,
  name: 'foot' | 'next',
  wanted: boolean,
  build: () => HTMLElement | null,
) {
  const existing = framed.querySelector(`[${MADE}="${name}"]`);
  if (!wanted) return existing?.remove();
  if (existing) return;
  const footer = framed.querySelector('.site-footer');
  const made = build();
  if (!footer || !made) return;
  if (name === 'foot') footer.after(made);
  else footer.before(made);
}

/**
 * Brings one framed page to the given set of levers. Safe to call again and
 * again; with an empty set the page is as the site serves it.
 */
export function applyLevers(
  framed: Document,
  active: ReadonlySet<LeverId>,
  config: FrameConfig,
  guide = false,
) {
  if (!framed.head || !framed.body) return;
  let style = framed.getElementById(STYLE_ID);
  if (!style) {
    style = framed.createElement('style');
    style.id = STYLE_ID;
    style.textContent = LEVER_STYLE_SHEET;
    framed.head.append(style);
  }
  const flags = [...active].map(leverFlag);
  if (guide) flags.push(GUIDE_FLAG);
  const root = framed.documentElement;
  if (flags.length > 0) root.setAttribute('data-zp', flags.join(' '));
  else root.removeAttribute('data-zp');

  const wantText = active.has('Z-03');
  if (wantText !== textChanges.has(framed)) {
    if (wantText) rewriteText(framed);
    else restoreText(framed);
  }

  if (active.has('Z-08')) noteEdges(framed);
  place(framed, 'foot', active.has('Z-05'), () => buildFoot(framed, config));
  place(framed, 'next', active.has('Z-06'), () => buildNext(framed, config));
}
