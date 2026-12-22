/**
 * "Die Zeile geht auf" (ideas round I-02, version b; Valentin 2026-12-19): on
 * the way from a row of the recipe list to its recipe page the two rules of
 * the row travel to the upper and the lower edge (the score that opens in the
 * oven) and the name walks to its place in the recipe head. Back runs
 * backwards and the list stands on the row one left. Every other page change
 * keeps the blue wipe (src/lib/pageWipe.ts). Styles: src/styles/row-opens.css.
 *
 * Timeline (open): 0 to 0.35s the rules part and everything above and below
 * leaves with them, the name stays. 0.35 to 0.7s name and code travel. 0.7 to
 * 1.05s the rest of the recipe page sweeps in.
 *
 * The name travels as the recipe head sets it: what moves are the lines of
 * the head itself (one piece per line; the hyphen of a broken word is a piece
 * of its own). Every line starts on its own letters in the row, at the row's
 * font size, and ends on the head, scaled uniformly, in one run without a
 * second step. A name the head breaks therefore breaks on the way, at the
 * pace of the whole movement (Valentin, 2026-12-19): the lines part from the
 * row's one line into the head's lines over the same time and with the same
 * curve (a carriage return: down first, then in to the margin), and the
 * hyphen comes up with them. Row name and head name are the
 * same text in the same face and weight; if they ever differ, the block
 * travels as one with the head's breaks.
 *
 * The listener runs in the capture phase, before the blue wipe, and keeps the
 * event from it on this one way only. Only `transform`, `clip-path` and
 * `opacity` are animated. Browsers without the View Transitions API and
 * reduced motion: the wipe, as everywhere else.
 */
import type {
  TransitionBeforePreparationEvent,
  TransitionBeforeSwapEvent,
} from 'astro:transitions/client';
import { MOBILE_QUERY, REDUCED_MOTION_QUERY } from './pageInit';

const ROW = '[data-recipe-row]';
const HALF_MS = 350;
/** sessionStorage: `{ row, active }` as pathnames: the row one left through and, on phones, the
 * row that showed its photo then (way back). */
const LEFT_KEY = 'ph4-row-opens';
/** On <html> while the view transition runs: `open` or `close` (row-opens.css). */
const RUN_ATTRIBUTE = 'data-row-opens';

type Run = 'open' | 'close';

const root = document.documentElement;
const reducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const token = (name: string, fallback: string) =>
  getComputedStyle(root).getPropertyValue(name).trim() || fallback;
const sweep = () => token('--ease-sweep', 'cubic-bezier(0.65, 0, 0.35, 1)');
const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
const done = (animations: Animation[]) =>
  Promise.allSettled(animations.map((animation) => animation.finished));

interface Cut {
  /** Viewport y of the upper rule and of the lower rule, and the rule's width. */
  top: number;
  bottom: number;
  rule: number;
  upper: HTMLElement;
  lower: HTMLElement;
  /** Everything before and after the row's list item that is on screen. */
  before: HTMLElement[];
  after: HTMLElement[];
  restore: () => void;
}

/**
 * Lifts the two rules of a row off the list: the list item's own top rule and
 * the top rule of the next item (the last item has its own bottom rule) are
 * made transparent and replaced by two fixed bars at the same place.
 */
function cutAt(row: HTMLElement): Cut | null {
  const item = row.closest<HTMLElement>('li');
  if (!item) return null;
  const next = item.nextElementSibling as HTMLElement | null;
  const box = item.getBoundingClientRect();
  const rule = parseFloat(getComputedStyle(item).borderTopWidth) || 2;
  const top = box.top;
  const bottom = next ? next.getBoundingClientRect().top : box.bottom - rule;
  const bar = (y: number) => {
    const element = document.createElement('div');
    element.className = 'row-opens-rule';
    element.setAttribute('aria-hidden', 'true');
    element.style.cssText = `left:${box.left}px;top:${y}px;width:${box.width}px;height:${rule}px`;
    document.body.append(element);
    return element;
  };
  const upper = bar(top);
  const lower = bar(bottom);
  item.style.borderTopColor = 'transparent';
  if (next) next.style.borderTopColor = 'transparent';
  else item.style.borderBottomColor = 'transparent';

  const before: HTMLElement[] = [];
  const after: HTMLElement[] = [];
  const onScreen = (element: Element): element is HTMLElement => {
    if (!(element instanceof HTMLElement) || element.classList.contains('row-opens-rule'))
      return false;
    if (getComputedStyle(element).position === 'fixed') return false;
    const rect = element.getBoundingClientRect();
    return rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
  };
  for (let node: HTMLElement | null = item; node && node !== document.body;) {
    for (let s = node.previousElementSibling; s; s = s.previousElementSibling) {
      if (onScreen(s)) before.push(s);
    }
    for (let s = node.nextElementSibling; s; s = s.nextElementSibling) {
      if (onScreen(s)) after.push(s);
    }
    node = node.parentElement;
  }

  const restore = () => {
    upper.remove();
    lower.remove();
    item.style.borderTopColor = '';
    item.style.borderBottomColor = '';
    if (next) next.style.borderTopColor = '';
    [...before, ...after].forEach((element) => (element.style.transform = ''));
  };
  return { top, bottom, rule, upper, lower, before, after, restore };
}

