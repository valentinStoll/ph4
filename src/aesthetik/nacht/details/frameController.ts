/**
 * Wires one detail card of test page /aesthetik/nacht/details/: its frame
 * with the real page, the switch "heute / mit detail", the extra control and
 * the button "zeig mir wo". The detail itself comes from ./frameDetails.ts.
 */
import {
  DETAIL_BUILDERS,
  FRAME_CSS,
  FRAME_STYLE_ID,
  TODAY_PLACES,
  type BuiltDetail,
  type DetailOptions,
} from './frameDetails';

const WITH_DETAIL = 'detail';
/** Air between the detail and the frame "zeig mir wo" draws around it. */
const MARKER_PAD = 6;
/** The marker follows parts that still move (a tag that swings, a page that reflows). */
const MARKER_FOLLOW_MS = 400;

export function wireDetailCard(card: HTMLElement): () => void {
  const id = card.dataset.detail ?? '';
  const frame = card.querySelector<HTMLIFrameElement>('[data-detail-frame]');
  const show = card.querySelector<HTMLButtonElement>('[data-detail-show]');
  const build = DETAIL_BUILDERS[id];
  const today = TODAY_PLACES[id];
  if (!frame || !show || !build || !today) return () => {};

  const controller = new AbortController();
  const { signal } = controller;
  const wired = new WeakSet<Document>();
  let built: BuiltDetail | null = null;
  let marker: HTMLElement | null = null;
  let followTimer = 0;

  const withDetail = () =>
    card.querySelector<HTMLInputElement>('[data-detail-state]:checked')?.value === WITH_DETAIL;

  const options = (): DetailOptions => {
    const month = card.querySelector<HTMLInputElement>('[data-detail-month]:checked')?.value;
    return {
      startDate: card.querySelector<HTMLInputElement>('[data-detail-start]')?.value ?? '',
      month: month ? Number(month) : new Date().getMonth() + 1,
      bowlWall: card.dataset.bowlWall ?? '',
    };
  };

  const dropMarker = () => {
    window.clearInterval(followTimer);
    built?.reveal?.(false);
    marker?.remove();
    marker = null;
  };

  const placeMarker = () => {
    const target = built?.target;
    const view = frame.contentWindow;
    if (!marker || !target || !view) return;
    const box = target.getBoundingClientRect();
    const pad = built?.tight ? 0 : MARKER_PAD;
    marker.style.left = `${box.left + view.scrollX - pad}px`;
    marker.style.top = `${box.top + view.scrollY - pad}px`;
    marker.style.width = `${box.width + 2 * pad}px`;
    marker.style.height = `${box.height + 2 * pad}px`;
    /* Near the top of the page the id hangs under the frame instead of above it. */
    marker.classList.toggle('n9-marker--low', box.top + view.scrollY < 40);
  };

  /** Scrolls the framed page so that the place of the detail stands in the middle. */
  const lookAt = () => {
    const place = built?.place ?? built?.target;
    const view = frame.contentWindow;
    if (!place || !view) return;
    const box = place.getBoundingClientRect();
    const top = box.top + view.scrollY - (view.innerHeight - box.height) / 2;
    const left = box.left + view.scrollX - (view.innerWidth - box.width) / 2;
    view.scrollTo({ top: Math.max(top, 0), left: Math.max(left, 0), behavior: 'instant' });
  };

  const drawMarker = () => {
    const framed = frame.contentDocument;
    dropMarker();
    if (show.getAttribute('aria-pressed') !== 'true' || !framed?.body || !built?.target) return;
    marker = framed.createElement('div');
    marker.className = 'n9-marker';
    marker.setAttribute('aria-hidden', 'true');
    const label = framed.createElement('span');
    label.className = 'n9-marker__id';
    label.textContent = `N9-${id}`;
    marker.append(label);
    framed.body.append(marker);
    built.reveal?.(true);
    lookAt();
    placeMarker();
    followTimer = window.setInterval(placeMarker, MARKER_FOLLOW_MS);
  };

  /** Builds the detail into the framed page, or takes it away, as the switch says. */
  const sync = () => {
    const framed = frame.contentDocument;
    if (!framed?.head || !framed.body) return;
    dropMarker();
    built?.cleanup();
    built = null;
    if (!framed.getElementById(FRAME_STYLE_ID)) {
      const style = framed.createElement('style');
      style.id = FRAME_STYLE_ID;
      style.textContent = FRAME_CSS;
      framed.head.append(style);
    }
    built = withDetail() ? build(framed, options()) : today(framed);
    drawMarker();
  };

  /** A framed page loaded: build, look at the place, and build again after its own page changes. */
  const wire = () => {
    const framed = frame.contentDocument;
    if (!framed || framed.location.href === 'about:blank') return;
    if (!wired.has(framed)) {
      wired.add(framed);
      // The site swaps its pages without a reload; the swap drops foreign styles and nodes.
      framed.addEventListener('astro:page-load', () => sync());
      frame.contentWindow?.addEventListener('resize', placeMarker);
    }
    sync();
    lookAt();
    // Fonts and late layout move the place once more.
    window.setTimeout(lookAt, 600);
  };

  frame.addEventListener('load', wire, { signal });
  if (frame.contentDocument?.readyState === 'complete') wire();

  card.addEventListener(
    'change',
    (event) => {
      const input = event.target as HTMLInputElement;
      if (input.matches('[data-detail-width]')) {
        card.dataset.width = input.value;
        return;
      }
      /* A new date or month only shows with the detail on. */
      if (!input.matches('[data-detail-state]')) {
        const on = card.querySelector<HTMLInputElement>(
          `[data-detail-state][value="${WITH_DETAIL}"]`,
        );
        if (on) on.checked = true;
      }
      sync();
    },
    { signal },
  );

  show.addEventListener(
    'click',
    () => {
      const pressed = show.getAttribute('aria-pressed') !== 'true';
      show.setAttribute('aria-pressed', String(pressed));
      drawMarker();
    },
    { signal },
  );

  return () => {
    controller.abort();
    dropMarker();
    built?.cleanup();
    built = null;
  };
}
