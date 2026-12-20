/**
 * Client side of the step carousel (StepCarousel.astro): shows one frame at a
 * time, the two arrows step through the frames, and the frames change by
 * themselves while the step is in view.
 *
 * - One clock for the whole page: all carousels in view change at the same
 *   moment, so the page moves in one beat instead of flickering.
 * - The run pauses under a mouse pointer and while an arrow has the keyboard
 *   focus. A click on an arrow (or an arrow key) holds the frame for
 *   STEP_CAROUSEL_RESUME_MS; then the run goes on by itself (Valentin,
 *   2026-12-20: "nach einem Klick nach ein paar Sekunden wieder von selbst
 *   weiterlaufen"). The pointer still resting on the arrow after a click does
 *   not keep the run paused: it pauses again when the pointer comes back.
 * - `prefers-reduced-motion`: no run (the fade is switched off in CSS).
 * - Browsers without `@media (scripting)` keep the stacked layout: the
 *   script does nothing there.
 */

/** Time one frame stands (Valentin: "Takt 1,5 s passt"). */
export const STEP_CAROUSEL_INTERVAL_MS = 1500;
/** After a click the frame stands this long before the run goes on. */
export const STEP_CAROUSEL_RESUME_MS = 5000;

interface Carousel {
  root: HTMLElement;
  frames: HTMLElement[];
  position: HTMLElement | null;
  status: HTMLElement | null;
  index: number;
  inView: boolean;
  hovered: boolean;
  focused: boolean;
  /** The user picked a frame: no run before this time (ms, `Date.now()`). */
  heldUntil: number;
}

const carousels = new Map<HTMLElement, Carousel>();
let timer: number | undefined;
let observer: IntersectionObserver | undefined;
let listening = false;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)');

function show(carousel: Carousel, index: number) {
  const count = carousel.frames.length;
  carousel.index = ((index % count) + count) % count;
  carousel.frames.forEach((frame, at) =>
    frame.classList.toggle('is-active', at === carousel.index),
  );
  const active = carousel.frames[carousel.index];
  for (const picture of carousel.root.querySelectorAll('.step-carousel__picture'))
    picture.classList.toggle('is-active', picture.contains(active));
  if (carousel.position) carousel.position.textContent = `${carousel.index + 1} / ${count}`;
  carousel.root.dataset.index = String(carousel.index);
}

const runs = (carousel: Carousel) =>
  carousel.inView && !carousel.hovered && !carousel.focused && Date.now() >= carousel.heldUntil;

function tick() {
  for (const [root, carousel] of carousels) {
    if (!root.isConnected) carousels.delete(root);
    else if (runs(carousel)) show(carousel, carousel.index + 1);
  }
}

/** The clock runs only with motion allowed, the page visible and a carousel on it. */
function syncClock() {
  const shouldRun = carousels.size > 0 && !reducedMotion().matches && !document.hidden;
  if (shouldRun && timer === undefined) {
    timer = window.setInterval(tick, STEP_CAROUSEL_INTERVAL_MS);
  } else if (!shouldRun && timer !== undefined) {
    window.clearInterval(timer);
    timer = undefined;
  }
}

/** The user steps to a frame: it stands for a while, and a screen reader hears where it is. */
function pick(carousel: Carousel, index: number) {
  carousel.heldUntil = Date.now() + STEP_CAROUSEL_RESUME_MS;
  show(carousel, index);
  if (carousel.status) {
    const label = carousel.root
      .querySelector('.step-carousel__picture.is-active > .step-carousel__label')
      ?.textContent?.trim();
    // TODO(valentin): draft wording, heard by screen readers only.
    carousel.status.textContent =
      `Bild ${carousel.index + 1} von ${carousel.frames.length}` + (label ? `: ${label}` : '');
  }
}

function setUp(root: HTMLElement) {
  const frames = [...root.querySelectorAll<HTMLElement>('.step-graphic__frame')];
  const arrows = [...root.querySelectorAll<HTMLButtonElement>('[data-carousel-arrow]')];
  root.dataset.ready = '';
  if (frames.length === 0) return;
  const carousel: Carousel = {
    root,
    frames,
    position: root.querySelector<HTMLElement>('[data-carousel-position]'),
    status: root.querySelector<HTMLElement>('[data-carousel-status]'),
    index: 0,
    inView: false,
    hovered: false,
    focused: false,
    heldUntil: 0,
  };
  show(carousel, 0);
  if (frames.length < 2) return;
  carousels.set(root, carousel);

  for (const arrow of arrows) {
    const by = arrow.dataset.carouselArrow === 'previous' ? -1 : 1;
    arrow.addEventListener('click', () => {
      // The pointer rests on the arrow: that is no wish to pause.
      carousel.hovered = false;
      pick(carousel, carousel.index + by);
    });
  }
  root.addEventListener('keydown', (event) => {
    if (!(event.target instanceof HTMLElement) || !event.target.matches('[data-carousel-arrow]'))
      return;
    const to = {
      ArrowRight: carousel.index + 1,
      ArrowDown: carousel.index + 1,
      ArrowLeft: carousel.index - 1,
      ArrowUp: carousel.index - 1,
      Home: 0,
      End: frames.length - 1,
    }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    pick(carousel, to);
  });
  root.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') carousel.hovered = true;
  });
  root.addEventListener('pointerleave', () => {
    carousel.hovered = false;
  });
  // Keyboard focus pauses the run; the focus a mouse click leaves on an arrow does not.
  root.addEventListener('focusin', (event) => {
    carousel.focused = event.target instanceof Element && event.target.matches(':focus-visible');
  });
  root.addEventListener('focusout', () => {
    carousel.focused = false;
  });
  observer?.observe(root);
}

export function initStepCarousels() {
  // Without `@media (scripting)` the CSS keeps all frames in rows: nothing to drive.
  if (!window.matchMedia('(scripting: enabled)').matches) return;
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const carousel = carousels.get(entry.target as HTMLElement);
        if (carousel) carousel.inView = entry.isIntersecting;
      }
    },
    { threshold: 0.5 },
  );
  for (const root of document.querySelectorAll<HTMLElement>('[data-step-carousel]')) {
    if (!('ready' in root.dataset)) setUp(root);
  }
  if (!listening) {
    listening = true;
    document.addEventListener('visibilitychange', syncClock);
    reducedMotion().addEventListener('change', syncClock);
  }
  syncClock();
}
