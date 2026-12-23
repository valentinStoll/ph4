/**
 * The bake mode of the recipe page (night round N7-01 / N7-05; Valentin,
 * 2026-12-22: "Der Backmodus wird nur aktiviert, wenn man das Handy quer
 * stellt … Dazu ein kleiner unauffälliger Hinweis auf der Rezeptseite. Das
 * ist dann eher ein Hidden Feature fürs Handy"). See BakeMode.astro.
 *
 * - It opens when a phone is turned on its side (SHORT_TOUCH_LANDSCAPE_QUERY,
 *   the project's landscape query) and closes when it is turned back. There
 *   is no button that opens it. "zur seite" (or Esc) closes it until the
 *   phone is turned upright and back again.
 * - The steps are made each time it opens, from the work plan as the page
 *   shows it: the plan, the flour variant and the amount chosen on the page
 *   are in them (the step texts are copies of the page's, the amounts of
 *   "kommt jetzt rein" come from the page's Stückliste). The drawings are
 *   copies of the step's carousel.
 * - It opens at the step of the bookmark (N5-03c, src/lib/workPlanBookmark.ts)
 *   and moves the bookmark along: back upright, the page stands at the same
 *   step. If no step was changed, the page is left where it was.
 * - The steps lie side by side in a track with scroll snap: a swipe follows
 *   the finger (the browser does it), "weiter" and "←" do the same. Reduced
 *   motion: the track jumps.
 * - "bildschirm an lassen" holds a screen wake lock while it is on and the
 *   bake mode is open (asked for again when the page comes back into view).
 *   Where the browser has no wake lock, the switch is not shown.
 */
import {
  SHORT_TOUCH_LANDSCAPE_QUERY,
  REDUCED_MOTION_QUERY,
  type PageInitCleanup,
} from './pageInit';
import { initStepCarousels } from './stepCarousel';
import { BOOKMARK_SET_EVENT } from './workPlanBookmark';
import type { ResolvedStepUses } from './stepUses';

// Words of the wake switch (approved by Valentin, 2026-12-23).
const WAKE_LABELS = { off: 'bildschirm an lassen', on: 'bildschirm bleibt an' };
/** A phone: its short side fits the landscape query (tablets never get the bake mode). */
const PHONE_SHORT_SIDE_PX = 500;
/** After the turn back, the page may still settle its layout this long (iOS). */
const SETTLE_MS = 700;

interface WakeLockHandle {
  release: () => Promise<void>;
  addEventListener: (type: 'release', listener: () => void) => void;
}
interface WakeLockApi {
  request: (type: 'screen') => Promise<WakeLockHandle>;
}

/** Text of a cell; while the counter runs (amountCounter.ts), the value it runs to. */
const shownText = (cell: Element | null | undefined) =>
  (cell?.querySelector('.counter__value') ?? cell)?.textContent?.trim() ?? '';

const isShown = (element: Element) => !element.closest('[hidden]');

/** A copy without ids, scripts' marks and amount hooks, so the page's scripts leave it alone. */
function quietCopy<T extends Element>(source: T): T {
  const copy = source.cloneNode(true) as T;
  copy.querySelectorAll('template').forEach((template) => template.remove());
  for (const element of [copy, ...copy.querySelectorAll('*')]) {
    for (const name of [
      'data-amount',
      'data-amount-to',
      'data-dash',
      'data-unit',
      'data-step-version',
      'data-note-target',
    ]) {
      element.removeAttribute(name);
    }
  }
  return copy;
}

/** A copy of a step carousel with its own ids, ready for its script. */
function carouselCopy(source: HTMLElement, suffix: string): HTMLElement {
  const copy = source.cloneNode(true) as HTMLElement;
  const ids = new Set<string>();
  copy.querySelectorAll<HTMLElement>('[id]').forEach((element) => {
    ids.add(element.id);
    element.id = `${element.id}${suffix}`;
  });
  if (ids.size > 0) {
    for (const element of copy.querySelectorAll('*')) {
      for (const attribute of [...element.attributes]) {
        let value = attribute.value;
        ids.forEach((id) => {
          value = value.replaceAll(`url(#${id})`, `url(#${id}${suffix})`);
          if (attribute.name.startsWith('aria-') || attribute.name === 'href') {
            value = value
              .split(' ')
              .map((token) =>
                token === id ? `${id}${suffix}` : token === `#${id}` ? `#${id}${suffix}` : token,
              )
              .join(' ');
          }
        });
        if (value !== attribute.value) element.setAttribute(attribute.name, value);
      }
    }
  }
  copy.querySelectorAll<HTMLElement>('[data-step-carousel]').forEach((root) => {
    delete root.dataset.ready;
  });
  if ('stepCarousel' in copy.dataset) delete copy.dataset.ready;
  return copy;
}