/** Distances that take the upper rule to the top edge and the lower rule to the bottom edge. */
const travel = (cut: Cut) => ({
  up: -(cut.top + cut.rule),
  down: window.innerHeight - cut.bottom,
});

const shift = (elements: HTMLElement[], from: number, to: number, duration: number) =>
  elements.map((element) =>
    element.animate(
      [{ transform: `translateY(${from}px)` }, { transform: `translateY(${to}px)` }],
      { duration, easing: sweep(), fill: 'forwards' },
    ),
  );

/** Ends the run once the animations of the view transition are over. */
async function afterViewTransition(work: () => void) {
  await nextFrame();
  await nextFrame();
  const running = document
    .getAnimations()
    .filter((animation) =>
      (animation.effect as KeyframeEffect | null)?.pseudoElement?.startsWith('::view-transition'),
    );
  await Promise.race([done(running), new Promise((resolve) => setTimeout(resolve, 1200))]);
  work();
}

/* ---------- the name travels: one piece per line of the recipe head ---------- */

const NAME_PARTNER = 'row-opens-name';
const CODE_PARTNER = 'row-opens-code';
/** row-opens.css lists the piece names up to this number. */
const MAX_PIECES = 8;
const HEAD_NAME = '.page-hero__name';
const HEAD_CODE = '.page-hero__code';
const BREAK_WITHOUT_HYPHEN = /[\s\-\u2010-\u2014/]/;
const HYPHENS = ['\u2010', '-'];

/** One visible letter: where it stands on screen and how tall its font box is. */
interface Glyph {
  char: string;
  /** Index in the element's text, to see whether two letters are neighbours. */
  index: number;
  left: number;
  right: number;
  top: number;
  height: number;
}

/** Every painted letter of an element, in reading order (collapsed white space has no box). */
function glyphsOf(element: Element): Glyph[] {
  const glyphs: Glyph[] = [];
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let index = 0;
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent ?? '';
    for (let offset = 0; offset < text.length; offset += 1, index += 1) {
      range.setStart(node, offset);
      range.setEnd(node, offset + 1);
      // A soft hyphen (the long names, src/lib/titleBreaks.ts) is no letter.
      // Where the head breaks there, the letter before it takes the hyphen's
      // box, as at an automatic break (see below).
      if (text[offset] === '\u00AD') {
        const shown = [...range.getClientRects()].find((rect) => rect.width > 0);
        const before = glyphs.at(-1);
        if (shown && before) before.right = Math.max(before.right, shown.right);
        index -= 1;
        continue;
      }
      // The first letter after an automatic hyphen has two boxes (the hyphen at
      // the end of the line above and the letter itself): the letter is the last.
      const box = [...range.getClientRects()]
        .filter((rect) => rect.width > 0 && rect.height > 0)
        .at(-1);
      if (!box) continue;
      glyphs.push({
        char: text[offset],
        index,
        left: box.left,
        right: box.right,
        top: box.top,
        height: box.height,
      });
    }
  }
  return glyphs;
}

/** The letters of an element, line by line. */
function linesOf(glyphs: Glyph[]): Glyph[][] {
  const lines: Glyph[][] = [];
  for (const glyph of glyphs) {
    const line = lines.at(-1);
    if (line && Math.abs(line[0].top - glyph.top) < glyph.height / 2) line.push(glyph);
    else lines.push([glyph]);
  }
  return lines;
}

