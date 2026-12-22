/**
 * The Beispiel-Zeitplan draws itself (ideas round I-09 b; Valentin's order of
 * 2026-12-19, Einbau 23): when the plan comes into view it is built in two
 * parts. A change of the plan after that no longer draws it again: the
 * stretches travel to their new places in 0.7 s (N5-02b, Valentin
 * 2026-12-22; src/lib/scheduleTravel.ts), now or when the plan comes into
 * view. Reduced motion: the new plan stands at once.
 *
 * 1. The time axis, fairly fast: a 2px blue pen line travels once along the
 *    axis (laptop: to the right, phone: downwards) and uncovers the bar with
 *    its fills and ticks. 1.4 s (2 × 0.7), linear: time is a length.
 * 2. Then the texts, one after the other, 2 to 3 s. First the printed ones
 *    along the axis in quick succession (clock times, day marks, the labels
 *    on the bar), then the pencil notes along the axis, each written letter
 *    by letter and each only when the one before is done. "genießen" comes
 *    last.
 *
 * Only transform, opacity and clip-path are animated, so no frame needs a
 * layout. Everything is measured once before the run (the letters of the
 * notes on untransformed copies), then nothing is read or written until the
 * end. The HTML is the finished plan: every cover is a paused animation that
 * is cancelled at the end, so nothing stays on the elements. The drawing is
 * aria-hidden; screen readers have the full plan as text from the start.
 * No scroll handler (IntersectionObserver). Reduced motion, print and no JS:
 * the plan stands finished.
 */
import { REDUCED_MOTION_QUERY, type PageInitCleanup } from './pageInit';
import { layoutScheduleChips } from './scheduleChips';
import { buildScheduleTravel } from './scheduleTravel';

const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
const print = window.matchMedia('print');

/** Part 1, the time axis: two base beats. */
export const PEN_MS = 1400;
/** Part 2, the texts: between these two lengths, whatever the plan holds. */
export const TEXTS_MIN_MS = 2000;
export const TEXTS_MAX_MS = 3000;
const MARK_MS = 200;
const HALF_BEAT_MS = 350;
/** One letter of a pencil note, at most. */
const LETTER_MS = 26;
/** The printed texts (clock times, day marks, labels on the bar) follow each other this fast, at most ... */
const PRINTED_TEXT_MS = 40;
/** ... and all of them together take no longer than this. */
const PRINTED_TEXTS_MS = 600;
/** Rest after the last letter of a note. */
const NOTE_REST_MS = 60;
/** The "du" marks reach this far beyond the bar on both sides. */
const TICK_OVERHANG = '-6px';
/** Room around a note for the overhang of the handwriting. */
const NOTE_PAD = 8;

const canDraw = () => !reducedMotion.matches && !print.matches;

const token = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

interface Run {
  play(): void;
  /** Cancels every animation and removes the pen: the plan stands finished. */
  finish(): void;
}

interface LetterBox {
  right: number;
  top: number;
  bottom: number;
}

/**
 * The box of every letter of every note in the note's own (untransformed)
 * coordinates. The notes are rotated, so each one is measured on a hidden
 * copy without the transform: all copies are added first, then all are read,
 * then all are removed (one layout).
 */
function measureLetters(notes: HTMLElement[]): LetterBox[][] {
  const copies = notes.map((note) => {
    const copy = note.cloneNode(true) as HTMLElement;
    copy.style.transform = 'none';
    copy.style.visibility = 'hidden';
    note.after(copy);
    return copy;
  });
  const range = document.createRange();
  const boxes = copies.map((copy) => {
    const origin = copy.getBoundingClientRect();
    const letters: LetterBox[] = [];
    const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent ?? '';
      for (let index = 0; index < text.length; index += 1) {
        range.setStart(node, index);
        range.setEnd(node, index + 1);
        const rect = range.getClientRects()[0];
        // Collapsed white space (line start, line end) has no box.
        if (!rect || rect.width === 0) continue;
        letters.push({
          right: rect.right - origin.left,
          top: rect.top - origin.top,
          bottom: rect.bottom - origin.top,
        });
      }
    }
    return letters;
  });
  copies.forEach((copy) => copy.remove());
  return boxes;
}

/** The whole note with the room around it. */
function wholeShape(width: number, height: number): string {
  const [left, top, right, bottom] = [-NOTE_PAD, -NOTE_PAD, width + NOTE_PAD, height + NOTE_PAD];
  return `polygon(${left}px ${top}px, ${right}px ${top}px, ${right}px ${top}px, ${right}px ${top}px, ${right}px ${bottom}px, ${left}px ${bottom}px)`;
}

