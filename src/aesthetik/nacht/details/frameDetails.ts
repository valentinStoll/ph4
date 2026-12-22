/**
 * The small details of test page /aesthetik/nacht/details/, built into the
 * real pages. Each detail is shown in a frame (same origin) that holds the
 * real page; `DETAIL_BUILDERS[id](document, options)` adds the detail to the
 * framed document and returns how to take it away again. The site itself is
 * untouched: everything here lives only in the frames of the test page.
 */

/** What a builder may be told by the controls of its frame. */
export interface DetailOptions {
  /** N9-01: the day the starter was set up, `YYYY-MM-DD`. */
  startDate: string;
  /** N9-10: month the page pretends to be read in (1–12). */
  month: number;
  /** N9-09: path data of the bowl wall, the real one of the work-step drawings. */
  bowlWall: string;
}

export interface BuiltDetail {
  /** The detail itself: what "zeig mir wo" frames. */
  target: Element | null;
  /** Where the frame scrolls to; defaults to the target. */
  place?: Element | null;
  /** Shows a detail that otherwise waits for a hover, while "zeig mir wo" is on. */
  reveal?: (on: boolean) => void;
  /** The frame of "zeig mir wo" lies on the edge of the target, without air. */
  tight?: boolean;
  cleanup: () => void;
}

type DetailBuilder = (framed: Document, options: DetailOptions) => BuiltDetail;

/** Id of the <style> element the test page adds to a framed document. */
export const FRAME_STYLE_ID = 'nacht-details';
/** A CSS centimetre in CSS pixels (96 px per inch). */
const CSS_PX_PER_CM = 96 / 2.54;
const DAY_MS = 86_400_000;
const SVG_NS = 'http://www.w3.org/2000/svg';
/** Meteorological winter on the northern half: December to February. */
const WINTER_MONTHS = [12, 1, 2];

const NOTHING: BuiltDetail = { target: null, cleanup: () => {} };

function element<K extends keyof HTMLElementTagNameMap>(
  framed: Document,
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = framed.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function svgElement(framed: Document, tag: string, attributes: Record<string, string>): SVGElement {
  const node = framed.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return node;
}

const isShown = (node: Element) => node.getClientRects().length > 0;

/** "1234.5" → "1 234,5" (narrow no-break space between thousands). */
function germanNumber(value: number, digits = 0): string {
  const [whole, rest] = value.toFixed(digits).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+$)/g, ' ');
  return rest ? `${grouped},${rest}` : grouped;
}

/** Marks the framed document, so the rules of FRAME_CSS for this detail apply. */
function flag(framed: Document, id: string): () => void {
  framed.documentElement.dataset.n9 = id;
  return () => delete framed.documentElement.dataset.n9;
}

/* ---------- N9-01: the type plate counts the days ---------- */
const plateDays: DetailBuilder = (framed, { startDate }) => {
  const field = framed.querySelector('[data-type-plate-date]')?.closest('.type-plate__field');
  const label = field?.querySelector('dt');
  const value = field?.querySelector('dd');
  if (!field || !label || !value) return NOTHING;
  const before = { label: label.textContent, value: value.innerHTML };
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(startDate);
  if (match) {
    const [, year, month, day] = match;
    const start = new Date(Number(year), Number(month) - 1, Number(day));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    /** The day it was set up is day 1. Rounded: a day with a clock change is not 24 h long. */
    const dayNumber = Math.round((today.getTime() - start.getTime()) / DAY_MS) + 1;
    label.textContent = `angesetzt ${day}.${month}.${year}`;
    value.textContent = dayNumber >= 1 ? `tag ${germanNumber(dayNumber)}` : 'tag –';
  } else {
    label.textContent = 'angesetzt';
    value.textContent = 'tag –';
  }
  return {
    target: field,
    cleanup: () => {
      label.textContent = before.label;
      value.innerHTML = before.value;
    },
  };
};

