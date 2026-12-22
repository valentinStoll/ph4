/**
 * Night round N8: scales every board to the width it gets, and prepares the
 * frames that show the real pages. Only on this test page.
 */

/** A board is a fixed-size screen; it shrinks to its window, never grows. */
function fitBoard(board: HTMLElement): void {
  const width = Number(board.style.getPropertyValue('--board-w'));
  const scale = Math.min(1, board.clientWidth / width);
  board.style.setProperty('--board-scale', scale.toFixed(4));
  board.dataset.fitted = '';
}

/**
 * The frames show the real pages as a visitor gets them: the switch panel of
 * the aesthetics build is taken out of the framed document. A frame may name
 * a question to open (`data-open`), a button to press (`data-click`) and a part to bring to the top
 * (`data-show`). The frames are same origin; nothing else is touched.
 */
function prepareFrame(frame: HTMLIFrameElement): void {
  const framed = frame.contentDocument;
  if (!framed?.head || !framed.body || framed.getElementById('n8-frame-style')) return;
  const style = framed.createElement('style');
  style.id = 'n8-frame-style';
  style.textContent =
    '[data-aesthetik-panel]{display:none!important}html{scroll-behavior:auto!important}';
  framed.head.append(style);
  const open = frame.dataset.open;
  if (open) {
    const details = framed.querySelector<HTMLDetailsElement>(open);
    if (details) details.open = true;
  }
  const click = frame.dataset.click;
  if (click) {
    // After the page's own scripts have started.
    framed.defaultView?.setTimeout(() => framed.querySelector<HTMLElement>(click)?.click(), 300);
  }
  const show = frame.dataset.show;
  if (show) {
    const offset = Number(frame.dataset.showOffset ?? 0);
    const target = framed.querySelector<HTMLElement>(show);
    const place = () => {
      if (!target) return;
      const top = target.getBoundingClientRect().top + (framed.defaultView?.scrollY ?? 0);
      framed.defaultView?.scrollTo(0, Math.max(0, top - offset));
    };
    place();
    // Once more when the pictures above have their height.
    framed.defaultView?.setTimeout(place, 400);
  }
}

export function startBoards(): void {
  document.querySelectorAll<HTMLIFrameElement>('[data-board] iframe').forEach((frame) => {
    frame.addEventListener('load', () => prepareFrame(frame));
    if (frame.contentDocument?.readyState === 'complete') prepareFrame(frame);
  });
  const boards = document.querySelectorAll<HTMLElement>('[data-board]');
  boards.forEach(fitBoard);
  const observer = new ResizeObserver((entries) => {
    for (const entry of entries) fitBoard(entry.target as HTMLElement);
  });
  boards.forEach((board) => observer.observe(board));
}