/**
 * The written part of a note after each letter: the lines above the letter in
 * full and its own line up to it. The letter boxes of two lines overlap
 * (the handwriting is taller than its line), so a line starts halfway
 * between the boxes.
 */
function writtenShapes(letters: LetterBox[], width: number): string[] {
  const left = -NOTE_PAD;
  const right = width + NOTE_PAD;
  // The lines: a letter that starts below the middle of the line before opens a new one.
  const lines: { top: number; bottom: number }[] = [];
  const lineOf = letters.map((letter) => {
    const line = lines[lines.length - 1];
    if (!line || letter.top > (line.top + line.bottom) / 2) {
      lines.push({ top: letter.top, bottom: letter.bottom });
    } else {
      line.bottom = Math.max(line.bottom, letter.bottom);
    }
    return lines.length - 1;
  });
  const startOf = (index: number) =>
    index === 0 ? -NOTE_PAD : (lines[index - 1].bottom + lines[index].top) / 2;
  return letters.map((letter, index) => {
    const line = lineOf[index];
    const top = startOf(line);
    const bottom = line === lines.length - 1 ? lines[line].bottom + NOTE_PAD : startOf(line + 1);
    return `polygon(${left}px ${-NOTE_PAD}px, ${right}px ${-NOTE_PAD}px, ${right}px ${top}px, ${letter.right}px ${top}px, ${letter.right}px ${bottom}px, ${left}px ${bottom}px)`;
  });
}

interface TextTurn {
  /** Printed texts first, then the pencil notes, then "genießen". */
  kind: 'printed' | 'note' | 'end';
  /** Share of the plan (0 to 1) at which the text stands. */
  share: number;
  /** Printed texts at the same place: clock time and day first, then the label. */
  rank: number;
  /** Letters to write (pencil notes), 0 for a text that appears as a whole. */
  letters: number;
}

const TURN_ORDER: TextTurn['kind'][] = ['printed', 'note', 'end'];

/**
 * When each text starts (after the axis) and how long one letter takes. The
 * printed texts follow the axis in quick succession, then the notes follow
 * the axis, each when the one before is written, then "genießen". Many
 * letters are written faster so that everything fits into TEXTS_MAX_MS; a
 * plan with few texts gets even rests between its notes and takes
 * TEXTS_MIN_MS.
 */
function takeTurns(turns: TextTurn[]): { starts: number[]; letterMs: number } {
  const order = turns
    .map((_, index) => index)
    .sort(
      (a, b) =>
        TURN_ORDER.indexOf(turns[a].kind) - TURN_ORDER.indexOf(turns[b].kind) ||
        turns[a].share - turns[b].share ||
        turns[a].rank - turns[b].rank ||
        a - b,
    );
  const count = (kind: TextTurn['kind']) => turns.filter((turn) => turn.kind === kind).length;
  const printed = count('printed');
  const printedMs = printed ? Math.min(PRINTED_TEXT_MS, PRINTED_TEXTS_MS / printed) : 0;
  const letters = turns.reduce((sum, turn) => sum + turn.letters, 0);
  const fixed = printed * printedMs + count('note') * NOTE_REST_MS + count('end') * HALF_BEAT_MS;
  const letterMs = letters ? Math.min(LETTER_MS, Math.max(0, TEXTS_MAX_MS - fixed) / letters) : 0;
  const natural = fixed + letters * letterMs;
  const rest = Math.max(0, TEXTS_MIN_MS - natural) / Math.max(1, count('note'));
  const starts: number[] = [];
  let clock = PEN_MS;
  for (const index of order) {
    const turn = turns[index];
    starts[index] = clock;
    if (turn.kind === 'printed') clock += printedMs;
    else if (turn.kind === 'note') clock += turn.letters * letterMs + NOTE_REST_MS + rest;
    else clock += HALF_BEAT_MS;
  }
  return { starts, letterMs };
}