/* ---------- N9-02: a scale that is right ---------- */
const trueScale: DetailBuilder = (framed) => {
  const line = framed.querySelector<HTMLElement>('.home-intro [data-dimension-line]');
  const label = line?.querySelector<HTMLElement>('[data-dimension-label]');
  const view = framed.defaultView;
  const lengthCm = Number(/(\d+)\s*×/.exec(label?.textContent ?? '')?.[1]);
  if (!line || !label || !view || !lengthCm) return NOTHING;
  const note = element(framed, 'span', 'n9-scale');
  const write = () => {
    const ratio = (lengthCm * CSS_PX_PER_CM) / line.getBoundingClientRect().width;
    note.textContent =
      ratio >= 1 ? ` · m 1:${germanNumber(ratio, 1)}` : ` · m ${germanNumber(1 / ratio, 1)}:1`;
  };
  write();
  label.append(note);
  view.addEventListener('resize', write);
  return {
    target: note,
    cleanup: () => {
      view.removeEventListener('resize', write);
      note.remove();
    },
  };
};

/* ---------- N9-03: the rule of the footer is a pH scale ---------- */
const phScale: DetailBuilder = (framed) => {
  const footer = framed.querySelector('.site-footer');
  if (!footer) return NOTHING;
  const unflag = flag(framed, '03');
  const scale = element(framed, 'div', 'n9-ph');
  scale.setAttribute('aria-hidden', 'true');
  let mark: HTMLElement | null = null;
  for (let value = 0; value <= 14; value += 1) {
    const tick = element(framed, 'span', 'n9-ph__tick');
    tick.style.setProperty('--n9-at', String(value / 14));
    if (value === 4) {
      tick.classList.add('n9-ph__tick--mark');
      mark = tick;
    }
    scale.append(tick);
  }
  footer.append(scale);
  return {
    target: mark,
    cleanup: () => {
      scale.remove();
      unflag();
    },
  };
};

/* ---------- N9-04: the dough weight under the parts list ---------- */
const doughTotal: DetailBuilder = (framed) => {
  const tables = [...framed.querySelectorAll('.parts-list__table')].filter((table) =>
    table.querySelector('[data-amount][data-unit="g"]'),
  );
  const view = framed.defaultView;
  if (tables.length === 0 || !view) return NOTHING;
  const undo: (() => void)[] = [];
  const rows: HTMLElement[] = [];
  for (const table of tables) {
    const body = table.querySelector('tbody');
    const template = body?.querySelector('tr');
    if (!body || !template) continue;
    /* A copy of a row of the list, so the sum stands in its columns and its type. */
    const row = template.cloneNode(true) as HTMLElement;
    const [position, amount, name] = row.children;
    const whole = amount?.querySelector('.parts-list__amount-whole');
    if (!position || !amount || !name || !whole) continue;
    row.classList.add('n9-total');
    position.textContent = 'Σ';
    amount.removeAttribute('data-amount');
    amount.removeAttribute('data-unit');
    name.textContent = 'Teig gesamt';
    const write = () => {
      let grams = 0;
      for (const cell of body.querySelectorAll('[data-amount][data-unit="g"]')) {
        grams += Number.parseFloat((cell.textContent ?? '').replace(',', '.')) || 0;
      }
      const text = String(Math.round(grams));
      if (whole.textContent !== text) whole.textContent = text;
    };
    write();
    body.append(row);
    rows.push(row);
    /* The amounts roll when the factor changes: the sum follows once they stand. */
    let timer = 0;
    const observer = new MutationObserver(() => {
      view.clearTimeout(timer);
      timer = view.setTimeout(write, 120);
    });
    observer.observe(body, { subtree: true, childList: true, characterData: true });
    undo.push(() => {
      observer.disconnect();
      view.clearTimeout(timer);
      row.remove();
    });
  }
  return {
    /* On a phone the list lies in a sheet: while it is shut, its bar at the bottom is the place. */
    get target() {
      return rows.find(isShown) ?? framed.querySelector('[data-parts-bar]') ?? rows[0] ?? null;
    },
    /* The bar fills the bottom of the window: its frame has to lie on its edge. */
    get tight() {
      return !rows.some(isShown);
    },
    cleanup: () => undo.forEach((step) => step()),
  };
};