interface Piece {
  /** view-transition-name of the piece. */
  name: string;
  part: 'name' | 'code';
  /** A line of the head, or the hyphen the head sets at the end of a line. */
  kind: 'line' | 'hyphen';
  /**
   * The letter of the part this piece hangs on, counted over its visible
   * letters: a line starts on its first letter, a hyphen after its line's last.
   */
  letter: number;
  /** Distance from the piece's left edge to that letter's left edge in the head. */
  letterOffset: number;
  /** Where the piece stands in the head (viewport), and the height of its font box. */
  left: number;
  top: number;
  height: number;
  /** Where the first letter of its part (name or code) stands in the head. */
  originLeft: number;
  originTop: number;
}

/**
 * Lays one element per line of `head` (name or code of the recipe head) over
 * its letters and names it for the view transition. A line that ends inside
 * a word carries the hyphen the head shows there.
 */
function piecesOf(head: HTMLElement, part: Piece['part'], firstNumber: number): Piece[] {
  const glyphs = glyphsOf(head);
  if (!glyphs.length) return [];
  const style = getComputedStyle(head);
  const pieces: Piece[] = [];
  const origin = glyphs[0];
  const letters = glyphs.filter(isLetter);
  const lay = (
    text: string,
    kind: Piece['kind'],
    hangsOn: Glyph,
    left: number,
    top: number,
    height: number,
  ) => {
    const element = document.createElement('span');
    const name = `row-opens-piece-${firstNumber + pieces.length}`;
    element.className = 'row-opens-piece';
    element.setAttribute('aria-hidden', 'true');
    element.dataset.rowOpensPiece = kind === 'hyphen' ? 'hyphen' : part;
    element.textContent = text;
    Object.assign(element.style, {
      left: `${left + window.scrollX}px`,
      top: `${top + window.scrollY}px`,
      fontFamily: style.fontFamily,
      fontWeight: style.fontWeight,
      fontSize: style.fontSize,
      lineHeight: `${height}px`,
      letterSpacing: style.letterSpacing,
      textTransform: style.textTransform,
      color: style.color,
      viewTransitionName: name,
    });
    document.body.append(element);
    const piece: Piece = {
      name,
      part,
      kind,
      letter: letters.indexOf(hangsOn),
      letterOffset: hangsOn.left - left,
      left,
      top,
      height,
      originLeft: origin.left,
      originTop: origin.top,
    };
    pieces.push(piece);
    return { element, piece };
  };
  const lines = linesOf(glyphs);
  lines.forEach((line, lineIndex) => {
    const first = line[0];
    const last = line.at(-1)!;
    const firstLetter = line.find(isLetter) ?? first;
    const text = line.map((glyph) => glyph.char).join('');
    lay(text, 'line', firstLetter, first.left, first.top, first.height);
    const next = lines[lineIndex + 1]?.[0];
    const brokenWord =
      next && next.index === last.index + 1 && !BREAK_WITHOUT_HYPHEN.test(last.char);
    if (!brokenWord) return;
    // The browser sets the hyphen of a broken word itself (U+2010 where the
    // face has it, else the hyphen-minus); the box of the last letter includes
    // it. The hyphen is a piece of its own, flush with the end of the line:
    // the one whose width fits the room the head leaves after the letters.
    const lineEnd = last.right;
    const { element, piece } = lay(HYPHENS[0], 'hyphen', last, lineEnd, first.top, first.height);
    const lettersWidth = widthOf(text, element);
    const room = lineEnd - first.left - lettersWidth;
    const fit = HYPHENS.map((hyphen) => ({ hyphen, width: widthOf(hyphen, element) })).sort(
      (one, other) => Math.abs(one.width - room) - Math.abs(other.width - room),
    )[0];
    element.textContent = fit.hyphen;
    piece.left = lineEnd - fit.width;
    piece.letterOffset = 0;
    element.style.left = `${piece.left + window.scrollX}px`;
  });
  return pieces;
}

/** A painted glyph that is not white space. */
const isLetter = (glyph: Glyph) => glyph.char.trim() !== '';

/** Width of a text set in the type of a piece. */
function widthOf(text: string, piece: HTMLElement): number {
  const before = piece.textContent;
  piece.textContent = text;
  const { width } = piece.getBoundingClientRect();
  piece.textContent = before;
  return width;
}

/** Name and code of the recipe head on screen, as pieces; they take the place of the head's own text. */
function headPieces(): Piece[] {
  const name = document.querySelector<HTMLElement>(HEAD_NAME);
  const code = document.querySelector<HTMLElement>(HEAD_CODE);
  if (!name || !code) return [];
  const box = name.getBoundingClientRect();
  if (box.bottom <= 0 || box.top >= window.innerHeight) return [];
  const codePieces = piecesOf(code, 'code', 1);
  const pieces = [...codePieces, ...piecesOf(name, 'name', 1 + codePieces.length)];
  if (pieces.length > MAX_PIECES) {
    removePieces();
    return [];
  }
  name.style.viewTransitionName = NAME_PARTNER;
  code.style.viewTransitionName = CODE_PARTNER;
  return pieces;
}

