/**
 * The Beispiel-Zeitplan draws itself (ideas round I-09 b, Valentin's
 * adaptations 2026-12-19): when the plan comes into view, a 2px blue pen line
 * travels once along the time axis (laptop: to the right, phone: downwards)
 * and uncovers the bar, and once more after every change of the plan.
 *
 * - The pen takes 2.1 s (3 × 0.7), linear: time is a length, so the night
 *   takes long to draw as well.
 * - Clock times and day marks appear when the pen passes them, one after the
 *   other (never two in the same instant).
 * - A pencil note is written when the pen reaches its tick: letter by
 *   letter, fast. Notes that stand close together start one after the other.
 * - "genießen" comes last. The whole run takes about 3 s.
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

const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY);
const print = window.matchMedia('print');

/** Three base beats. */
export const PEN_MS = 2100;
const MARK_MS = 200;
const HALF_BEAT_MS = 350;
/** One letter of a pencil note. */
const LETTER_MS = 26;
/** Two texts never start closer together than this. */
const STAGGER_MS = 90;
/** The last letter is written by then. */
const NOTES_END_MS = 2950;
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

/** Start times in order, each at least STAGGER_MS after the one before. */
function staggered(starts: number[]): number[] {
  const order = starts.map((_, index) => index).sort((a, b) => starts[a] - starts[b]);
  const result = [...starts];
  let previous = -Infinity;
  for (const index of order) {
    result[index] = Math.max(starts[index], previous + STAGGER_MS);
    previous = result[index];
  }
  return result;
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
  const markStarts = staggered(marks.map((mark) => shareOf(mark) * PEN_MS));
  const notes = all('.sh__note, .sv__note');
  const noteSizes = notes.map((note) => [note.offsetWidth, note.offsetHeight]);
  const noteStarts = staggered(notes.map((note) => shareOf(note) * PEN_MS));
  const letters = measureLetters(notes);
  const strokes = all('.sh__stroke');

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
  // Phone: the chips stand beside the bar and come with the same edge.
  all('.sv__chips').forEach((chips) =>
    add(chips, { clipPath: uncover('bottom', '-200px') }, { duration: PEN_MS, easing: 'linear' }),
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
    const letterMs = Math.min(LETTER_MS, Math.max(0, NOTES_END_MS - start) / boxes.length);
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
    add(note, frames, { delay: start, duration: letterMs * (boxes.length + 1) });
    // Laptop: the pencil stroke from the tick to the note comes with the first letter.
    const stroke = strokes[index];
    if (stroke) add(stroke, { opacity: [0, 1] }, { delay: start, duration: MARK_MS, easing: ease });
  });

  all('.schedule__end').forEach((end) =>
    add(
      end,
      { clipPath: uncover('right', '0') },
      { delay: PEN_MS, duration: HALF_BEAT_MS, easing: ease },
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

  const setDrawing = (drawing: boolean) => bars.toggleAttribute('data-schedule-drawing', drawing);
  const stop = () => {
    run?.finish();
    run = null;
    playing = false;
  };
  const play = () => {
    if (!run || playing) return;
    playing = true;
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

  const viewObserver = new IntersectionObserver(
    ([entry]) => {
      const first = inView === undefined;
      inView = entry.isIntersecting;
      // Page load: a plan that is already in view stays as it is.
      if (first && !inView) cover();
      else if (inView) play();
    },
    // In view: the top of the plan has passed the lower third of the window.
    { rootMargin: '0px 0px -30% 0px' },
  );
  viewObserver.observe(bars);

  // Another plan is shown: it draws itself again.
  const planObserver = new MutationObserver(() => {
    const figure = visibleFigure();
    if (figure === shown) return;
    shown = figure;
    if (inView !== undefined) cover();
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