function buildRun(figure: HTMLElement, onEnd: () => void): Run | null {
  const horizontal = figure.querySelector<HTMLElement>('.schedule__horizontal');
  const isHorizontal = (horizontal?.getClientRects().length ?? 0) > 0;
  const drawing = isHorizontal
    ? horizontal
    : figure.querySelector<HTMLElement>('.schedule__vertical');
  const bar = drawing?.querySelector<HTMLElement>('.schedule__bar');
  if (!drawing || !bar) return null;

  const ease = token('--ease');
  const animations: Animation[] = [];
  let ended = false;

  // Read first: lengths, places and the letters of the notes.
  const all = (selector: string) => [...drawing.querySelectorAll<HTMLElement>(selector)];
  const length = isHorizontal ? bar.offsetWidth : bar.offsetHeight;
  /** Share of the plan (0 to 1) at which an element stands, from its inline place. */
  const shareOf = (element: HTMLElement) => {
    const place = isHorizontal ? element.style.left : element.style.top;
    const percent = /([\d.]+)%/.exec(place);
    return percent ? Number(percent[1]) / 100 : parseFloat(place) / length || 0;
  };
  const marks = all('.sh__mark, .sh__day, .sv__mark, .sv__day');
  // The labels on the bar: where their segment (laptop) or they themselves (phone) stand.
  const chips = all('.schedule__chip').filter((chip) => chip.getClientRects().length > 0);
  const chipShares = chips.map((chip) =>
    shareOf(chip.closest<HTMLElement>('.sh__segment, .sv__chip-anchor') ?? chip),
  );
  const notes = all('.sh__note, .sv__note');
  const noteSizes = notes.map((note) => [note.offsetWidth, note.offsetHeight]);
  const letters = measureLetters(notes);
  const strokes = all('.sh__stroke');
  const ends = all('.schedule__end');
  // Part 2: every text takes its turn.
  const printed = (share: number, rank: number): TextTurn => ({
    kind: 'printed',
    share,
    rank,
    letters: 0,
  });
  const { starts, letterMs } = takeTurns([
    ...marks.map((mark) => printed(shareOf(mark), 0)),
    ...chips.map((_, index) => printed(chipShares[index], 1)),
    ...notes.map((note, index): TextTurn => ({
      kind: 'note',
      share: shareOf(note),
      rank: 0,
      letters: letters[index].length,
    })),
    ...ends.map((): TextTurn => ({ kind: 'end', share: 0, rank: 0, letters: 0 })),
  ]);
  const markStarts = starts.slice(0, marks.length);
  const chipStarts = starts.slice(marks.length, marks.length + chips.length);
  const noteStarts = starts.slice(
    marks.length + chips.length,
    marks.length + chips.length + notes.length,
  );
  const endStarts = starts.slice(marks.length + chips.length + notes.length);

  // Then write: the pen and the paused covers.
  const add = (
    element: Element,
    keyframes: PropertyIndexedKeyframes | Keyframe[],
    timing: KeyframeAnimationOptions,
  ) => {
    const animation = element.animate(keyframes, { fill: 'both', ...timing });
    animation.pause();
    animations.push(animation);
  };

  // The edge: the bar (with its chips and "du" marks) is uncovered along the axis.
  const uncover = (to: 'right' | 'bottom', overhang: string) =>
    to === 'right'
      ? [`inset(${overhang} 100% ${overhang} 0)`, `inset(${overhang} 0 ${overhang} 0)`]
      : [`inset(0 ${overhang} 100% ${overhang})`, `inset(0 ${overhang} 0 ${overhang})`];
  add(
    bar,
    { clipPath: uncover(isHorizontal ? 'right' : 'bottom', TICK_OVERHANG) },
    { duration: PEN_MS, easing: 'linear' },
  );
  // The labels on the bar (phone: beside it) are texts: each comes at its turn.
  chips.forEach((chip, index) =>
    add(chip, { opacity: [0, 1] }, { delay: chipStarts[index], duration: MARK_MS, easing: ease }),
  );

  const pen = document.createElement('span');
  pen.className = `schedule-pen schedule-pen--${isHorizontal ? 'horizontal' : 'vertical'}`;
  drawing.querySelector(isHorizontal ? '.sh__clock' : '.sv__axis')?.append(pen);
  add(
    pen,
    {
      transform: isHorizontal
        ? ['translateX(0)', `translateX(${length}px)`]
        : ['translateY(0)', `translateY(${length}px)`],
    },
    { duration: PEN_MS, easing: 'linear' },
  );
  add(pen, { opacity: [1, 0] }, { delay: PEN_MS, duration: MARK_MS, easing: ease });

  marks.forEach((mark, index) =>
    add(mark, { opacity: [0, 1] }, { delay: markStarts[index], duration: MARK_MS, easing: ease }),
  );

  // A note is written letter by letter: its clip grows in steps, one per letter.
  notes.forEach((note, index) => {
    const boxes = letters[index];
    const start = noteStarts[index];
    if (boxes.length === 0) return;
    const hidden = 'polygon(0 0, 0 0, 0 0, 0 0, 0 0, 0 0)';
    const [width, height] = noteSizes[index];
    const frames: Keyframe[] = [
      { clipPath: hidden, easing: 'step-end', offset: 0 },
      ...writtenShapes(boxes, width).map((shape, step) => ({
        clipPath: shape,
        easing: 'step-end',
        offset: (step + 1) / (boxes.length + 1),
      })),
      { clipPath: wholeShape(width, height), offset: 1 },
    ];
    add(note, frames, { delay: start, duration: letterMs * boxes.length });
    // Laptop: the pencil stroke from the tick to the note comes with the first letter.
    const stroke = strokes[index];
    if (stroke) add(stroke, { opacity: [0, 1] }, { delay: start, duration: MARK_MS, easing: ease });
  });

  ends.forEach((end, index) =>
    add(
      end,
      { clipPath: uncover('right', '0') },
      { delay: endStarts[index], duration: HALF_BEAT_MS, easing: ease },
    ),
  );

  const finish = () => {
    if (ended) return;
    ended = true;
    animations.forEach((animation) => animation.cancel());
    pen.remove();
    onEnd();
  };
  return {
    play() {
      animations.forEach((animation) => animation.play());
      Promise.all(animations.map((animation) => animation.finished)).then(finish, () => undefined);
    },
    finish,
  };
}

