/**
 * I-02 "Die Zeile geht auf": page change from a row of the recipe list to its
 * recipe page (and back, version b). See RowOpens.astro for the timeline.
 *
 * The listener runs in the capture phase, before the blue wipe
 * (src/lib/pageWipe.ts), and keeps the event from it on this one way only;
 * pageWipe.ts itself is not changed. Only `transform`, `clip-path` and
 * `opacity` are animated. Everything is measured once, at the click.
 */
import type { TransitionBeforePreparationEvent } from 'astro:transitions/client';
import { MOBILE_QUERY, REDUCED_MOTION_QUERY } from '../../lib/pageInit';

const ROW = '[data-recipe-row]';
const SPREAD_PX = 8;
const SPREAD_MS = 200;
const HALF_MS = 350;
const UNCOVER_MS = 500;
const READY_TIMEOUT_MS = 800;
const FAILSAFE_MS = 6000;
/** Same class as the wipe's own hold (transition.css): reveal sweeps wait under the cover. */
const HOLD_CLASS = 'wipe-hold';
/** sessionStorage: `{ row, active }` as pathnames: the row one left through and, on phones, the
 * row that showed its photo then (version b, way back). */
const LEFT_KEY = 'ph4-idee2-row';
/** On <html> while a view transition of version b runs: `open` or `close` (RowOpens.astro). */
const RUN_ATTRIBUTE = 'data-idea2';

type Run = 'open' | 'close';

const root = document.documentElement;
const version = () => root.getAttribute('data-idee-2');
const reducedMotion = () => window.matchMedia(REDUCED_MOTION_QUERY).matches;
const token = (name: string, fallback: string) =>
  getComputedStyle(root).getPropertyValue(name).trim() || fallback;
const ease = () => token('--ease', 'cubic-bezier(0.2, 0.8, 0.2, 1)');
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
    element.className = 'idea2-rule';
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
    if (!(element instanceof HTMLElement) || element.classList.contains('idea2-rule')) return false;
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

/** The swapped-in page is painted with its fonts and first-viewport images (as in pageWipe.ts). */
async function pageReady() {
  const images = Array.from(document.images).filter((image) => {
    const box = image.getBoundingClientRect();
    return box.bottom > 0 && box.top < window.innerHeight && !image.complete;
  });
  const settled = Promise.allSettled([
    document.fonts.ready,
    ...images.map((image) => image.decode()),
  ]);
  await nextFrame();
  await Promise.race([settled, new Promise((resolve) => setTimeout(resolve, READY_TIMEOUT_MS))]);
  await nextFrame();
}

/* ---------- a: the blue wipe starts from the row ---------- */

let panel: HTMLElement | undefined;
let covered = false;
let failsafe: number | undefined;

function hidePanel() {
  window.clearTimeout(failsafe);
  covered = false;
  root.classList.remove(HOLD_CLASS);
  if (!panel) return;
  panel.getAnimations().forEach((animation) => animation.cancel());
  panel.style.visibility = 'hidden';
}

function coverFromRow(event: TransitionBeforePreparationEvent, row: HTMLElement) {
  const cut = cutAt(row);
  if (!cut) return;
  if (!panel?.isConnected) {
    panel = document.createElement('div');
    // The wipe's look (accent, halftone edges), a second element of its own.
    panel.className = 'page-wipe idea2-wipe';
    panel.setAttribute('aria-hidden', 'true');
    root.append(panel);
  }
  hidePanel();
  const spread = { duration: SPREAD_MS, easing: ease(), fill: 'forwards' as const };
  cut.upper.animate({ transform: ['none', `translateY(${-SPREAD_PX}px)`] }, spread);
  cut.lower.animate({ transform: ['none', `translateY(${SPREAD_PX}px)`] }, spread);
  // The blue grows out of the middle of the row, once the rules have parted.
  const middle = (cut.top + cut.bottom + cut.rule) / 2;
  const closed = `inset(${middle}px 0 ${window.innerHeight - middle}px 0)`;
  panel.style.visibility = 'visible';
  panel.style.transform = 'none';
  const cover = panel.animate(
    { clipPath: [closed, 'inset(0 0 0 0)'] },
    { duration: HALF_MS, delay: SPREAD_MS, easing: sweep(), fill: 'both' },
  );
  covered = true;
  failsafe = window.setTimeout(hidePanel, FAILSAFE_MS);
  const load = event.loader;
  event.loader = async () => {
    try {
      await Promise.all([load(), cover.finished.catch(() => undefined)]);
    } catch (error) {
      hidePanel();
      cut.restore();
      throw error;
    }
  };
}

