/**
 * Large photos open at a cut, the "entwurf" marks are stamped (aesthetics
 * 2311b, Valentin 2026-12-21: "Fotos am Schnitt, mit Stempel: ja").
 *
 * When a large photo (recipe head, detail photo, also their "foto folgt"
 * places) is one third in view, a 2px ink line draws across it at half height
 * (0.2 s, linear), then the photo opens upwards and downwards from the line
 * (0.5 s, --ease-sweep): 0.7 s, once per photo. Never two cuts at the same
 * time: photos open one after the other, and 0.35 s later while a heading in
 * view is still opening (src/lib/reveal.ts).
 *
 * The "entwurf" marks (DraftTag) set down 0.2 s after their carrier (its
 * photo has opened, or its heading), in one step with a press of two
 * positions (scale 1.06 to 1, steps(2, end), 0.1 s).
 *
 * The photo itself is never cropped or filtered: the clip exists only while it
 * waits and opens. The hidden start state is set by this script, so without
 * the script nothing is hidden; reduced motion hides and moves nothing.
 * Loaded by the scripts of DetailPhoto and DraftTag (one module per page).
 */
import { REDUCED_MOTION_QUERY } from './pageInit';

const LINE_MS = 200;
const OPEN_MS = 500;
const AFTER_HEADING_MS = 350;
const STAMP_AFTER_MS = 200;
const STAMP_MS = 100;
/**
 * A photo clipped to nothing never counts as near the view, so the browser's
 * own lazy loading would wait until the cut has opened it. The frame is not
 * clipped: when it comes this near, its photo loads (Chrome's own distance).
 */
const PRELOAD_MARGIN = '1250px 0px';
/** The site's symmetric ease (--ease-sweep in tokens.css). */
const SWEEP = 'cubic-bezier(0.65, 0, 0.35, 1)';
const CLOSED = 'inset(50% 0)';
const PHOTOS = '.recipe-hero__photo .recipe-hero__img, .detail-photo .detail-photo__img';
const FRAMES = '.recipe-hero__photo, .detail-photo';
const MARKS = 'main .draft-tag';
const CUT_DONE_EVENT = 'ph4:photo-cut-done';
/** Class of src/lib/pageWipe.ts while a page change holds the new page. */
const WIPE_HOLD_CLASS = 'wipe-hold';

type CutState = 'wait' | 'open' | 'done';

const root = document.documentElement;
const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
let observers: IntersectionObserver[] = [];
let timers: number[] = [];
let queue: Promise<void> = Promise.resolve();
/** The page body the photos and marks were armed for (a page change brings a new one). */
let armedBody: HTMLElement | null = null;

const later = (ms: number) =>
  new Promise<void>((resolve) => {
    timers.push(window.setTimeout(resolve, ms));
  });

function setCut(photo: HTMLElement, state: CutState) {
  photo.dataset.photoCut = state;
  if (state === 'wait') photo.style.clipPath = CLOSED;
  else photo.style.removeProperty('clip-path');
}

/** A heading in view that has not finished its own opening (src/lib/reveal.ts). */
const headingStillOpening = () =>
  [...document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal-done])')].some(
    (heading) => {
      const box = heading.getBoundingClientRect();
      return box.bottom > 0 && box.top < window.innerHeight;
    },
  );

const pageIsFree = async () => {
  while (root.classList.contains(WIPE_HOLD_CLASS)) await later(50);
};

async function openPhoto(photo: HTMLElement) {
  await pageIsFree();
  if (headingStillOpening()) await later(AFTER_HEADING_MS);
  if (!photo.isConnected || photo.dataset.photoCut !== 'wait') return;
  // The cut opens on the photo, never on an empty frame.
  if (photo instanceof HTMLImageElement && !photo.complete) {
    photo.loading = 'eager';
    await photo.decode().catch(() => undefined);
    if (!photo.isConnected || photo.dataset.photoCut !== 'wait') return;
  }
  const frame = photo.closest<HTMLElement>(FRAMES);
  const line = document.createElement('span');
  line.className = 'photo-cut-line';
  line.setAttribute('aria-hidden', 'true');
  if (frame) {
    const frameBox = frame.getBoundingClientRect();
    const box = photo.getBoundingClientRect();
    Object.assign(line.style, {
      position: 'absolute',
      zIndex: '2',
      left: `${box.left - frameBox.left - frame.clientLeft}px`,
      top: `${box.top - frameBox.top - frame.clientTop + box.height / 2 - 1}px`,
      width: `${box.width}px`,
      height: '2px',
      background: 'var(--ink)',
      transformOrigin: '0 50%',
      pointerEvents: 'none',
    });
    frame.append(line);
    await line.animate(
      { transform: ['scaleX(0)', 'scaleX(1)'] },
      { duration: LINE_MS, easing: 'linear' },
    ).finished;
  }
  const opening = photo.animate(
    { clipPath: [CLOSED, 'inset(0)'] },
    { duration: OPEN_MS, easing: SWEEP },
  );
  setCut(photo, 'open');
  line.remove();
  await opening.finished;
  setCut(photo, 'done');
  photo.dispatchEvent(new CustomEvent(CUT_DONE_EVENT, { bubbles: true }));
}

