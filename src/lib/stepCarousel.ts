/**
 * Client side of the step carousel (StepCarousel.astro): shows one frame at a
 * time, the dots pick a frame, and the frames change by themselves while the
 * step is in view.
 *
 * - One clock for the whole page: all carousels in view change at the same
 *   moment, so the page moves in one beat instead of flickering.
 * - The run pauses under a mouse pointer and while a dot has the focus. A
 *   click on a dot or an arrow key stops it for that step; it starts again
 *   when the step has left the view and comes back.
 * - `prefers-reduced-motion`: no run (the fade is switched off in CSS).
 * - Browsers without `@media (scripting)` keep the stacked layout: the
 *   script does nothing there.
 */

/** Time one frame stands (Valentin: "etwa alle 1 s"; a caption needs a little longer). */
export const STEP_CAROUSEL_INTERVAL_MS = 1500;

interface Carousel {
  root: HTMLElement;
  frames: HTMLElement[];
  dots: HTMLButtonElement[];
  index: number;
  inView: boolean;
  hovered: boolean;
  focused: boolean;
  /** The user picked a frame: no run until the step comes into view again. */
  stopped: boolean;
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
  carousel.dots.forEach((dot, at) => {
    if (at === carousel.index) {
      dot.setAttribute('aria-current', 'true');
      dot.removeAttribute('tabindex');
    } else {
      dot.removeAttribute('aria-current');
      dot.tabIndex = -1;
    }
  });
  carousel.root.dataset.index = String(carousel.index);
}

const runs = (carousel: Carousel) =>
  carousel.inView && !carousel.hovered && !carousel.focused && !carousel.stopped;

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

function pick(carousel: Carousel, index: number, focus: boolean) {
  carousel.stopped = true;
  show(carousel, index);
  if (focus) carousel.dots[carousel.index]?.focus();
}

function setUp(root: HTMLElement) {
  const frames = [...root.querySelectorAll<HTMLElement>('.step-graphic__frame')];
  const dots = [...root.querySelectorAll<HTMLButtonElement>('.step-carousel__dot')];
  root.dataset.ready = '';
  if (frames.length === 0) return;
  if (dots.length > 0 && dots.length !== frames.length) {
    console.error(
      `step carousel ${root.dataset.step}: ${dots.length} dots for ${frames.length} frames`,
    );
  }
  const carousel: Carousel = {
    root,
    frames,
    dots,
    index: 0,
    inView: false,
    hovered: false,
    focused: false,
    stopped: false,
  };
  show(carousel, 0);
  if (frames.length < 2) return;
  carousels.set(root, carousel);

  dots.forEach((dot, at) => {
    dot.addEventListener('click', () => pick(carousel, at, false));
  });
  root.addEventListener('keydown', (event) => {
    if (!(event.target instanceof HTMLElement) || !event.target.matches('.step-carousel__dot'))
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
    pick(carousel, to, true);
  });
  root.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') carousel.hovered = true;
  });
  root.addEventListener('pointerleave', () => {
    carousel.hovered = false;
  });
  root.addEventListener('focusin', () => {
    carousel.focused = true;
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
        if (!carousel) continue;
        carousel.inView = entry.isIntersecting;
        if (!entry.isIntersecting) carousel.stopped = false;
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