document.addEventListener('astro:after-swap', () => {
  if (covered) root.classList.add(HOLD_CLASS);
});

document.addEventListener('astro:page-load', async () => {
  if (!covered || !panel) return;
  await pageReady();
  if (!covered) return;
  root.classList.remove(HOLD_CLASS);
  const leave = panel.animate(
    { transform: ['translateX(0)', 'translateX(calc(100% + var(--wipe-edge)))'] },
    { duration: UNCOVER_MS, easing: sweep(), fill: 'forwards' },
  );
  leave.finished.then(hidePanel, () => undefined);
});

/* ---------- b: the row opens, name and code travel ---------- */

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

function mark(row: HTMLElement) {
  row.querySelector<HTMLElement>('.recipe-row__name')!.style.viewTransitionName = 'idea2-name';
  row.querySelector<HTMLElement>('.recipe-row__code')!.style.viewTransitionName = 'idea2-code';
  row.classList.add('idea2-chosen');
}

let pendingClose: { active?: string } | undefined;

const pathOf = (row: HTMLElement) => new URL(row.getAttribute('href')!, location.href).pathname;

/**
 * Phones: the row at the middle of the screen shows its photo, picked by the
 * observer of RecipeList from the rows' places on screen. While the list is
 * open the rows are moved, so the observer would pick another row and the
 * list would jump under the animation. For the run the photo is held on one
 * row by a class (RowOpens.astro) and `data-active` has no effect.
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
  list.classList.add('idea2-still');
  rows.forEach((candidate) => candidate.classList.toggle('idea2-active', candidate === active));
  return active;
}

/** Hands the photo back to RecipeList, on the row that held it. */
function releaseActiveRow(row: HTMLElement) {
  const list = row.closest<HTMLElement>('[data-recipe-list]');
  if (!list?.classList.contains('idea2-still')) return;
  list.querySelectorAll<HTMLElement>(ROW).forEach((candidate) => {
    candidate.toggleAttribute('data-active', candidate.classList.contains('idea2-active'));
    candidate.classList.remove('idea2-active');
  });
  list.classList.remove('idea2-still');
}

function openRow(event: TransitionBeforePreparationEvent, row: HTMLElement) {
  const active = freezeActiveRow(row);
  const cut = cutAt(row);
  if (!cut) return;
  mark(row);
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
  };
}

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
    mark(row);
    incoming.documentElement.setAttribute(RUN_ATTRIBUTE, 'close');
    root.setAttribute(RUN_ATTRIBUTE, 'close');
    run = 'close';
    pendingClose = { active: left.active };
  };
}

// Way back: the list is swapped in and scrolled to where it was. Before the
// new picture is taken, open it at the row; after the transition, close it.
document.addEventListener('astro:after-swap', () => {
  if (run !== 'close' || !pendingClose) return;
  const row = document.querySelector<HTMLElement>(`${ROW}.idea2-chosen`);
  const { active } = pendingClose;
  pendingClose = undefined;
  // The list stands as it stood when one left: same scroll position (the
  // router has restored it), same row with its photo.
  if (row) freezeActiveRow(row, active);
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
      row.classList.remove('idea2-chosen');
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
    const chosen = version();
    if (!chosen || reducedMotion()) return;
    const source = event.sourceElement;
    const row = source instanceof Element ? source.closest<HTMLElement>(ROW) : null;
    if (row && event.navigationType !== 'traverse') {
      if (chosen === 'b' && !('startViewTransition' in document)) return;
      // This one way belongs to the idea: the blue wipe does not see the event.
      event.stopImmediatePropagation();
      if (chosen === 'a') coverFromRow(event, row);
      else openRow(event, row);
      return;
    }
    const left = chosen === 'b' && 'startViewTransition' in document && rowToCloseAt(event);
    if (left) {
      event.stopImmediatePropagation();
      closeRow(event, left);
    }
  },
  true,
);
