/**
 * I-08 b "ab jetzt": sets the Beispiel-Zeitplan to the clock of the device.
 * The bar stays; only what stands at it changes: the clock times, the day
 * marks, a "jetzt" stroke at the start, the end time at "genießen" and the
 * "du" marks that fall into the night (dashed). The HTML always holds the
 * example plan; "beispiel" puts it back as it was.
 *
 * Rules (computed, to be confirmed by Valentin):
 * - a clock time = time of the device (hours and minutes) + the distance of
 *   its mark from the start of the plan (the marks keep their places);
 * - end = time of the device + length of the example plan, rounded to the
 *   nearest quarter of an hour, always with "ca.";
 * - day words by the midnights passed: heute, morgen, übermorgen; a day
 *   shorter than 2.5 h on the bar stays without its word (as in the example);
 * - night = from 23:00 until before 06:00.
 */
import { MIN_LABELED_PART_HOURS, formatClock } from '../../lib/schedule';
import type { PageInitCleanup } from '../../lib/pageInit';
import { counterVersion, showChange, shownText } from '../i11-counter/counter';

type ClockMode = 'example' | 'now';

// TODO(valentin): placeholder words.
const DAY_WORDS = ['heute', 'morgen', 'übermorgen'];
const NIGHT_FROM = 23;
const NIGHT_UNTIL = 6;
/** While "ab jetzt" shows, the times follow the clock. */
const REFRESH_MS = 30_000;

const dayWord = (clockHours: number) => DAY_WORDS[Math.floor(clockHours / 24)] ?? '';

function isNight(clockHours: number) {
  const hourOfDay = ((clockHours % 24) + 24) % 24;
  return hourOfDay >= NIGHT_FROM || hourOfDay < NIGHT_UNTIL;
}

/** Day stretches of a plan that starts at `nowHours` and is `span` hours long. */
function dayStretches(nowHours: number, span: number) {
  const edges = [0];
  for (let midnight = 24 - nowHours; midnight < span; midnight += 24) {
    if (midnight > 0) edges.push(midnight);
  }
  edges.push(span);
  return edges.slice(0, -1).map((from, index) => {
    const to = edges[index + 1];
    return {
      from,
      to,
      word: to - from >= MIN_LABELED_PART_HOURS ? dayWord(nowHours + from) : '',
    };
  });
}

/** One drawing of a schedule (horizontal or vertical) with its example day marks. */
interface Drawing {
  element: HTMLElement;
  vertical: boolean;
  /** Length of the plan in hours. */
  span: number;
  dayHost: HTMLElement;
  exampleDays: HTMLElement[];
  nowDays: HTMLElement[];
}