function removePieces() {
  document.querySelectorAll('.row-opens-piece').forEach((piece) => piece.remove());
  document
    .querySelectorAll<HTMLElement>(`${HEAD_NAME}, ${HEAD_CODE}`)
    .forEach((element) => (element.style.viewTransitionName = ''));
}

type RowGlyphs = Record<Piece['part'], Glyph[]>;

const rowGlyphs = (row: HTMLElement): RowGlyphs => ({
  name: glyphsOf(row.querySelector('.recipe-row__name')!),
  code: glyphsOf(row.querySelector('.recipe-row__code')!),
});

/** True when row and head show the same letters, so every piece finds its letters in the row. */
function sameLetters(pieces: Piece[], row: RowGlyphs, part: Piece['part']): boolean {
  const most = Math.max(
    -1,
    ...pieces.filter((piece) => piece.part === part).map((piece) => piece.letter),
  );
  return most < row[part].filter(isLetter).length;
}

/** Steps of the way between row and head; between two steps the browser interpolates. */
const WAY_STEPS = 20;

/**
 * The way of one piece from the row (first keyframe) to the head (last), as
 * keyframes for its view-transition group. Progress runs evenly from 0 to 1
 * over the keyframes; the curve of the whole movement is the animation's own.
 *
 * The part (name or code) travels as one block: its first letter goes straight
 * from the row to the head and the font size grows or shrinks evenly. Inside
 * the block every line starts on its own letters in the row (`onLetters`) and
 * ends on its place in the head. A line that the head sets below the row's
 * line makes a carriage return on the way: it drops first and comes in to the
 * left margin late, so its letters never run through the line above; both
 * start with the travel and end with it. The hyphen of a broken word rides
 * behind the last letter of its line and comes up as the next line leaves.
 * Without matching letters the block keeps the head's breaks all the way.
 */
function wayOf(piece: Piece, row: RowGlyphs, onLetters: boolean): Keyframe[] | undefined {
  const start = row[piece.part][0];
  if (!start) return undefined;
  const rowScale = start.height / piece.height;
  const inHead = { x: piece.left - piece.originLeft, y: piece.top - piece.originTop };
  const letter = onLetters ? row[piece.part].filter(isLetter)[piece.letter] : undefined;
  const hyphen = piece.kind === 'hyphen';
  // Where the piece stands inside the block at the row, in the head's measure.
  const inRow = letter
    ? {
        x:
          ((hyphen ? letter.right : letter.left - rowScale * piece.letterOffset) - start.left) /
          rowScale,
        y: (letter.top - start.top) / rowScale,
      }
    : inHead;
  const returns = Math.abs(inHead.y - inRow.y) > piece.height / 2;
  const mix = (from: number, to: number, share: number) => from + (to - from) * share;
  const keyframes: Keyframe[] = [];
  for (let step = 0; step <= WAY_STEPS; step += 1) {
    const progress = step / WAY_STEPS;
    const drop = returns ? 1 - (1 - progress) ** 4 : progress;
    const comeIn = returns ? progress ** 4 : progress;
    const scale = mix(rowScale, 1, progress);
    const left =
      mix(start.left, piece.originLeft, progress) + scale * mix(inRow.x, inHead.x, comeIn);
    const top = mix(start.top, piece.originTop, progress) + scale * mix(inRow.y, inHead.y, drop);
    keyframes.push({
      offset: progress,
      easing: 'linear',
      // The last keyframe is the piece's own place, as the view transition holds it.
      transform:
        step === WAY_STEPS
          ? `translate(${piece.left}px, ${piece.top}px) scale(1)`
          : `translate(${left}px, ${top}px) scale(${scale})`,
      opacity: hyphen && letter ? progress ** 2 : 1,
    });
  }
  return keyframes;
}

