/**
 * Behaviour of the home section "Was ich gelernt habe" (HomeLessons.astro),
 * the open lab notebook:
 *
 * - topics: a tablist (arrow keys, Home, End); one topic shows its questions.
 * - answer: one answer shows on the right page; the lines of the contents
 *   pick it, two buttons turn to the question before and after. Turning past
 *   the end of a topic takes the topic along. Nothing scrolls inside the
 *   page: the book is as tall as its answer needs (CSS).
 * - phones: one page at a time. A tap on a question turns from the contents
 *   to its answer (`data-lessons-reading` on the section); the bar on top of
 *   the answer, Escape or a register tab turns back, and the focus returns
 *   to the question.
 * - filter: with a kind ticked only its questions show; topics and answer
 *   follow.
 * - anchors: called with the anchor of a question (from a recipe or the
 *   starter page) the section shows its topic and its answer.
 *
 * Nothing here animates; the answer comes in with CSS, which the global
 * reduced-motion rule cuts short.
 */
import { MOBILE_QUERY, type PageInitCleanup } from './pageInit';

export function initHomeLessons(section: HTMLElement): PageInitCleanup | void {
  const tabs = [...section.querySelectorAll<HTMLElement>('[role="tab"]')];
  const picks = [...section.querySelectorAll<HTMLElement>('[data-lessons-pick]')];
  const panels = [...section.querySelectorAll<HTMLElement>('[data-lessons-panel]')];
  const steps = [...section.querySelectorAll<HTMLButtonElement>('[data-lessons-step]')];
  const filters = [...section.querySelectorAll<HTMLInputElement>('[data-faq-filter] input')];
  const tablist = section.querySelector<HTMLElement>('[data-lessons-tabs]');
  const back = section.querySelector<HTMLElement>('[data-lessons-back]');
  const backTopic = section.querySelector<HTMLElement>('[data-lessons-back-topic]');
  if (!tablist || !back || panels.length === 0) return;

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
    if (backTopic) backTopic.textContent = tab.dataset.lessonsTopic ?? '';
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
    syncSteps();
  };

  /** A topic shows the question last read in it, else its first one the filter lets through. */
  const openTab = (tab: HTMLElement, focus = false) => {
    selectTab(tab, focus);
    const inTab = allowedIn(tab);
    const last = lastOf.get(tab);
    const id = last && inTab.includes(last) ? last : inTab[0];
    if (id) show(id);
  };

  // ---------- Phones: contents page or answer page ----------
  const isReading = () => section.hasAttribute('data-lessons-reading');
  /** Turns to the answer; the book comes into view if its top edge is not. */
  const turnToAnswer = () => {
    section.toggleAttribute('data-lessons-reading', true);
    tablist.scrollIntoView({ block: 'nearest' });
  };
  const turnBack = () => section.removeAttribute('data-lessons-reading');
  /** Back to the contents by hand: the focus returns to the question read. */
  const leaveAnswer = () => {
    if (!isReading()) return;
    turnBack();
    pickOf(current)?.focus({ preventScroll: true });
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
        if (isEmpty(tab)) return;
        turnBack();
        openTab(tab);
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
        if (!target) return;
        turnBack();
        openTab(target, true);
      },
      { signal },
    );
  });

  picks.forEach((pick) =>
    pick.addEventListener(
      'click',
      () => {
        show(pick.dataset.lessonsPick ?? '');
        if (!phone.matches) return;
        turnToAnswer();
        // The line is gone with its page: the focus goes to the bar that turns back.
        back.focus({ preventScroll: true });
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

  back.addEventListener('click', leaveAnswer, { signal });
  section.addEventListener(
    'keydown',
    (event) => {
      if (event.key === 'Escape' && isReading()) {
        event.preventDefault();
        leaveAnswer();
      }
    },
    { signal },
  );

  const applyFilter = () => {
    picks.forEach((pick) => {
      const line = pick.closest('li');
      if (line) line.hidden = !allowed(pick.dataset.lessonsPick ?? '');
    });
    tabs.forEach((tab) => {
      const empty = allowedIn(tab).length === 0;
      tab.toggleAttribute('data-lessons-empty', empty);
      if (empty) tab.setAttribute('aria-disabled', 'true');
      else tab.removeAttribute('aria-disabled');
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
  // Leaving the phone layout: both pages show again.
  phone.addEventListener('change', turnBack, { signal });

  // Called with the anchor of a question: show it. A filter would hide it,
  // so the ticks are taken out first. The answer itself may be hidden (the
  // browser cannot scroll to it), so the section is brought into view here.
  const openTarget = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!ids.includes(id)) {
      const tab = tabs.find((candidate) => candidate.id === id);
      if (tab) {
        turnBack();
        openTab(tab);
      }
      return;
    }
    filters.forEach((input) => (input.checked = false));
    applyFilter();
    show(id);
    if (phone.matches) section.toggleAttribute('data-lessons-reading', true);
    section.scrollIntoView({ block: 'start' });
  };
  window.addEventListener('hashchange', openTarget, { signal });

  const firstTab = tabOf(current) ?? tabs[0];
  if (firstTab) selectTab(firstTab);
  show(current);
  applyFilter();
  openTarget();
  section.dataset.lessonsReady = '';

  return () => {
    controller.abort();
    turnBack();
  };
}
