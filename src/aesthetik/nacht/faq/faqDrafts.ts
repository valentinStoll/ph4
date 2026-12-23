/**
 * Behaviour of the four FAQ drafts (/aesthetik/nacht/faq/). Small parts that
 * the drafts combine:
 *
 * - panels: one answer shows in the reading field; the lines of the index
 *   pick it, two buttons turn to the question before and after.
 * - sheet: the reading field in a modal <dialog> (phones; draft D everywhere).
 * - tabs: the four topics as a tablist, one topic shows.
 * - rows: questions that open in place, one at a time; the row that was
 *   tapped keeps its place on the screen when another one closes above it.
 *
 * Nothing here animates; the sheet and the answers come in with CSS, which
 * the global reduced-motion rule cuts short.
 */
import { MOBILE_QUERY, onEachPageLoad } from '../../../lib/pageInit';

interface Panels {
  show: (number: string) => void;
  /** The question that shows. */
  current: () => string;
  /** Called after every change with the number that shows now. */
  onShow: (listener: (number: string) => void) => void;
  /** Checks again whether the answer is longer than its field. */
  measure: () => void;
}

function setUpPanels(root: HTMLElement): Panels {
  const panels = [...root.querySelectorAll<HTMLElement>('[data-fq-panel]')];
  const picks = [...root.querySelectorAll<HTMLElement>('[data-fq-pick]')];
  const steps = [...root.querySelectorAll<HTMLButtonElement>('[data-fq-step]')];
  const numbers = panels.map((panel) => panel.dataset.fqPanel ?? '');
  const listeners: ((number: string) => void)[] = [];
  let current = panels.find((panel) => !panel.hidden)?.dataset.fqPanel ?? numbers[0];

  const scrollOf = (number: string) =>
    panels[numbers.indexOf(number)]?.querySelector<HTMLElement>('[data-fq-scroll]');

  // An answer longer than its field scrolls inside it: then the field takes
  // keyboard focus, so the arrow keys reach the rest of the text.
  const measure = () => {
    const scroll = scrollOf(current);
    if (!scroll) return;
    if (scroll.scrollHeight > scroll.clientHeight + 1) {
      scroll.tabIndex = 0;
      scroll.setAttribute('role', 'group');
      scroll.setAttribute(
        'aria-labelledby',
        panels[numbers.indexOf(current)].getAttribute('aria-labelledby') ?? '',
      );
    } else {
      scroll.removeAttribute('tabindex');
      scroll.removeAttribute('role');
      scroll.removeAttribute('aria-labelledby');
    }
  };

  const show = (number: string) => {
    if (!numbers.includes(number)) return;
    current = number;
    panels.forEach((panel) => (panel.hidden = panel.dataset.fqPanel !== number));
    picks.forEach((pick) => {
      if (pick.dataset.fqPick === number) pick.setAttribute('aria-current', 'true');
      else pick.removeAttribute('aria-current');
    });
    const index = numbers.indexOf(number);
    steps.forEach((step) => {
      const disabled = numbers[index + Number(step.dataset.fqStep)] === undefined;
      // A button that is switched off loses the focus: hand it to the other one.
      if (disabled && document.activeElement === step) {
        steps.find((other) => other !== step)?.focus();
      }
      step.disabled = disabled;
    });
    const scroll = scrollOf(number);
    if (scroll) scroll.scrollTop = 0;
    measure();
    listeners.forEach((listener) => listener(number));
  };

  steps.forEach((step) =>
    step.addEventListener('click', () => {
      const next = numbers[numbers.indexOf(current) + Number(step.dataset.fqStep)];
      if (next !== undefined) show(next);
    }),
  );
  const wrapper = root.querySelector<HTMLElement>('[data-fq-panels]');
  if (wrapper) new ResizeObserver(measure).observe(wrapper);
  show(current);

  return { show, current: () => current, onShow: (listener) => listeners.push(listener), measure };
}

interface Sheet {
  open: () => void;
  close: () => void;
}

/**
 * `home`: where the panels stand while the sheet is closed (the reading
 * field of a wide screen). Without it the panels live in the sheet.
 */
function setUpSheet(root: HTMLElement, panels: Panels, phone: MediaQueryList, home?: HTMLElement) {
  const sheet = root.querySelector<HTMLDialogElement>('[data-fq-sheet]');
  const body = sheet?.querySelector<HTMLElement>('[data-fq-sheet-body]');
  const wrapper = root.querySelector<HTMLElement>('[data-fq-panels]');
  if (!sheet || !body || !wrapper) return null;
  const prefix = sheet.id.replace(/-sheet$/, '');
  const name = () =>
    sheet.setAttribute('aria-labelledby', `${prefix}-question-${panels.current()}`);
  panels.onShow(name);

  const open = () => {
    if (home) body.append(wrapper);
    name();
    if (!sheet.open) sheet.showModal();
    // Phones: the page behind the sheet does not scroll along.
    if (phone.matches) document.documentElement.style.overflow = 'hidden';
    panels.measure();
  };
  const close = () => {
    if (sheet.open) sheet.close();
  };
  sheet.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    if (home) home.append(wrapper);
    panels.measure();
  });
  sheet.querySelector('[data-fq-close]')?.addEventListener('click', close);
  // A click beside the sheet (on the dimmed page) closes it.
  sheet.addEventListener('click', (event) => {
    if (event.target === sheet) close();
  });
  return { open, close } satisfies Sheet;
}