/** Moves the pieces between the row and the head, once the view transition has its pictures. */
function travelPieces(
  transition: ViewTransition | undefined,
  pieces: Piece[],
  row: RowGlyphs,
  direction: Run,
) {
  if (!transition || !pieces.length) return;
  const easing = sweep();
  void transition.ready.then(
    () => {
      const onLetters = {
        name: sameLetters(pieces, row, 'name'),
        code: sameLetters(pieces, row, 'code'),
      };
      for (const piece of pieces) {
        const way = wayOf(piece, row, onLetters[piece.part]);
        if (!way) continue;
        // Back runs the same way backwards.
        const keyframes =
          direction === 'open'
            ? way
            : [...way]
                .reverse()
                .map((keyframe, step) => ({ ...keyframe, offset: step / WAY_STEPS }));
        root.animate(keyframes, {
          pseudoElement: `::view-transition-group(${piece.name})`,
          duration: HALF_MS,
          delay: direction === 'open' ? 0 : HALF_MS,
          easing,
          fill: 'both',
        });
      }
    },
    () => undefined,
  );
}

let viewTransition: ViewTransition | undefined;
document.addEventListener('astro:before-swap', (event) => {
  viewTransition = (event as TransitionBeforeSwapEvent).viewTransition;
});

/** Marks the row as the one that opens; `partner` hides its name and code under the pieces. */
function mark(row: HTMLElement, partner: boolean) {
  if (partner) {
    row.querySelector<HTMLElement>('.recipe-row__name')!.style.viewTransitionName = NAME_PARTNER;
    row.querySelector<HTMLElement>('.recipe-row__code')!.style.viewTransitionName = CODE_PARTNER;
  }
  row.classList.add('row-opens-chosen');
}

let pendingClose: { active?: string; pieces: Piece[] } | undefined;

const pathOf = (row: HTMLElement) => new URL(row.getAttribute('href')!, location.href).pathname;

/**
 * Phones: the row at the middle of the screen shows its photo, picked by the
 * observer of RecipeList from the rows' places on screen. While the list is
 * open the rows are moved, so the observer would pick another row and the
 * list would jump under the animation. For the run the photo is held on one
 * row by a class (row-opens.css) and `data-active` has no effect.
 * `activePath` names that row (way back); without it, it is the row that
 * shows its photo now. Returns the held row.
 */
function freezeActiveRow(row: HTMLElement, activePath?: string): HTMLElement | undefined {
  const list = row.closest<HTMLElement>('[data-recipe-list]');
  if (!list || !window.matchMedia(MOBILE_QUERY).matches) return undefined;
  const rows = [...list.querySelectorAll<HTMLElement>(ROW)];
  const active = activePath
    ? rows.find((candidate) => pathOf(candidate) === activePath)
    : rows.find((candidate) => candidate.hasAttribute('data-active'));
  list.classList.add('row-opens-still');
  rows.forEach((candidate) => candidate.classList.toggle('row-opens-active', candidate === active));
  return active;
}

/** Hands the photo back to RecipeList, on the row that held it. */
function releaseActiveRow(row: HTMLElement) {
  const list = row.closest<HTMLElement>('[data-recipe-list]');
  if (!list?.classList.contains('row-opens-still')) return;
  list.querySelectorAll<HTMLElement>(ROW).forEach((candidate) => {
    candidate.toggleAttribute('data-active', candidate.classList.contains('row-opens-active'));
    candidate.classList.remove('row-opens-active');
  });
  list.classList.remove('row-opens-still');
}

function openRow(event: TransitionBeforePreparationEvent, row: HTMLElement) {
  const active = freezeActiveRow(row);
  const cut = cutAt(row);
  if (!cut) return;
  mark(row, true);
  const { up, down } = travel(cut);
  const parting = [
    ...shift([cut.upper, ...cut.before], 0, up, HALF_MS),
    ...shift([cut.lower, ...cut.after], 0, down, HALF_MS),
  ];
  try {
    sessionStorage.setItem(
      LEFT_KEY,
      JSON.stringify({ row: pathOf(row), active: active && pathOf(active) }),
    );
  } catch {
    // Storage blocked: the way back uses the wipe.
  }
  const load = event.loader;
  event.loader = async () => {
    try {
      await Promise.all([load(), done(parting)]);
    } catch (error) {
      cut.restore();
      throw error;
    }
    // The swap copies the attributes of the new <html>; the recipe title must
    // not sweep in again, it is the element that travels.
    const incoming = event.newDocument;
    incoming.documentElement.setAttribute(RUN_ATTRIBUTE, 'open');
    const title = incoming.querySelector('.page-hero__name');
    title?.setAttribute('data-revealed', '');
    title?.setAttribute('data-reveal-done', '');
    root.setAttribute(RUN_ATTRIBUTE, 'open');
    run = 'open';
    openedFrom = rowGlyphs(row);
  };
}