interface Step {
  row: HTMLElement;
  number: string;
  phase: string;
}

export function initBakeMode(dialog: HTMLDialogElement): PageInitCleanup | void {
  const root = dialog.closest<HTMLElement>('[data-recipe]');
  const track = dialog.querySelector<HTMLElement>('[data-bake-track]');
  const progress = dialog.querySelector<HTMLElement>('[data-bake-progress]');
  const previous = dialog.querySelector<HTMLButtonElement>('[data-bake-prev]');
  const next = dialog.querySelector<HTMLButtonElement>('[data-bake-next]');
  const leaveButton = dialog.querySelector<HTMLButtonElement>('[data-bake-leave]');
  const position = dialog.querySelector<HTMLElement>('[data-bake-pos]');
  const awake = dialog.querySelector<HTMLButtonElement>('[data-bake-awake]');
  if (!root || !track || !progress || !previous || !next || !leaveButton) return;

  const landscape = window.matchMedia(SHORT_TOUCH_LANDSCAPE_QUERY);
  const calm = window.matchMedia(REDUCED_MOTION_QUERY);
  const listeners = new AbortController();
  const { signal } = listeners;
  const hint = root.querySelector<HTMLElement>('[data-bake-hint]');
  const usesMarker = root.querySelector<HTMLElement>('[data-parts-follow]');
  const uses = JSON.parse(usesMarker?.dataset.uses ?? 'null') as ResolvedStepUses | null;

  // The quiet hint: only on a phone, where turning it opens the bake mode.
  const isPhone =
    window.matchMedia('(pointer: coarse)').matches &&
    Math.min(window.screen.width, window.screen.height) <= PHONE_SHORT_SIDE_PX;
  if (hint) hint.hidden = !isPhone;

  let table: HTMLTableElement | null = null;
  let steps: Step[] = [];
  let index = -1;
  let enteredAt = -1;
  /** Closed with "zur seite": stays closed until the phone is upright again. */
  let dismissed = false;
  let settle: number | undefined;

  // ---- Wake lock ----
  const wakeApi = (navigator as Navigator & { wakeLock?: WakeLockApi }).wakeLock;
  const awakeLabel = awake?.querySelector<HTMLElement>('[data-bake-awake-label]');
  let wanted = false;
  let lock: WakeLockHandle | null = null;
  const renderAwake = () => {
    awake?.setAttribute('aria-pressed', String(wanted));
    if (awakeLabel) awakeLabel.textContent = wanted ? WAKE_LABELS.on : WAKE_LABELS.off;
  };
  const hold = async () => {
    if (!wakeApi || !wanted || lock || !dialog.open || document.visibilityState !== 'visible')
      return;
    try {
      const held = await wakeApi.request('screen');
      held.addEventListener('release', () => {
        if (lock === held) lock = null;
      });
      lock = held;
    } catch {
      // Refused (battery saver): the switch goes back.
      wanted = false;
      renderAwake();
    }
  };
  const drop = () => {
    void lock?.release();
    lock = null;
  };
  if (awake) {
    awake.hidden = !wakeApi;
    renderAwake();
    awake.addEventListener(
      'click',
      () => {
        wanted = !wanted;
        renderAwake();
        if (wanted) void hold();
        else drop();
      },
      { signal },
    );
    document.addEventListener('visibilitychange', () => void hold(), { signal });
  }

  // ---- The steps ----
  const usesTable = (step: Step): HTMLElement | null => {
    const variant = root.dataset.activeVariant ?? '';
    const plan = table?.dataset.plan ?? '';
    const rows = uses?.steps[plan]?.[step.number]?.[variant] ?? [];
    const list = root.querySelector(`.parts-list__table[data-variant="${CSS.escape(variant)}"]`);
    if (rows.length === 0 || !list) return null;
    const amounts = list.querySelectorAll('tbody .parts-list__amount');
    const box = document.createElement('table');
    box.className = 'bake-mode__uses';
    const caption = box.createCaption();
    caption.textContent = 'kommt jetzt rein';
    const body = box.createTBody();
    rows.forEach((row) => {
      const line = body.insertRow();
      const amount = line.insertCell();
      amount.className = 'bake-mode__amount';
      amount.textContent = shownText(amounts[row]);
      const name = document.createElement('th');
      name.scope = 'row';
      name.textContent = uses?.names[variant]?.[row] ?? '';
      line.append(name);
    });
    return box;
  };

  const makeSlide = (step: Step, at: number): HTMLElement => {
    const { row } = step;
    const slide = document.createElement('article');
    slide.className = 'bake-mode__slide';
    slide.setAttribute('aria-label', `Schritt ${at + 1} von ${steps.length}, ${step.phase}`);

    const head = document.createElement('p');
    head.className = 'bake-mode__head';
    const number = document.createElement('span');
    number.className = 'bake-mode__number';
    number.textContent = step.number;
    const phase = document.createElement('span');
    phase.className = 'bake-mode__phase';
    phase.textContent = step.phase;
    head.append(number, phase);

    const body = document.createElement('div');
    body.className = 'bake-mode__body';
    const words = document.createElement('div');
    words.className = 'bake-mode__words';
    const textSource = row.querySelector('.work-plan__step-text');
    if (textSource) {
      const text = document.createElement('p');
      text.className = 'bake-mode__text';
      text.append(...quietCopy(textSource).childNodes);
      words.append(text);
    }
    const ingredients = usesTable(step);
    if (ingredients) words.append(ingredients);
    row.querySelectorAll('.work-plan__notes .margin-note__text').forEach((note) => {
      if (!isShown(note)) return;
      const line = document.createElement('p');
      line.className = 'bake-mode__note';
      line.textContent = note.textContent?.replace(/\s+/g, ' ').trim() ?? '';
      words.append(line);
    });
    const factorHint = row.querySelector<HTMLElement>('[data-factor-hint]');
    if (factorHint && !factorHint.hidden && factorHint.textContent) {
      const line = document.createElement('p');
      line.className = 'bake-mode__hint';
      line.textContent = factorHint.textContent;
      words.append(line);
    }
    // The cell holds the duration and, in a block of its own, its hand note
    // ("bei etwa 22 °C"): one line here, a space between the two.
    const duration = [...(row.querySelector('.work-plan__duration')?.childNodes ?? [])]
      .map((part) => part.textContent?.trim() ?? '')
      .filter(Boolean)
      .join(' ');
    if (duration) {
      const line = document.createElement('p');
      line.className = 'bake-mode__duration';
      line.textContent = `dauer ${duration}`;
      words.append(line);
    }
    body.append(words);
    const carousel = row.querySelector<HTMLElement>('[data-step-carousel]');
    if (carousel) {
      slide.classList.add('bake-mode__slide--pictures');
      const pictures = document.createElement('div');
      pictures.className = 'bake-mode__pictures';
      pictures.append(carouselCopy(carousel, `-bake-${at}`));
      body.append(pictures);
    }
    slide.append(head, body);
    return slide;
  };

  const readSteps = (from: HTMLTableElement): Step[] =>
    [...from.querySelectorAll<HTMLElement>('.work-plan__row')].map((row) => {
      const cell = row.querySelector('.work-plan__number');
      const phaseCell = row.closest('tbody')?.querySelector('.work-plan__phase');
      return {
        row,
        number: cell?.firstChild?.textContent?.trim() ?? '',
        phase: phaseCell?.firstChild?.textContent?.trim() ?? '',
      };
    });

  // ---- Moving ----
  const render = (current: number, fromScroll: boolean) => {
    if (current === index) return;
    index = current;
    [...progress.children].forEach((cell, at) => {
      (cell as HTMLElement).dataset.state = at < index ? 'done' : at === index ? 'now' : 'open';
    });
    [...track.children].forEach((slide, at) => {
      // Only the open step can be tabbed into and is read out.
      (slide as HTMLElement).inert = at !== index;
    });
    previous.disabled = index === 0;
    next.disabled = index === steps.length - 1;
    if (position) position.textContent = `schritt ${index + 1} von ${steps.length}`;
    // The bookmark goes along (no travel: the page is not in view).
    if (fromScroll || enteredAt >= 0) {
      table?.dispatchEvent(new CustomEvent(BOOKMARK_SET_EVENT, { detail: index }));
    }
  };

  const go = (target: number, behavior?: ScrollBehavior) => {
    const clamped = Math.min(steps.length - 1, Math.max(0, target));
    track.scrollTo({
      left: clamped * track.clientWidth,
      behavior: behavior ?? (calm.matches ? 'instant' : 'smooth'),
    });
    // Without smooth scrolling no scroll event may follow in time; the state is known anyway.
    render(clamped, true);
  };

  const indexFromScroll = () =>
    track.clientWidth === 0
      ? Math.max(index, 0)
      : Math.min(steps.length - 1, Math.max(0, Math.round(track.scrollLeft / track.clientWidth)));
  const atRest = () => {
    if (dialog.open) render(indexFromScroll(), true);
  };
  if ('onscrollend' in window) {
    track.addEventListener('scrollend', atRest, { signal });
  } else {
    track.addEventListener(
      'scroll',
      () => {
        window.clearTimeout(settle);
        settle = window.setTimeout(atRest, 150);
      },
      { signal, passive: true },
    );
  }
  previous.addEventListener('click', () => go(index - 1), { signal });
  next.addEventListener('click', () => go(index + 1), { signal });
  track.addEventListener(
    'keydown',
    (event) => {
      if (event.target !== track) return;
      if (event.key === 'ArrowRight') go(index + 1);
      else if (event.key === 'ArrowLeft') go(index - 1);
      else return;
      event.preventDefault();
    },
    { signal },
  );
  // The frame changes its width (address bar, a turn within landscape): stay on the step.
  const resize = new ResizeObserver(() => {
    if (dialog.open && index >= 0) track.scrollTo({ left: index * track.clientWidth });
  });
  resize.observe(track);

  // ---- Open and close ----
  const enter = () => {
    table = root.querySelector<HTMLTableElement>('.work-plan__table:not([hidden])');
    if (!table) return;
    steps = readSteps(table);
    if (steps.length === 0) return;
    // A sheet over the page (the Stückliste) gives way.
    root
      .querySelector<HTMLDialogElement>('[data-parts-sheet-dialog][open]')
      ?.querySelector<HTMLButtonElement>('[data-parts-close]')
      ?.click();
    index = -1;
    enteredAt = -1;
    track.replaceChildren(...steps.map((step, at) => makeSlide(step, at)));
    progress.replaceChildren(...steps.map(() => document.createElement('li')));
    const bookmark = Number(table.dataset.bookmark ?? 0);
    const start = Math.min(steps.length - 1, Math.max(0, Number.isFinite(bookmark) ? bookmark : 0));
    dialog.showModal();
    // K6 (review HP): the dialog's own focus on the track drew the full focus
    // frame; a focus set by script shows none (keyboard focus still does).
    // It already sits on the track, so it is taken off first.
    track.blur();
    track.focus({ preventScroll: true, focusVisible: false });
    track.scrollTo({ left: start * track.clientWidth, behavior: 'instant' });
    render(start, false);
    enteredAt = start;
    initStepCarousels();
    void hold();
  };

  /** Back on the page: at the step of the bake mode, if it changed there. */
  const leave = () => {
    if (!dialog.open) return;
    const moved = index !== enteredAt;
    const row = steps[index]?.row;
    dialog.close();
    // K3: the focus goes back to the bookmark button of the step at hand, not to body.
    row?.querySelector<HTMLButtonElement>('.work-plan__mark')?.focus({ preventScroll: true });
    drop();
    track.replaceChildren();
    progress.replaceChildren();
    enteredAt = -1;
    if (!moved || !row) return;
    const place = () => row.scrollIntoView({ block: 'center', behavior: 'instant' });
    requestAnimationFrame(() => requestAnimationFrame(place));
    // A turn may still change the layout after the query flipped (iOS): once more then.
    const until = performance.now() + SETTLE_MS;
    const again = () => {
      if (performance.now() < until) place();
    };
    window.addEventListener('resize', again, { signal, once: true });
  };

  const sync = () => {
    if (!landscape.matches) {
      dismissed = false;
      leave();
      return;
    }
    if (!dismissed && !dialog.open) enter();
  };

  leaveButton.addEventListener(
    'click',
    () => {
      dismissed = true;
      leave();
    },
    { signal },
  );
  dialog.addEventListener(
    'cancel',
    (event) => {
      event.preventDefault();
      dismissed = true;
      leave();
    },
    { signal },
  );
  landscape.addEventListener('change', sync, { signal });
  // Loaded lying down: once the page's own scripts have set the plan, flour
  // and amount from the address (their order on the page is not fixed).
  const first = requestAnimationFrame(sync);

  return () => {
    cancelAnimationFrame(first);
    listeners.abort();
    resize.disconnect();
    window.clearTimeout(settle);
    if (dialog.open) dialog.close();
    drop();
    track.replaceChildren();
  };
}
