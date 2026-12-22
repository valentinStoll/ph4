/**
 * Test page "Erster Eindruck": scales every board to the width it gets and
 * fits the poster lines to their measure. Only on this page.
 */

/** A board is a fixed-size screen; it shrinks to its window, never grows. */
function fitBoard(board: HTMLElement): void {
  const width = Number(board.style.getPropertyValue('--board-w'));
  const scale = Math.min(1, board.clientWidth / width);
  board.style.setProperty('--board-scale', scale.toFixed(4));
  board.dataset.fitted = '';
}

/**
 * A poster line names the width it has to fill in px (`data-fit`): its font
 * size is set so the text is exactly that wide. `offsetWidth` is the laid-out
 * width, so the scale of the board does not count.
 */
function fitLine(line: HTMLElement): void {
  const target = Number(line.dataset.fit);
  // With `data-fit-parent` the size goes to the parent, so its other lines follow.
  const sized = line.dataset.fitParent === undefined ? line : (line.parentElement ?? line);
  const probe = 200;
  // With reduced motion every property has a (very short) transition; a size
  // in transition would be measured at its old value.
  sized.style.transition = 'none';
  line.style.transition = 'none';
  sized.style.fontSize = `${probe}px`;
  const measured = line.offsetWidth;
  if (measured > 0) sized.style.fontSize = `${((probe * target) / measured).toFixed(2)}px`;
}

function fitAll(): void {
  document.querySelectorAll<HTMLElement>('[data-fit]').forEach(fitLine);
  document.querySelectorAll<HTMLElement>('[data-board]').forEach(fitBoard);
}

/** The faces the poster lines are set in: measured only once they are there. */
const POSTER_FACES = [
  '900 100px "Big Shoulders Display"',
  '900 100px "Big Shoulders Stencil Display"',
];

/**
 * The frames show the real pages as a visitor gets them: the switch panel of
 * the aesthetics build (bottom left of every page of this build) is taken out
 * of the framed document. The frame is same origin; nothing else is touched.
 */
function clearFrame(frame: HTMLIFrameElement): void {
  const framed = frame.contentDocument;
  if (!framed?.head || framed.getElementById('ee-frame-style')) return;
  const style = framed.createElement('style');
  style.id = 'ee-frame-style';
  style.textContent = '[data-aesthetik-panel]{display:none!important}';
  framed.head.append(style);
}

export function startBoards(): void {
  document.querySelectorAll<HTMLIFrameElement>('[data-board] iframe').forEach((frame) => {
    frame.addEventListener('load', () => clearFrame(frame));
    clearFrame(frame);
  });
  fitAll();
  // Measured again whenever a face arrives: a line fitted in a fallback face is wrong.
  void Promise.all(POSTER_FACES.map((face) => document.fonts.load(face, 'pH4'))).then(fitAll);
  document.fonts.addEventListener('loadingdone', fitAll);
  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) fitBoard(entry.target as HTMLElement);
  });
  document
    .querySelectorAll<HTMLElement>('[data-board]')
    .forEach((board) => observer.observe(board));
}
