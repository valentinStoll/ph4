/**
 * Behaviour of the home section "Was ich gelernt habe" (HomeLessons.astro):
 *
 * - topics: a tablist (arrow keys, Home, End); one topic shows its questions.
 * - answer: one answer shows on the note sheet; the lines of the index pick
 *   it, two buttons turn to the question before and after. Turning past the
 *   end of a topic takes the topic along.
 * - phones: the answers move into a modal <dialog> that comes up from the
 *   bottom edge; closing it gives the focus back to the question.
 * - filter: with a kind ticked only its questions show; counts, topic and
 *   answer follow.
 * - anchors: called with the anchor of a question (from a recipe or the
 *   starter page) the section shows its topic and its answer.
 *
 * Nothing here animates; the sheet and the answer come in with CSS, which
 * the global reduced-motion rule cuts short.
 */
import { MOBILE_QUERY, type PageInitCleanup } from './pageInit';

const countLabel = (count: number) => `${count} ${count === 1 ? 'frage' : 'fragen'}`;

export function initHomeLessons(section: HTMLElement): PageInitCleanup | void {
  const tabs = [...section.querySelectorAll<HTMLElement>('[role="tab"]')];
  const picks = [...section.querySelectorAll<HTMLElement>('[data-lessons-pick]')];
  const panels = [...section.querySelectorAll<HTMLElement>('[data-lessons-panel]')];
  const steps = [...section.querySelectorAll<HTMLButtonElement>('[data-lessons-step]')];
  const filters = [...section.querySelectorAll<HTMLInputElement>('[data-faq-filter] input')];
  const field = section.querySelector<HTMLElement>('[data-lessons-field]');
  const wrapper = section.querySelector<HTMLElement>('[data-lessons-panels]');
  const sheet = section.querySelector<HTMLDialogElement>('[data-lessons-sheet]');
  const sheetBody = sheet?.querySelector<HTMLElement>('[data-lessons-sheet-body]');
  if (!field || !wrapper || !sheet || !sheetBody || panels.length === 0) return;

  const phone = window.matchMedia(MOBILE_QUERY);
  const ids = panels.map((panel) => panel.id);
  const groupOf = (tab: HTMLElement) =>
    document.getElementById(tab.getAttribute('aria-controls') ?? '');
  const pickOf = (id: string) => picks.find((pick) => pick.dataset.lessonsPick === id);
  const tabOf = (id: string) => {
    const pick = pickOf(id);
    return tabs.find((tab) => pick && groupOf(tab)?.contains(pick));
  };
  /** The question each topic showed last; at first its first one. */
  const lastOf = new Map<HTMLElement, string>();
  let current = panels.find((panel) => !panel.hidden)?.id ?? ids[0];

  // ---------- Filter ----------
  const tickedKinds = () => filters.filter((input) => input.checked).map((input) => input.value);
  /** True while the filter lets the question through. */
  const allowed = (id: string) => {
    const ticked = tickedKinds();
    return ticked.length === 0 || ticked.includes(pickOf(id)?.dataset.faqKind ?? '');
  };
  const allowedIn = (tab: HTMLElement) =>
    picks
      .filter((pick) => groupOf(tab)?.contains(pick))
      .map((pick) => pick.dataset.lessonsPick ?? '')
      .filter(allowed);

  // ---------- Answer ----------
  // An answer longer than the sheet scrolls inside it: then the scrolling
  // part takes keyboard focus, so the arrow keys reach the rest of the text.
  const measure = () => {
    const panel = panels[ids.indexOf(current)];
    const scroll = panel?.querySelector<HTMLElement>('[data-lessons-scroll]');
    if (!scroll) return;
    if (scroll.scrollHeight > scroll.clientHeight + 1) {
      scroll.tabIndex = 0;
      scroll.setAttribute('role', 'group');
      scroll.setAttribute('aria-labelledby', panel.getAttribute('aria-labelledby') ?? '');
    } else {
      scroll.removeAttribute('tabindex');
      scroll.removeAttribute('role');
      scroll.removeAttribute('aria-labelledby');
    }
  };

  /** The question before (-1) or after (1) the one that shows, within the filter. */
  const neighbour = (direction: number) => {
    for (
      let index = ids.indexOf(current) + direction;
      ids[index] !== undefined;
      index += direction
    ) {
      if (allowed(ids[index])) return ids[index];
    }
    return undefined;
  };

  const syncSteps = () => {
    steps.forEach((step) => {
      const disabled = neighbour(Number(step.dataset.lessonsStep)) === undefined;
      // A button that is switched off loses the focus: hand it to the other one.
      if (disabled && document.activeElement === step) {
        steps.find((other) => other !== step && !other.disabled)?.focus();
      }
      step.disabled = disabled;
    });
  };

  const selectTab = (tab: HTMLElement, focus = false) => {
    tabs.forEach((other) => {
      const selected = other === tab;
      other.setAttribute('aria-selected', String(selected));
      other.tabIndex = selected ? 0 : -1;
      const group = groupOf(other);
      group?.toggleAttribute('data-lessons-off', !selected);
      if (group) group.inert = !selected;
    });
    if (focus) tab.focus();
  };

  const show = (id: string) => {
    if (!ids.includes(id)) return;
    current = id;
    panels.forEach((panel) => (panel.hidden = panel.id !== id));
    picks.forEach((pick) => {
      if (pick.dataset.lessonsPick === id) pick.setAttribute('aria-current', 'true');
      else pick.removeAttribute('aria-current');
    });
    const tab = tabOf(id);
    if (tab) {
      lastOf.set(tab, id);
      if (tab.getAttribute('aria-selected') !== 'true') selectTab(tab);
    }
    sheet.setAttribute('aria-labelledby', `${id}-titel`);
    const scroll = panels[ids.indexOf(id)].querySelector<HTMLElement>('[data-lessons-scroll]');
    if (scroll) scroll.scrollTop = 0;
    syncSteps();
    measure();
  };

  /** A topic shows the question last read in it, else its first one the filter lets through. */
  const openTab = (tab: HTMLElement, focus = false) => {
    selectTab(tab, focus);
    const inTab = allowedIn(tab);
    const last = lastOf.get(tab);
    const id = last && inTab.includes(last) ? last : inTab[0];
    if (id) show(id);
  };

  // ---------- Sheet (phones) ----------
  const openSheet = () => {
    sheetBody.append(wrapper);
    if (!sheet.open) sheet.showModal();
    // The page behind the sheet does not scroll along.
    document.documentElement.style.overflow = 'hidden';
    measure();
  };
  const closeSheet = () => {
    if (sheet.open) sheet.close();
  };
  const onSheetClose = () => {
    document.documentElement.style.overflow = '';
    field.append(wrapper);
    measure();
  };
  // A tap beside the sheet (on the dimmed page) closes it.
  const onSheetClick = (event: MouseEvent) => {
    if (event.target === sheet) closeSheet();
  };

  // ---------- Wiring ----------
  const controller = new AbortController();
  const { signal } = controller;

  /** A topic the filter emptied is inactive (C1): not chosen by click or arrow key. */
  const isEmpty = (tab: HTMLElement) => tab.getAttribute('aria-disabled') === 'true';

  /** The next topic from `start` in `step` direction (wrapping) that is not empty. */
  const nextActive = (start: number, step: number) => {
    for (let offset = 0; offset < tabs.length; offset += 1) {
      const candidate = tabs[(((start + step * offset) % tabs.length) + tabs.length) % tabs.length];
      if (!isEmpty(candidate)) return candidate;
    }
    return undefined;
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener(
      'click',
      () => {
        if (!isEmpty(tab)) openTab(tab);
      },
      { signal },
    );
    tab.addEventListener(
      'keydown',
      (event) => {
        const last = tabs.length - 1;
        const find = {
          ArrowRight: () => nextActive(index + 1, 1),
          ArrowDown: () => nextActive(index + 1, 1),
          ArrowLeft: () => nextActive(index - 1, -1),
          ArrowUp: () => nextActive(index - 1, -1),
          Home: () => nextActive(0, 1),
          End: () => nextActive(last, -1),
        }[event.key];
        if (!find) return;
        event.preventDefault();
        const target = find();
        if (target) openTab(target, true);
      },
      { signal },
    );
  });

  picks.forEach((pick) =>
    pick.addEventListener(
      'click',
      () => {
        show(pick.dataset.lessonsPick ?? '');
        if (phone.matches) openSheet();
      },
      { signal },
    ),
  );

  steps.forEach((step) =>
    step.addEventListener(
      'click',
      () => {
        const next = neighbour(Number(step.dataset.lessonsStep));
        if (next) show(next);
      },
      { signal },
    ),
  );

  const applyFilter = () => {
    picks.forEach((pick) => {
      const line = pick.closest('li');
      if (line) line.hidden = !allowed(pick.dataset.lessonsPick ?? '');
    });
    tabs.forEach((tab) => {
      const count = allowedIn(tab).length;
      tab.toggleAttribute('data-lessons-empty', count === 0);
      if (count === 0) tab.setAttribute('aria-disabled', 'true');
      else tab.removeAttribute('aria-disabled');
      const label = tab.querySelector('[data-lessons-count]');
      if (label) label.textContent = countLabel(count);
    });
    if (!allowed(current)) {
      // The answer that shows was filtered out: the next one of its topic,
      // else the first one anywhere that the filter lets through.
      const tab = tabOf(current);
      const next = (tab && allowedIn(tab)[0]) ?? ids.find(allowed);
      if (next) show(next);
    }
    syncSteps();
  };
  filters.forEach((input) => input.addEventListener('change', applyFilter, { signal }));

  sheet.addEventListener('close', onSheetClose, { signal });
  sheet.addEventListener('click', onSheetClick, { signal });
  sheet.querySelector('[data-lessons-close]')?.addEventListener('click', closeSheet, { signal });
  phone.addEventListener('change', closeSheet, { signal });

  // Called with the anchor of a question: show it. A filter would hide it,
  // so the ticks are taken out first. The answer itself may be hidden (the
  // browser cannot scroll to it), so the section is brought into view here.
  const openTarget = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!ids.includes(id)) {
      const tab = tabs.find((candidate) => candidate.id === id);
      if (tab) openTab(tab);
      return;
    }
    filters.forEach((input) => (input.checked = false));
    applyFilter();
    show(id);
    if (phone.matches) {
      pickOf(id)?.scrollIntoView({ block: 'center' });
      openSheet();
    } else {
      section.scrollIntoView({ block: 'start' });
    }
  };
  window.addEventListener('hashchange', openTarget, { signal });

  const observer = new ResizeObserver(measure);
  observer.observe(wrapper);

  const firstTab = tabOf(current) ?? tabs[0];
  if (firstTab) selectTab(firstTab);
  show(current);
  applyFilter();
  openTarget();
  section.dataset.lessonsReady = '';

  return () => {
    controller.abort();
    observer.disconnect();
    closeSheet();
    document.documentElement.style.overflow = '';
  };
}