/* ---------- N9-05: the punch mark on the printed sheet ---------- */
const punchMark: DetailBuilder = (framed) => {
  const sheet = framed.querySelector('[data-pdf-sheet]');
  if (!sheet) return NOTHING;
  // Built into the real sheet (src/components/pdf/DrawingSheet.astro, E3,
  // Valentin 2026-12-22: "N9-05 ja, wenn es zum anderen Stil passt").
  const built = sheet.querySelector('[data-punch-mark]');
  if (built) return { target: built, tight: true, cleanup: () => {} };
  const unflag = flag(framed, '05');
  const mark = element(framed, 'span', 'n9-punch');
  mark.setAttribute('aria-hidden', 'true');
  sheet.append(mark);
  return {
    target: mark,
    cleanup: () => {
      mark.remove();
      unflag();
    },
  };
};

/* ---------- N9-06: a revision mark where a recipe changed ---------- */
const revisionMark: DetailBuilder = (framed) => {
  const numbers = [...framed.querySelectorAll('.work-plan__number')].filter(isShown);
  const cell = numbers.find((number) => number.textContent?.trim() === '060') ?? numbers[3];
  const words = cell?.closest('tr')?.querySelector('.work-plan__words');
  if (!cell || !words) return NOTHING;
  const added: Element[] = [];

  const triangle = svgElement(framed, 'svg', {
    class: 'n9-rev',
    viewBox: '0 0 20 18',
    width: '20',
    height: '18',
    role: 'img',
    'aria-label': 'Änderung a',
  });
  triangle.append(svgElement(framed, 'path', { d: 'M10 1.5L18.8 16.8H1.2Z' }));
  const letter = svgElement(framed, 'text', { x: '10', y: '14.6', 'text-anchor': 'middle' });
  letter.textContent = 'a';
  triangle.append(letter);
  cell.append(triangle);
  added.push(triangle);

  let stamp = '';
  for (const field of framed.querySelectorAll('.title-block__field')) {
    if (field.querySelector('dt')?.textContent?.trim() !== 'stand') continue;
    const value = field.querySelector('dd');
    if (!value) continue;
    stamp ||= value.textContent?.trim() ?? '';
    const index = element(framed, 'span', 'n9-rev-index', ' a');
    value.append(index);
    added.push(index);
  }
  /* TODO(valentin): what changed is Valentin's to say; the page shows a neutral placeholder. */
  const note = element(
    framed,
    'p',
    'n9-rev-note',
    `a · ${stamp || 'stand'} · hier steht, was sich geändert hat`,
  );
  words.append(note);
  added.push(note);
  return { target: triangle, cleanup: () => added.forEach((node) => node.remove()) };
};

/* ---------- N9-07: selected text is dusted with flour ---------- */
/** Selects the subtitle, so the selection colour shows without a mouse. */
function selectSubtitle(framed: Document): BuiltDetail {
  const subtitle = framed.querySelector('.page-hero__subtitle');
  const selection = framed.getSelection();
  if (!subtitle || !selection) return NOTHING;
  const range = framed.createRange();
  range.selectNodeContents(subtitle);
  selection.removeAllRanges();
  selection.addRange(range);
  return { target: subtitle, cleanup: () => selection.removeAllRanges() };
}

const flourSelection: DetailBuilder = (framed) => {
  const unflag = flag(framed, '07');
  const selected = selectSubtitle(framed);
  return {
    target: selected.target,
    cleanup: () => {
      selected.cleanup();
      unflag();
    },
  };
};