/** The tablist of the topics; `onSelect` gets the group that shows now. */
function setUpTabs(root: HTMLElement, onSelect?: (group: HTMLElement) => void) {
  const tabs = [...root.querySelectorAll<HTMLElement>('[role="tab"]')];
  const groupOf = (tab: HTMLElement) =>
    document.getElementById(tab.getAttribute('aria-controls') ?? '');

  const select = (tab: HTMLElement, { focus = false, silent = false } = {}) => {
    tabs.forEach((other) => {
      const selected = other === tab;
      other.setAttribute('aria-selected', String(selected));
      other.tabIndex = selected ? 0 : -1;
      const group = groupOf(other);
      group?.toggleAttribute('data-fq-off', !selected);
      if (group) group.inert = !selected;
    });
    if (focus) tab.focus();
    const group = groupOf(tab);
    if (group && !silent) onSelect?.(group);
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      const last = tabs.length - 1;
      const target = {
        ArrowRight: index === last ? 0 : index + 1,
        ArrowDown: index === last ? 0 : index + 1,
        ArrowLeft: index === 0 ? last : index - 1,
        ArrowUp: index === 0 ? last : index - 1,
        Home: 0,
        End: last,
      }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      select(tabs[target], { focus: true });
    });
  });
  if (tabs[0]) select(tabs[0], { silent: true });

  return {
    /** Shows the group that holds `element`, without calling `onSelect`. */
    reveal: (element: Element) => {
      const tab = tabs.find((candidate) => groupOf(candidate)?.contains(element));
      if (tab && tab.getAttribute('aria-selected') !== 'true') select(tab, { silent: true });
    },
  };
}

/**
 * Rows that open in place, one at a time. `intercept` may take a click over
 * (draft D on wide screens opens the sheet instead) by returning true.
 */
function setUpRows(root: HTMLElement, intercept?: (row: HTMLDetailsElement) => boolean) {
  const rows = [...root.querySelectorAll<HTMLDetailsElement>('[data-fq-row]')];
  rows.forEach((row) => {
    const summary = row.querySelector('summary');
    summary?.addEventListener('click', (event) => {
      event.preventDefault();
      if (intercept?.(row)) return;
      const before = summary.getBoundingClientRect().top;
      const opening = !row.open;
      rows.forEach((other) => (other.open = other === row && opening));
      // Another answer closed above: put the tapped question back where it was.
      const shift = summary.getBoundingClientRect().top - before;
      if (Math.abs(shift) > 0.5) window.scrollBy({ top: shift, behavior: 'instant' });
    });
  });
  return { closeAll: () => rows.forEach((row) => (row.open = false)) };
}

onEachPageLoad('[data-fq-layout]', (root) => {
  const phone = window.matchMedia(MOBILE_QUERY);
  const layout = root.dataset.fqLayout;
  const cleanups: (() => void)[] = [];
  const onPhoneChange = (listener: () => void) => {
    phone.addEventListener('change', listener);
    cleanups.push(() => phone.removeEventListener('change', listener));
  };

  // The note sheets (z1 …) are draft C with another reading field.
  const likeC = layout === 'c' || layout?.startsWith('z') === true;
  if (layout === 'a' || likeC) {
    const field = root.querySelector<HTMLElement>('[data-fq-field]') ?? undefined;
    const panels = setUpPanels(root);
    const sheet = setUpSheet(root, panels, phone, field);
    const firstOf = new Map<HTMLElement, string>();
    const tabs = likeC
      ? setUpTabs(root, (group) => {
          // A topic shows the question last read in it, at first its first one.
          const number =
            firstOf.get(group) ??
            group.querySelector<HTMLElement>('[data-fq-pick]')?.dataset.fqPick;
          if (number) panels.show(number);
        })
      : null;
    const picks = [...root.querySelectorAll<HTMLElement>('[data-fq-pick]')];
    panels.onShow((number) => {
      const pick = picks.find((candidate) => candidate.dataset.fqPick === number);
      const group = pick?.closest<HTMLElement>('[role="tabpanel"]');
      if (pick && group) {
        firstOf.set(group, number);
        tabs?.reveal(pick);
      }
    });
    picks.forEach((pick) =>
      pick.addEventListener('click', () => {
        panels.show(pick.dataset.fqPick ?? '');
        if (phone.matches) sheet?.open();
      }),
    );
    onPhoneChange(() => sheet?.close());
  }

  if (layout === 'b') {
    const rows = setUpRows(root);
    setUpTabs(root, rows.closeAll);
  }

  if (layout === 'd') {
    const panels = setUpPanels(root);
    const sheet = setUpSheet(root, panels, phone);
    const rows = setUpRows(root, (row) => {
      if (phone.matches) return false;
      panels.show(row.dataset.fqRow ?? '');
      sheet?.open();
      return true;
    });
    // Wide screens: a question opens the sheet, and says so.
    const mark = () => {
      root.querySelectorAll('[data-fq-row] > summary').forEach((summary) => {
        if (phone.matches) summary.removeAttribute('aria-haspopup');
        else summary.setAttribute('aria-haspopup', 'dialog');
      });
      if (phone.matches) sheet?.close();
      else rows.closeAll();
    };
    mark();
    onPhoneChange(mark);
  }

  root.dataset.fqReady = '';
  return () => cleanups.forEach((cleanup) => cleanup());
});