/** Binds the schedule bars of one recipe page; returns the cleanup for onEachPageLoad. */
export function initScheduleDraws(bars: HTMLElement): PageInitCleanup | void {
  const visibleFigure = () => bars.querySelector<HTMLElement>('.schedule:not([hidden])');

  let run: Run | null = null;
  let playing = false;
  let inView: boolean | undefined;
  let shown = visibleFigure();
  /** The plan has stood in view once (drawn, or there at page load): switches travel. */
  let drawn = false;
  /** The plan whose places the reader last saw; a travel starts from there. */
  let seen = shown;

  const setDrawing = (drawing: boolean) => bars.toggleAttribute('data-schedule-drawing', drawing);
  const setTravelling = (travelling: boolean) =>
    bars.toggleAttribute('data-schedule-travelling', travelling);
  const stop = () => {
    run?.finish();
    run = null;
    playing = false;
  };
  const play = () => {
    if (!run || playing) return;
    playing = true;
    drawn = true;
    seen = visibleFigure();
    run.play();
  };
  /** Covers the visible plan; it draws itself now (in view) or when it comes into view. */
  const cover = () => {
    stop();
    const figure = visibleFigure();
    if (!canDraw() || !figure) return;
    run = buildRun(figure, () => {
      run = null;
      playing = false;
      setDrawing(false);
    });
    if (!run) return;
    setDrawing(true);
    if (inView) play();
  };
  /** N5-02b: the stretches travel from the plan last seen to the visible one. */
  const travel = () => {
    stop();
    const figure = visibleFigure();
    const from = seen;
    if (!canDraw() || !figure || !from || from === figure) {
      seen = figure;
      return;
    }
    run = buildScheduleTravel(from, figure, () => {
      run = null;
      playing = false;
      setTravelling(false);
      // The labels on the bar find their place again in the bar as it stands now.
      const bar = figure.querySelector<HTMLElement>('.sh__bar');
      if (bar && bar.getClientRects().length > 0) layoutScheduleChips(bar);
    });
    if (!run) {
      seen = figure;
      return;
    }
    setTravelling(true);
    if (inView) play();
  };

  const viewObserver = new IntersectionObserver(
    ([entry]) => {
      const first = inView === undefined;
      inView = entry.isIntersecting;
      // Page load: a plan that is already in view stays as it is.
      if (first && !inView) cover();
      else if (first) drawn = true;
      else if (inView) play();
    },
    // In view: the top of the plan has passed the lower third of the window.
    { rootMargin: '0px 0px -30% 0px' },
  );
  viewObserver.observe(bars);

  // Another plan is shown: before its first appearance it waits to draw
  // itself; after that its stretches travel there.
  const planObserver = new MutationObserver(() => {
    const figure = visibleFigure();
    if (figure === shown) return;
    shown = figure;
    if (inView === undefined) {
      seen = figure;
      return;
    }
    if (drawn) travel();
    else cover();
  });
  planObserver.observe(bars, { subtree: true, attributes: true, attributeFilter: ['hidden'] });

  // Less motion asked for, or the page is printed: the plan stands.
  const onChange = () => {
    if (!canDraw()) stop();
  };
  const listeners = new AbortController();
  reducedMotion.addEventListener('change', onChange, { signal: listeners.signal });
  window.addEventListener('beforeprint', stop, { signal: listeners.signal });

  return () => {
    viewObserver.disconnect();
    planObserver.disconnect();
    listeners.abort();
    stop();
  };
}