/** When the carrier of a mark has arrived: its photo is open, or its heading has opened. */
function carrierArrived(mark: HTMLElement): Promise<void> {
  const frame = mark.closest(FRAMES);
  const photo = frame?.querySelector<HTMLElement>(
    '[data-photo-cut="wait"], [data-photo-cut="open"]',
  );
  if (frame && photo) {
    return new Promise((resolve) => {
      frame.addEventListener(CUT_DONE_EVENT, () => resolve(), { once: true });
    });
  }
  const heading =
    mark.closest<HTMLElement>('[data-reveal]') ??
    mark.parentElement?.querySelector<HTMLElement>('[data-reveal]');
  if (
    heading &&
    !heading.hasAttribute('data-reveal-done') &&
    root.classList.contains('reveal-armed')
  ) {
    return new Promise((resolve) => {
      const watcher = new MutationObserver(() => {
        if (!heading.hasAttribute('data-reveal-done')) return;
        watcher.disconnect();
        resolve();
      });
      watcher.observe(heading, { attributes: true, attributeFilter: ['data-reveal-done'] });
      // A heading that never opens must not keep its mark away.
      timers.push(
        window.setTimeout(() => {
          watcher.disconnect();
          resolve();
        }, 2000),
      );
    });
  }
  return Promise.resolve();
}

function stamp(mark: HTMLElement) {
  if (mark.dataset.stamp !== 'wait') return;
  mark.dataset.stamp = 'set';
  mark.style.removeProperty('visibility');
  mark.animate({ scale: ['1.06', '1'] }, { duration: STAMP_MS, easing: 'steps(2, end)' });
}

function disarm() {
  for (const observer of observers) observer.disconnect();
  observers = [];
  for (const timer of timers) window.clearTimeout(timer);
  timers = [];
  queue = Promise.resolve();
  for (const photo of document.querySelectorAll<HTMLElement>('[data-photo-cut]')) {
    photo.getAnimations().forEach((animation) => animation.cancel());
    photo.style.removeProperty('clip-path');
    delete photo.dataset.photoCut;
  }
  for (const mark of document.querySelectorAll<HTMLElement>('[data-stamp]')) {
    mark.style.removeProperty('visibility');
    delete mark.dataset.stamp;
  }
  document.querySelectorAll('.photo-cut-line').forEach((line) => line.remove());
}

function arm() {
  disarm();
  armedBody = document.body;
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

  // The frame is watched, not the photo: a photo clipped to nothing counts as out of view.
  const photoObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        photoObserver.unobserve(entry.target);
        for (const photo of entry.target.querySelectorAll<HTMLElement>('[data-photo-cut="wait"]')) {
          // A photo of another variant is not shown now; it simply stands when its turn comes.
          if (photo.getClientRects().length === 0) {
            setCut(photo, 'done');
            continue;
          }
          // One cut at a time: the next photo waits for the one before.
          queue = queue.then(() => openPhoto(photo)).catch(() => undefined);
        }
      }
    },
    { threshold: 0.33 },
  );
  observers.push(photoObserver);
  const frames = new Set<Element>();
  for (const photo of document.querySelectorAll<HTMLElement>(PHOTOS)) {
    const frame = photo.closest(FRAMES);
    if (!frame) continue;
    setCut(photo, 'wait');
    frames.add(frame);
  }
  for (const frame of frames) photoObserver.observe(frame);

  const preloadObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        preloadObserver.unobserve(entry.target);
        for (const img of entry.target.querySelectorAll<HTMLImageElement>(
          'img[data-photo-cut="wait"][loading="lazy"]',
        )) {
          if (img.getClientRects().length > 0) img.loading = 'eager';
        }
      }
    },
    { rootMargin: PRELOAD_MARGIN },
  );
  observers.push(preloadObserver);
  for (const frame of frames) preloadObserver.observe(frame);

  const markObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        markObserver.unobserve(entry.target);
        const mark = entry.target as HTMLElement;
        void carrierArrived(mark)
          .then(() => later(STAMP_AFTER_MS))
          .then(() => stamp(mark));
      }
    },
    { threshold: 0.5 },
  );
  observers.push(markObserver);
  for (const mark of document.querySelectorAll<HTMLElement>(MARKS)) {
    mark.dataset.stamp = 'wait';
    mark.style.visibility = 'hidden';
    markObserver.observe(mark);
  }
}

/** Arms each page once: at the first run of this module and after each page change. */
function armThisPage() {
  if (document.body !== armedBody) arm();
}

armThisPage();
document.addEventListener('astro:page-load', armThisPage);
reducedMotion.addEventListener('change', arm);