/* ---------- N9-08: millimetre paper in millimetres ---------- */
const trueMillimetres: DetailBuilder = (framed) => {
  // Built into the real sheet's notes field (DrawingSheet.astro, E3,
  // Valentin 2026-12-22: "N9-08 ja, falls noch relevant").
  const built = framed.querySelector('[data-pdf-sheet] .za__own');
  if (built) return { target: built, cleanup: () => {} };
  const notes = framed.querySelector('.sheet-a4 .notes');
  if (!notes) return NOTHING;
  const unflag = flag(framed, '08');
  /* One square centimetre of the grid: nothing to see, only a place to frame. */
  const square = element(framed, 'span', 'n9-centimetre');
  square.setAttribute('aria-hidden', 'true');
  notes.append(square);
  return {
    target: square,
    tight: true,
    cleanup: () => {
      square.remove();
      unflag();
    },
  };
};

/* ---------- N9-09: construction lines under a drawing ---------- */
/** The bowl of drawings 01 and 02 in its own coordinates (shared-bowl.ts): rim at y 64, foot at y 119, axis at x 80. */
const BOWL_CONSTRUCTION = [
  'M80 46V127',
  'M7 64H153',
  'M46 119H114',
  'M19 52V72M141 52V72',
  'M58 109V127M102 109V127',
  'M19 64L58 119M141 64L102 119',
].join('');

const constructionLines: DetailBuilder = (framed, { bowlWall }) => {
  const walls = [...framed.querySelectorAll('svg.drawing path')].filter(
    (path) => path.getAttribute('d') === bowlWall,
  );
  if (walls.length === 0) return NOTHING;
  const unflag = flag(framed, '09');
  const undo: (() => void)[] = [];
  for (const wall of walls) {
    const drawing = wall.closest('svg');
    if (!drawing) continue;
    const lines = svgElement(framed, 'path', { class: 'n9-construction', d: BOWL_CONSTRUCTION });
    wall.before(lines);
    /* Touch has no hover: a tap on the drawing shows the lines, the next one hides them. */
    const toggle = () => drawing.toggleAttribute('data-n9-lines');
    drawing.addEventListener('click', toggle);
    undo.push(() => {
      drawing.removeEventListener('click', toggle);
      drawing.removeAttribute('data-n9-lines');
      lines.remove();
    });
  }
  const drawings = walls.map((wall) => wall.closest('svg')).filter((svg) => svg !== null);
  return {
    /* The row of images moves on: the drawing to frame is the one in view right now. */
    get target() {
      return drawings.find(isShown) ?? drawings[0] ?? null;
    },
    reveal: (on) => drawings.forEach((drawing) => drawing.toggleAttribute('data-n9-lines', on)),
    cleanup: () => {
      undo.forEach((step) => step());
      unflag();
    },
  };
};

/* ---------- N9-10: the winter note knows when it is winter ---------- */
const winterNote: DetailBuilder = (framed, { month }) => {
  const word = [...framed.querySelectorAll<HTMLElement>('.margin-note__word')].find(
    (candidate) => candidate.textContent?.trim().toLowerCase() === 'winter',
  );
  if (!word) return NOTHING;
  if (!WINTER_MONTHS.includes(month)) return { target: word, cleanup: () => {} };
  const unflag = flag(framed, '10');
  word.classList.add('n9-winter');
  /* One pull of the pencil under the word, a little uneven like the arrows of the notes. */
  const stroke = svgElement(framed, 'svg', {
    class: 'n9-winter__stroke',
    viewBox: '0 0 60 6',
    preserveAspectRatio: 'none',
    'aria-hidden': 'true',
  });
  stroke.append(
    svgElement(framed, 'path', { d: 'M1 3.6C14 2.2 27 4.4 40 2.9C47 2.2 54 2.6 59 3.3' }),
  );
  word.append(stroke);
  return {
    target: word,
    cleanup: () => {
      stroke.remove();
      word.classList.remove('n9-winter');
      unflag();
    },
  };
};