let openedFrom: RowGlyphs | undefined;

// Way in: the recipe page is swapped in. Before the new picture is taken, its
// name and code are laid out as pieces; they start on the letters of the row.
document.addEventListener('astro:after-swap', () => {
  if (run !== 'open' || !openedFrom) return;
  travelPieces(viewTransition, headPieces(), openedFrom, 'open');
  openedFrom = undefined;
});

let run: Run | undefined;

function closeRow(event: TransitionBeforePreparationEvent, left: Left) {
  const rowPath = left.row;
  const load = event.loader;
  event.loader = async () => {
    await load();
    const incoming = event.newDocument;
    const row = [...incoming.querySelectorAll<HTMLAnchorElement>(ROW)].find(
      (link) => pathOf(link) === rowPath,
    );
    if (!row) return;
    // The head of the page one leaves is cut into its pieces now; where they
    // travel to is known once the list stands (after the swap).
    const pieces = headPieces();
    mark(row, pieces.length > 0);
    incoming.documentElement.setAttribute(RUN_ATTRIBUTE, 'close');
    root.setAttribute(RUN_ATTRIBUTE, 'close');
    run = 'close';
    pendingClose = { active: left.active, pieces };
  };
}

// Way back: the list is swapped in and scrolled to where it was. Before the
// new picture is taken, open it at the row; after the transition, close it.
document.addEventListener('astro:after-swap', () => {
  if (run !== 'close' || !pendingClose) return;
  const row = document.querySelector<HTMLElement>(`${ROW}.row-opens-chosen`);
  const { active, pieces } = pendingClose;
  pendingClose = undefined;
  // The list stands as it stood when one left: same scroll position (the
  // router has restored it), same row with its photo.
  if (row) freezeActiveRow(row, active);
  if (row) travelPieces(viewTransition, pieces, rowGlyphs(row), 'close');
  const cut = row && cutAt(row);
  if (!row || !cut) return;
  const { up, down } = travel(cut);
  const open = (elements: HTMLElement[], by: number) =>
    elements.forEach((element) => (element.style.transform = `translateY(${by}px)`));
  open([cut.upper, ...cut.before], up);
  open([cut.lower, ...cut.after], down);
  closing = { row, cut, up, down };
});

let closing: { row: HTMLElement; cut: Cut; up: number; down: number } | undefined;

function endRun() {
  removePieces();
  root.removeAttribute(RUN_ATTRIBUTE);
  run = undefined;
}

document.addEventListener('astro:page-load', () => {
  if (run === 'open') {
    void afterViewTransition(endRun);
  } else if (run === 'close') {
    const state = closing;
    closing = undefined;
    void afterViewTransition(async () => {
      endRun();
      if (!state) return;
      const { row, cut, up, down } = state;
      const together = [
        ...shift([cut.upper, ...cut.before], up, 0, HALF_MS),
        ...shift([cut.lower, ...cut.after], down, 0, HALF_MS),
      ];
      await done(together);
      together.forEach((animation) => animation.cancel());
      cut.restore();
      row.classList.remove('row-opens-chosen');
      releaseActiveRow(row);
      row
        .querySelectorAll<HTMLElement>('.recipe-row__name, .recipe-row__code')
        .forEach((element) => (element.style.viewTransitionName = ''));
    });
  }
});

interface Left {
  row: string;
  active?: string;
}

/** What was stored on the way in, if this navigation is the way back from that recipe. */
function rowToCloseAt(event: TransitionBeforePreparationEvent): Left | undefined {
  if (event.direction !== 'back') return undefined;
  try {
    const left = JSON.parse(sessionStorage.getItem(LEFT_KEY) ?? 'null') as Partial<Left> | null;
    return left?.row && left.row === event.from.pathname
      ? { row: left.row, active: left.active }
      : undefined;
  } catch {
    return undefined;
  }
}

document.addEventListener(
  'astro:before-preparation',
  (event) => {
    if (reducedMotion() || !('startViewTransition' in document)) return;
    const source = event.sourceElement;
    const row = source instanceof Element ? source.closest<HTMLElement>(ROW) : null;
    if (row && event.navigationType !== 'traverse') {
      // This one way belongs to the opening row: the blue wipe does not see the event.
      event.stopImmediatePropagation();
      openRow(event, row);
      return;
    }
    const left = rowToCloseAt(event);
    if (left) {
      event.stopImmediatePropagation();
      closeRow(event, left);
    }
  },
  true,
);