export function initFromNow(control: HTMLElement): PageInitCleanup | void {
  const root = control.closest<HTMLElement>('[data-recipe]');
  const section = control.closest<HTMLElement>('.recipe-schedule');
  if (!root || !section) return;
  const spans = JSON.parse(control.dataset.spans ?? '{}') as Record<string, number>;
  const buttons = [...control.querySelectorAll<HTMLButtonElement>('[data-clock-mode]')];
  const status = control.querySelector<HTMLElement>('[data-clock-status]');
  let mode: ClockMode = 'example';
  let timer: number | undefined;

  const drawings: Drawing[] = [...section.querySelectorAll<HTMLElement>('[data-schedule]')].flatMap(
    (figure) =>
      [false, true].flatMap((vertical) => {
        const element = figure.querySelector<HTMLElement>(
          vertical ? '.schedule__vertical' : '.schedule__horizontal',
        );
        const dayHost = element?.querySelector<HTMLElement>(vertical ? '.sv__axis' : '.sh__days');
        const span = spans[figure.dataset.plan ?? ''];
        if (!element || !dayHost || !span) return [];
        const exampleDays = [
          ...dayHost.querySelectorAll<HTMLElement>(vertical ? '.sv__day' : '.sh__day'),
        ];
        return [{ element, vertical, span, dayHost, exampleDays, nowDays: [] }];
      }),
  );

  /** Share of the plan (0 to 1) at which a mark stands, from its inline style. */
  const shareOf = (mark: HTMLElement, vertical: boolean) =>
    parseFloat(vertical ? mark.style.top : mark.style.left) / 100;

  const setClock = (label: HTMLElement, text: string, animate: boolean) => {
    const before = shownText(label);
    if (before === text) return;
    // With I-11 b the digits roll, from the left; else the time changes at once.
    if (animate && counterVersion() === 'b' && label.getClientRects().length > 0) {
      showChange(label, before, text, 'b', true);
    } else {
      label.textContent = text;
    }
  };

  /** Day marks of "ab jetzt": clones of the example marks, so they look alike. */
  function buildDays(drawing: Drawing, nowHours: number) {
    const template = drawing.exampleDays[0];
    const labelTemplate = drawing.exampleDays
      .map((day) => day.querySelector<HTMLElement>('.schedule__day-label'))
      .find(Boolean);
    if (!template || !labelTemplate) return [];
    return dayStretches(nowHours, drawing.span).flatMap((stretch, index) => {
      if (drawing.vertical && !stretch.word) return [];
      const day = template.cloneNode(false) as HTMLElement;
      const offset = `${((stretch.from / drawing.span) * 100).toFixed(3)}%`;
      const length = `${(((stretch.to - stretch.from) / drawing.span) * 100).toFixed(3)}%`;
      day.setAttribute(
        'style',
        drawing.vertical ? `top: ${offset}` : `left: ${offset}; width: ${length}`,
      );
      if (index === 0) day.dataset.clockFirst = '';
      if (stretch.word) {
        const label = labelTemplate.cloneNode(false) as HTMLElement;
        label.textContent = stretch.word;
        day.append(label);
      }
      return [day];
    });
  }

  function apply(animate: boolean) {
    const date = new Date();
    const nowHours = date.getHours() + date.getMinutes() / 60;
    const isNow = mode === 'now';
    let end = '';
    for (const drawing of drawings) {
      const { element, vertical, span } = drawing;
      const timeAt = (mark: HTMLElement) => nowHours + shareOf(mark, vertical) * span;
      element.querySelectorAll<HTMLElement>('.sh__mark, .sv__mark').forEach((mark) => {
        const label = mark.querySelector<HTMLElement>('.schedule__clock-label');
        if (!label) return;
        label.dataset.example ??= shownText(label);
        setClock(label, isNow ? formatClock(timeAt(mark)) : label.dataset.example, animate);
      });
      element.querySelectorAll<HTMLElement>('.sh__tick, .sv__tick').forEach((tick) => {
        tick.toggleAttribute('data-night', isNow && isNight(timeAt(tick)));
      });
      drawing.nowDays.forEach((day) => day.remove());
      drawing.nowDays = isNow ? buildDays(drawing, nowHours) : [];
      drawing.exampleDays.forEach((day) => {
        if (isNow) day.remove();
        else drawing.dayHost.append(day);
      });
      drawing.dayHost.append(...drawing.nowDays);
      // End: on the quarter hour, never without "ca.".
      const endHours = Math.round((nowHours + span) * 4) / 4;
      const endTime = element.querySelector<HTMLElement>('[data-clock-end-time]');
      const endDay = element.querySelector<HTMLElement>('[data-clock-end-day]');
      if (endTime) endTime.textContent = isNow ? `ca. ${formatClock(endHours)}` : '';
      if (endDay) endDay.textContent = isNow ? dayWord(endHours) : '';
      if (element.getClientRects().length > 0) {
        end = `jetzt ${formatClock(nowHours)}, genießen ca. ${dayWord(endHours)} ${formatClock(endHours)}`;
      }
    }
    if (status) status.textContent = isNow ? `ab jetzt: ${end}` : '';
  }

  function setMode(next: ClockMode, animate = true) {
    mode = next;
    root!.dataset.clock = mode;
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.clockMode === mode));
    });
    window.clearInterval(timer);
    timer = mode === 'now' ? window.setInterval(() => apply(false), REFRESH_MS) : undefined;
    apply(animate);
  }

  const listeners = new AbortController();
  const { signal } = listeners;
  control.addEventListener(
    'click',
    (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>('[data-clock-mode]');
      // I-09: the switch waits until the plan has drawn itself.
      if (!button || section.hasAttribute('data-schedule-drawing')) return;
      setMode(button.dataset.clockMode === 'now' ? 'now' : 'example');
    },
    { signal },
  );
  // Switched off in the ideas panel: back to the example.
  document.addEventListener(
    'ph4:ideen',
    () => {
      if (mode === 'now' && document.documentElement.getAttribute('data-idee-8') !== 'b') {
        setMode('example', false);
      }
    },
    { signal },
  );
  // The plan toggle shows another schedule: its visible end goes into the status line.
  root.addEventListener('click', () => mode === 'now' && window.setTimeout(() => apply(false)), {
    signal,
  });
  control.hidden = false;

  return () => {
    listeners.abort();
    window.clearInterval(timer);
    if (mode === 'now') setMode('example', false);
  };
}