/* ---------- N9-11: the water line of the hydration ---------- */
const waterLine: DetailBuilder = (framed) => {
  const fields = [...framed.querySelectorAll<HTMLElement>('[data-bakers-field="hydration"]')];
  if (fields.length === 0) return NOTHING;
  const unflag = flag(framed, '11');
  const observers: MutationObserver[] = [];
  for (const field of fields) {
    const value = field.querySelector('dd');
    if (!value) continue;
    const write = () => {
      const percent = Number.parseFloat((value.textContent ?? '').replace(',', '.'));
      field.style.setProperty('--n9-water', `${Math.min(Math.max(percent || 0, 0), 100)}%`);
    };
    write();
    const observer = new MutationObserver(write);
    observer.observe(value, { subtree: true, childList: true, characterData: true });
    observers.push(observer);
  }
  return {
    target: fields.find(isShown) ?? fields[0],
    cleanup: () => {
      observers.forEach((observer) => observer.disconnect());
      fields.forEach((field) => field.style.removeProperty('--n9-water'));
      unflag();
    },
  };
};

export const DETAIL_BUILDERS: Record<string, DetailBuilder> = {
  '01': plateDays,
  '02': trueScale,
  '03': phScale,
  '04': doughTotal,
  '05': punchMark,
  '06': revisionMark,
  '07': flourSelection,
  '08': trueMillimetres,
  '09': constructionLines,
  '10': winterNote,
  '11': waterLine,
};

/**
 * Where a frame looks while it shows the page of today: the place the detail
 * will stand at. N9-07 also selects the same text, so today's selection colour
 * of the browser shows beside the new one.
 */
export const TODAY_PLACES: Record<string, (framed: Document) => BuiltDetail> = {
  '01': (framed) => ({
    target: framed.querySelector('[data-type-plate-date]')?.closest('.type-plate__field') ?? null,
    cleanup: () => {},
  }),
  '02': (framed) => ({
    target: framed.querySelector('.home-intro [data-dimension-label]'),
    cleanup: () => {},
  }),
  '03': (framed) => ({ target: framed.querySelector('.site-footer'), cleanup: () => {} }),
  '04': (framed) => ({
    target:
      [...framed.querySelectorAll('.parts-list__foot')].find(isShown) ??
      framed.querySelector('[data-parts-bar]'),
    cleanup: () => {},
  }),
  '05': (framed) => ({
    target: framed.querySelector('.sheet-a4 .parts, [data-pdf-sheet] .za__parts'),
    cleanup: () => {},
  }),
  '06': (framed) => ({
    target: [...framed.querySelectorAll('.work-plan__number')].filter(isShown)[3] ?? null,
    cleanup: () => {},
  }),
  '07': selectSubtitle,
  '08': (framed) => ({
    target: framed.querySelector('.sheet-a4 .parts, [data-pdf-sheet] .za__own'),
    cleanup: () => {},
  }),
  '09': (framed) => ({
    target:
      [...framed.querySelectorAll('svg.drawing')].find(
        (drawing) => drawing.getAttribute('viewBox') === '-2 0 164 134' && isShown(drawing),
      ) ?? null,
    cleanup: () => {},
  }),
  '10': (framed) => ({
    target:
      [...framed.querySelectorAll('.margin-note__word')].find(
        (word) => word.textContent?.trim().toLowerCase() === 'winter',
      ) ?? null,
    cleanup: () => {},
  }),
  '11': (framed) => ({
    target: [...framed.querySelectorAll('[data-bakers-field="hydration"]')].find(isShown) ?? null,
    cleanup: () => {},
  }),
};

/**
 * Rules for a framed document. The details use the tokens of the site (ink,
 * paper, accent, the mono font); blue measures or marks, as everywhere.
 */
export const FRAME_CSS = `
/* The switch panel of the aesthetics build is no part of the site. */
.aesthetik-panel { display: none !important; }

/* "zeig mir wo": a frame around the detail, readable on concrete, paper and ink. */
.n9-marker {
  position: absolute;
  z-index: 2147483000;
  box-sizing: border-box;
  border: 2px solid var(--accent);
  outline: 2px solid var(--paper);
  pointer-events: none;
}
.n9-marker__id {
  position: absolute;
  left: -2px;
  bottom: calc(100% + 2px);
  padding: 2px 6px;
  background: var(--accent);
  color: var(--paper);
  font-family: var(--font-mono);
  font-size: 10px;
  line-height: 1.4;
  white-space: nowrap;
}
.n9-marker--low .n9-marker__id { bottom: auto; top: calc(100% + 2px); }

/* N9-02 */
.n9-scale { white-space: nowrap; }

/* N9-03: fifteen ticks, 0 to 14, hang from the rule of the footer; the one at 4 measures. */
html[data-n9='03'] .site-footer { position: relative; }
.n9-ph { position: absolute; inset: 0 0 auto; height: 14px; pointer-events: none; }
.n9-ph__tick {
  position: absolute;
  top: 0;
  left: calc(var(--n9-at) * (100% - var(--rule)));
  width: var(--rule);
  height: 5px;
  background: var(--ink);
}
.n9-ph__tick--mark { height: 14px; background: var(--accent); }

/* N9-04: one more row of the list, under a full rule. */
.n9-total td { border-top: var(--rule) solid var(--ink); }
.n9-total .parts-list__amount { font-weight: 700; }

/* N9-05: DIN 5008 puts the punch mark at half the height of an A4 sheet. */
html[data-n9='05'] .sheet-a4 { position: relative; }
.n9-punch {
  position: absolute;
  left: 3mm;
  top: 148.5mm;
  width: 5mm;
  border-top: 0.3mm solid var(--ink);
}

/* N9-06 */
.n9-rev { display: block; margin-top: 6px; overflow: visible; }
.n9-rev path { fill: none; stroke: var(--accent); stroke-width: 1.5; stroke-linejoin: miter; }
.n9-rev text {
  fill: var(--ink);
  font-family: var(--font-mono);
  font-size: 9px;
  font-weight: 700;
}
.n9-rev-index { color: var(--accent); font-weight: 700; }
.n9-rev-note {
  margin: 6px 0 0;
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.5;
  color: var(--ink);
}

/* N9-07: flour on the wall and on ink, ink on the sheets. */
html[data-n9='07'] ::selection { background: var(--paper); color: var(--ink); }
html[data-n9='07'] .mm-paper ::selection,
html[data-n9='07'] .mm-paper::selection { background: var(--ink); color: var(--paper); }

/* N9-08: small squares of 2 mm, bold ones of 1 cm, in real units. */
html[data-n9='08'] .sheet-a4 .mm-paper {
  background-size: 2mm 2mm, 2mm 2mm, 10mm 10mm, 10mm 10mm, auto, 512px 512px;
}
html[data-n9='08'] .sheet-a4 .notes { position: relative; }
.n9-centimetre { position: absolute; left: 100mm; top: 240mm; width: 10mm; height: 10mm; }

/* N9-09: thin construction lines, shown while the pointer rests on the drawing. */
.n9-construction {
  fill: none;
  stroke: var(--accent);
  stroke-width: 0.6px;
  vector-effect: non-scaling-stroke;
  visibility: hidden;
}
svg.drawing[data-n9-lines] .n9-construction { visibility: visible; }
@media (hover: hover) {
  svg.drawing:hover .n9-construction { visibility: visible; }
}
html[data-n9='09'] svg.drawing:has(.n9-construction) { cursor: crosshair; }

/* N9-10 */
.n9-winter { position: relative; }
.n9-winter__stroke {
  position: absolute;
  left: -4%;
  bottom: -0.32em;
  width: 108%;
  height: 0.4em;
  overflow: visible;
}
.n9-winter__stroke path {
  fill: none;
  stroke: var(--pencil);
  stroke-width: 1.8px;
  stroke-linecap: round;
  vector-effect: non-scaling-stroke;
}

/* N9-11: the bottom rule of the field is blue as far as the dough is water. */
html[data-n9='11'] [data-bakers-field='hydration'] { position: relative; }
html[data-n9='11'] [data-bakers-field='hydration']::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -1px;
  width: var(--n9-water, 0%);
  height: 2px;
  background: var(--accent);
}
`;
