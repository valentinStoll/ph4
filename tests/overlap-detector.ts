// In-page detector for text collisions (Valentin, 2026-12-23: "Text, der
// einen anderen Text, ein Symbol oder eine Linie überlappt, und Text, der aus
// seinem Kasten läuft oder abgeschnitten ist"). Runs inside the page through
// page.evaluate, so it stays self-contained (no imports, no outer names), and
// it only reads the page: it never changes the DOM or a style.
//
// What it measures, per visible text node (Range.getClientRects, one rect per
// line box; SVG text per <tspan>):
//   text-text   two text nodes whose letters meet
//   text-icon   letters over a small SVG or <img> (an icon, at most 64px)
//   text-line   letters crossed by a rule: a CSS border side, an <hr>, a thin
//               box with a background, or a stroked SVG <line>/<rect> edge
//   overflow    a line outside the border box of its nearest box, where that
//               box is seen (it paints a border or a background)
//   clipped     a line partly cut by an ancestor that clips (overflow hidden
//               or clip, contain: paint; scrollers excepted), or truncated by
//               an ellipsis or a line clamp
//   viewport    a line partly outside the viewport's width
//
// The letters of a line are its band: from the cap height down to the
// baseline, found with the font's own metrics (canvas measureText), so a
// tight line-height, a hand font with a tall line box and a rule that only
// touches a descender do not count.
//
// Turned text (hand notes, the swinging object tag, the schedule's slanted
// notes): Range rects and element boxes are the upright bounding boxes of
// turned boxes. From the bounding box and the turn (the composed rotation of
// the ancestors) the turned box is solved exactly, and everything is measured
// as quads (four corners) with convex clipping.
//
// Only the part a clipping ancestor lets through is measured (scrollers: the
// bake mode's steps, carousels). A fixed bar (position: fixed) slides over
// the page on purpose: a fixed layer is only measured against itself.
//
// Not seen: rules painted by ::before/::after or gradients, SVG paths and
// circles, text hidden by an opaque element painted over it.

export interface OverlapOptions {
  /** Selectors of things that overlap on purpose; anything inside one is skipped (see ueberlappung.spec.ts). */
  allow: string[];
  /** Pairs [a, b]: something inside a may meet something inside b. */
  allowPairs: [string, string][];
  /** Boxes whose text may run past their edges (labels that hang out by design). */
  allowOverflow: string[];
  /** Only texts inside this element (an open overlay); null = the whole page. */
  scope: string | null;
}

export interface OverlapFinding {
  kind: 'text-text' | 'text-icon' | 'text-line' | 'overflow' | 'clipped' | 'viewport';
  /** Short CSS path of the text's element, and the text. */
  where: string;
  text: string;
  /** The other party (text, icon, line, box), same form. */
  other: string;
  /** Size of the collision, px: along × across the line, or the overhang. */
  amount: string;
  /** Where on the page (document px): x, y, width, height around both parties. */
  at: [number, number, number, number];
}

export function findTextCollisions(options: OverlapOptions): OverlapFinding[] {
  const { allow, allowPairs, allowOverflow, scope } = options;
  const root: Element = (scope && document.querySelector(scope)) || document.body;
  const viewportWidth = document.documentElement.clientWidth;
  const findings: OverlapFinding[] = [];

  type Box = { left: number; top: number; right: number; bottom: number };
  type Point = { x: number; y: number };
  type Quad = Point[];

  // ---------- Helpers ----------
  const allowed = (element: Element) => allow.some((selector) => element.closest(selector));
  const pairAllowed = (a: Element, b: Element) =>
    allowPairs.some(([x, y]) => (a.closest(x) && b.closest(y)) || (a.closest(y) && b.closest(x)));
  const describe = (element: Element) => {
    const parts: string[] = [];
    let current: Element | null = element;
    while (current && parts.length < 3 && current !== document.body) {
      const classes = [...current.classList].filter((name) => !name.startsWith('astro-'));
      parts.unshift(
        current.tagName.toLowerCase() +
          (current.id ? `#${current.id}` : '') +
          (classes.length ? `.${classes.slice(0, 2).join('.')}` : ''),
      );
      current = current.parentElement;
    }
    return parts.join(' > ');
  };
  const snippet = (node: Text) => node.data.replace(/\s+/g, ' ').trim().slice(0, 40);
  const intersect = (a: Box, b: Box): Box | null => {
    const box = {
      left: Math.max(a.left, b.left),
      top: Math.max(a.top, b.top),
      right: Math.min(a.right, b.right),
      bottom: Math.min(a.bottom, b.bottom),
    };
    return box.right > box.left && box.bottom > box.top ? box : null;
  };
  const boundsOf = (quad: Quad): Box => {
    const xs = quad.map((point) => point.x);
    const ys = quad.map((point) => point.y);
    return {
      left: Math.min(...xs),
      top: Math.min(...ys),
      right: Math.max(...xs),
      bottom: Math.max(...ys),
    };
  };
  const at = (...boxes: Box[]): [number, number, number, number] => {
    const u = boxes.reduce((a, b) => ({
      left: Math.min(a.left, b.left),
      top: Math.min(a.top, b.top),
      right: Math.max(a.right, b.right),
      bottom: Math.max(a.bottom, b.bottom),
    }));
    return [u.left + scrollX, u.top + scrollY, u.right - u.left, u.bottom - u.top].map(
      Math.round,
    ) as [number, number, number, number];
  };
  const transparent = (color: string) =>
    !color || color === 'transparent' || /rgba\(.*,\s*0\)$/.test(color) || color.endsWith(' / 0)');
  const visible = (element: Element) =>
    element.checkVisibility({ opacityProperty: true, visibilityProperty: true });

  // ---------- Turns ----------
  /** The rotation of one element's own transform (translate, rotate, scale, transform), radians. */
  const ownTurn = (element: Element) => {
    const style = getComputedStyle(element);
    let angle = 0;
    if (style.rotate !== 'none') {
      const token = style.rotate.split(' ').at(-1)!;
      const value = parseFloat(token);
      angle += token.endsWith('turn')
        ? value * 2 * Math.PI
        : token.endsWith('rad')
          ? value
          : (value * Math.PI) / 180;
    }
    if (style.transform !== 'none') {
      const matrix = new DOMMatrix(style.transform);
      angle += Math.atan2(matrix.b, matrix.a);
    }
    return angle;
  };
  const turnCache = new Map<Element, number>();
  /** The composed rotation of an element and its ancestors, radians (SVG children: their outer <svg>'s). */
  const turnOf = (element: Element | null): number => {
    if (!element || element === document.documentElement) return 0;
    if (turnCache.has(element)) return turnCache.get(element)!;
    const own =
      element instanceof SVGElement && !(element instanceof SVGSVGElement) ? 0 : ownTurn(element);
    const result = own + turnOf(element.parentElement);
    turnCache.set(element, result);
    return result;
  };
  const turned = (angle: number) => Math.abs(Math.sin(angle)) > 0.004;
  /** The nearest HTML ancestor-or-self that turns by itself. */
  const turnedBox = (element: Element): HTMLElement | null => {
    for (let current: Element | null = element; current; current = current.parentElement) {
      if (current instanceof HTMLElement && turned(ownTurn(current))) return current;
    }
    return null;
  };
  /**
   * The box itself, from its upright bounding box and its turn: a w × h box
   * turned by θ has the bounds w·c + h·s by w·s + h·c (c = |cos θ|, s = |sin θ|),
   * around the same centre. Returns centre, size and turn.
   */
  const unturn = (bounds: Box, angle: number) => {
    const c = Math.abs(Math.cos(angle));
    const s = Math.abs(Math.sin(angle));
    const bw = bounds.right - bounds.left;
    const bh = bounds.bottom - bounds.top;
    const det = c * c - s * s;
    let width = bw;
    let height = bh;
    if (Math.abs(det) > 0.2) {
      width = Math.max(0, (c * bw - s * bh) / det);
      height = Math.max(0, (c * bh - s * bw) / det);
    }
    return {
      cx: (bounds.left + bounds.right) / 2,
      cy: (bounds.top + bounds.bottom) / 2,
      width,
      height,
      angle,
    };
  };
  /** Corners of an upright box given in the frame of a turned box (offsets from its centre), turned back. */
  const turnQuad = (frame: { cx: number; cy: number; angle: number }, local: Box): Quad => {
    const cos = Math.cos(frame.angle);
    const sin = Math.sin(frame.angle);
    return [
      [local.left, local.top],
      [local.right, local.top],
      [local.right, local.bottom],
      [local.left, local.bottom],
    ].map(([x, y]) => ({ x: frame.cx + x * cos - y * sin, y: frame.cy + x * sin + y * cos }));
  };
  const quadOf = (box: Box): Quad => [
    { x: box.left, y: box.top },
    { x: box.right, y: box.top },
    { x: box.right, y: box.bottom },
    { x: box.left, y: box.bottom },
  ];

  // ---------- Convex clipping ----------
  const cross = (a: Point, b: Point, p: Point) =>
    (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
  /** Polygon `subject` cut to the convex polygon `clip` (Sutherland–Hodgman). */
  const clipPolygon = (subject: Quad, clip: Quad): Point[] => {
    // Orientation of the clip polygon, so "inside" is the same side for every edge.
    const sign = Math.sign(cross(clip[0], clip[1], clip[2])) || 1;
    let points: Point[] = subject;
    for (let i = 0; i < clip.length && points.length; i += 1) {
      const a = clip[i];
      const b = clip[(i + 1) % clip.length];
      const inside = (p: Point) => sign * cross(a, b, p) >= 0;
      const meet = (p: Point, q: Point): Point => {
        const cp = cross(a, b, p);
        const cq = cross(a, b, q);
        const t = cp / (cp - cq);
        return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t };
      };
      const next: Point[] = [];
      points.forEach((point, index) => {
        const previous = points[(index + points.length - 1) % points.length];
        if (inside(point)) {
          if (!inside(previous)) next.push(meet(previous, point));
          next.push(point);
        } else if (inside(previous)) next.push(meet(previous, point));
      });
      points = next;
    }
    return points;
  };
  /** Extents of a polygon along a quad's two edge directions, and its span along the first, relative to the quad. */
  const extentsIn = (polygon: Point[], frame: Quad) => {
    const ux = frame[1].x - frame[0].x;
    const uy = frame[1].y - frame[0].y;
    const ul = Math.hypot(ux, uy) || 1;
    const vx = frame[3].x - frame[0].x;
    const vy = frame[3].y - frame[0].y;
    const vl = Math.hypot(vx, vy) || 1;
    const along = polygon.map((p) => ((p.x - frame[0].x) * ux + (p.y - frame[0].y) * uy) / ul);
    const across = polygon.map((p) => ((p.x - frame[0].x) * vx + (p.y - frame[0].y) * vy) / vl);
    return {
      along: Math.max(...along) - Math.min(...along),
      across: Math.max(...across) - Math.min(...across),
      fromStart: Math.min(...along),
      toEnd: ul - Math.max(...along),
    };
  };
  /** How two quads meet, measured in the frame of the first: null when apart. */
  const meet = (line: { quad: Quad; shape: Point[] }, other: Point[]) => {
    const part = clipPolygon(line.shape, other);
    if (part.length < 3) return null;
    return extentsIn(part, line.quad);
  };

  // ---------- Layers, clips, visibility ----------
  const fixedCache = new Map<Element, Element | null>();
  /** The nearest fixed ancestor: a fixed bar slides over the page on purpose. */
  const fixedRoot = (element: Element): Element | null => {
    if (fixedCache.has(element)) return fixedCache.get(element)!;
    let found: Element | null = null;
    for (let current: Element | null = element; current; current = current.parentElement) {
      if (getComputedStyle(current).position === 'fixed') {
        found = current;
        break;
      }
    }
    fixedCache.set(element, found);
    return found;
  };
  const sameLayer = (a: Element, b: Element) => fixedRoot(a) === fixedRoot(b);

  interface Clip {
    box: Box;
    scrolls: boolean;
    x: boolean;
    y: boolean;
  }
  const clipCache = new Map<Element, Clip[]>();
  /** The clipping ancestors of an element (upright ones; a turned clip is left out). */
  const clipChain = (element: Element) => {
    if (clipCache.has(element)) return clipCache.get(element)!;
    const chain: Clip[] = [];
    // From the text's own element up: it can clip its own text too.
    for (let current: Element | null = element; current; current = current.parentElement) {
      if (current === document.documentElement || current === document.body) break;
      const style = getComputedStyle(current);
      const clipsX = style.overflowX !== 'visible';
      const clipsY = style.overflowY !== 'visible';
      const paint = /paint|strict|content/.test(style.contain);
      if ((!clipsX && !clipsY && !paint) || turned(turnOf(current))) continue;
      const outer = current.getBoundingClientRect();
      const box = {
        left: outer.left + current.clientLeft,
        top: outer.top + current.clientTop,
        right: outer.left + current.clientLeft + current.clientWidth,
        bottom: outer.top + current.clientTop + current.clientHeight,
      };
      const scrolls = /auto|scroll/.test(style.overflowX + style.overflowY);
      chain.push({ box, scrolls, x: clipsX || paint, y: clipsY || paint });
    }
    clipCache.set(element, chain);
    return chain;
  };
  /** The part of a turned quad its clipping ancestors let through (at least 1px²), or null. */
  const shownShape = (element: Element, quad: Quad): Point[] | null => {
    let shape: Point[] = quad;
    for (const clip of clipChain(element)) {
      shape = clipPolygon(shape, quadOf(clip.box));
      if (shape.length < 3) return null;
    }
    const b = boundsOf(shape);
    return b.right - b.left >= 1 && b.bottom - b.top >= 1 ? shape : null;
  };
  /** The part of a box its clipping ancestors let through, or null. */
  const shownPart = (element: Element, box: Box): Box | null => {
    let shown: Box | null = box;
    for (const clip of clipChain(element)) shown = shown && intersect(shown, clip.box);
    return shown;
  };
  const hiddenCache = new Map<Element, boolean>();
  /** Not painted, or visually hidden (the 1px clip pattern, .visually-hidden). */
  const unseen = (element: Element): boolean => {
    if (hiddenCache.has(element)) return hiddenCache.get(element)!;
    let result = !visible(element);
    for (
      let current: Element | null = element;
      !result && current;
      current = current.parentElement
    ) {
      if (current.classList.contains('visually-hidden')) result = true;
      else {
        const rect = current.getBoundingClientRect();
        const style = getComputedStyle(current);
        if (
          (rect.width <= 2 || rect.height <= 2) &&
          (style.overflow !== 'visible' ||
            style.getPropertyValue('clip') !== 'auto' ||
            style.clipPath !== 'none')
        )
          result = true;
      }
    }
    hiddenCache.set(element, result);
    return result;
  };

  // ---------- Font metrics ----------
  type Metrics = { ascent: number; descent: number; cap: number };
  const metricsCache = new Map<string, Metrics>();
  const context = document.createElement('canvas').getContext('2d')!;
  const metricsOf = (element: Element): Metrics | null => {
    if (element instanceof SVGElement) return null;
    const style = getComputedStyle(element);
    const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    if (!metricsCache.has(font)) {
      context.font = font;
      const metrics = context.measureText('HÄxg');
      metricsCache.set(font, {
        ascent: metrics.fontBoundingBoxAscent,
        descent: metrics.fontBoundingBoxDescent,
        cap: context.measureText('H').actualBoundingBoxAscent,
      });
    }
    return metricsCache.get(font)!;
  };
  /** The letters of an upright line box, given as top/bottom/left/right offsets. */
  const band = (rect: Box, metrics: Metrics | null): Box => {
    const height = rect.bottom - rect.top;
    if (!metrics || !(metrics.ascent + metrics.descent > 0)) {
      const inset = height * 0.22;
      return {
        left: rect.left + 1,
        right: rect.right - 1,
        top: rect.top + inset,
        bottom: rect.bottom - inset,
      };
    }
    const scale = height / (metrics.ascent + metrics.descent);
    const baseline = rect.top + metrics.ascent * scale;
    return {
      left: rect.left + 1,
      right: rect.right - 1,
      top: baseline - metrics.cap * scale * 0.9,
      bottom: baseline,
    };
  };

  // ---------- The lines ----------
  interface Line {
    node: Text;
    element: Element;
    /** The line box as the browser reports it (upright bounds). */
    rect: Box;
    /** The letters, as a quad on the screen (cut to what clips it, when upright). */
    quad: Quad;
    turned: boolean;
    /** What of the quad is painted: the quad cut to the clipping ancestors (convex). */
    shape: Point[];
  }
  const lines: Line[] = [];
  const push = (finding: OverlapFinding) => findings.push(finding);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
    if (!node.data.trim()) continue;
    const element = node.parentElement;
    if (!element || element.closest('script, style, noscript, template, title, option')) continue;
    if (unseen(element) || allowed(element)) continue;
    let rects: Box[];
    if (element instanceof SVGElement) {
      // Each <tspan> is its own line; the <text> box would hold all of them.
      const text = element.closest('tspan, text');
      if (!text) continue;
      rects = [text.getBoundingClientRect()];
    } else {
      range.selectNodeContents(node);
      rects = [...range.getClientRects()];
    }
    rects = rects.filter((rect) => rect.right - rect.left > 0.5 && rect.bottom - rect.top > 0.5);
    const metrics = metricsOf(element);
    const angle = turnOf(element);
    if (turned(angle) && Math.abs(Math.sin(angle)) > 0.34) {
      // Steeply turned (over 20°, the schedule's slanted notes): the turned
      // box is measured whole, from its layout size, the letters in its
      // middle 70%.
      const own = turnedBox(element);
      if (own) {
        const bounds = own.getBoundingClientRect();
        const frame = {
          cx: (bounds.left + bounds.right) / 2,
          cy: (bounds.top + bounds.bottom) / 2,
          width: own.offsetWidth,
          height: own.offsetHeight,
          angle,
        };
        const quad = turnQuad(frame, {
          left: -frame.width / 2 + 1,
          right: frame.width / 2 - 1,
          top: -frame.height * 0.35,
          bottom: frame.height * 0.35,
        });
        const shape = shownShape(element, quad);
        if (shape) lines.push({ node, element, rect: boundsOf(quad), quad, turned: true, shape });
      }
      continue;
    }
    for (const rect of rects) {
      if (rect.right < 0 || rect.left > viewportWidth) continue;
      if (turned(angle)) {
        const frame = unturn(rect, angle);
        const local = band(
          {
            left: -frame.width / 2,
            right: frame.width / 2,
            top: -frame.height / 2,
            bottom: frame.height / 2,
          },
          metrics,
        );
        const quad = turnQuad(frame, local);
        const shape = shownShape(element, quad);
        if (shape) lines.push({ node, element, rect, quad, turned: true, shape });
        continue;
      }
      const letters = band(rect, metrics);
      // Hidden behind a clipping ancestor (a scroller's other frames): not seen, skip.
      const shown = shownPart(element, letters);
      if (!shown || shown.right - shown.left < 1 || shown.bottom - shown.top < 1) continue;
      lines.push({ node, element, rect, quad: quadOf(shown), turned: false, shape: quadOf(shown) });
      for (const clip of clipChain(element)) {
        if (clip.scrolls) continue;
        const outX = clip.x && (rect.left < clip.box.left - 1 || rect.right > clip.box.right + 1);
        const outY =
          clip.y && (letters.top < clip.box.top - 1 || letters.bottom > clip.box.bottom + 1);
        if (outX || outY) {
          push({
            kind: 'clipped',
            where: describe(element),
            text: snippet(node),
            other: 'clip box',
            amount: `${Math.round(Math.max(clip.box.left - rect.left, rect.right - clip.box.right, letters.top - clip.box.top, letters.bottom - clip.box.bottom, 0))}px`,
            at: at(rect, clip.box),
          });
          break;
        }
      }
      if (rect.left < -2 || rect.right > viewportWidth + 2) {
        push({
          kind: 'viewport',
          where: describe(element),
          text: snippet(node),
          other: 'viewport',
          amount: `${Math.round(Math.max(-rect.left, rect.right - viewportWidth))}px`,
          at: at(rect),
        });
      }
    }
    // An ellipsis or a line clamp that is actually cutting.
    const style = getComputedStyle(element);
    if (
      (style.textOverflow === 'ellipsis' && element.scrollWidth > element.clientWidth + 1) ||
      (style.webkitLineClamp !== 'none' && element.scrollHeight > element.clientHeight + 1)
    ) {
      push({
        kind: 'clipped',
        where: describe(element),
        text: snippet(node),
        other: 'ellipsis',
        amount: `${element.scrollWidth - element.clientWidth}px`,
        at: at(element.getBoundingClientRect()),
      });
    }
  }

  // ---------- Overflow: a line outside its nearest seen box ----------
  const boxCache = new Map<Element, Element | null>();
  const nearestBox = (element: Element): Element | null => {
    if (boxCache.has(element)) return boxCache.get(element)!;
    let found: Element | null = null;
    for (let current: Element | null = element; current; current = current.parentElement) {
      if (current instanceof SVGElement) break;
      const display = getComputedStyle(current).display;
      if (display !== 'inline' && display !== 'contents') {
        found = current;
        break;
      }
    }
    boxCache.set(element, found);
    return found;
  };
  const paintCache = new Map<Element, boolean>();
  const painted = (box: Element) => {
    if (paintCache.has(box)) return paintCache.get(box)!;
    const style = getComputedStyle(box);
    const border = ['top', 'right', 'bottom', 'left'].some(
      (side) =>
        parseFloat(style.getPropertyValue(`border-${side}-width`)) > 0 &&
        !/none|hidden/.test(style.getPropertyValue(`border-${side}-style`)) &&
        !transparent(style.getPropertyValue(`border-${side}-color`)),
    );
    const result =
      border || !transparent(style.backgroundColor) || style.backgroundImage !== 'none';
    paintCache.set(box, result);
    return result;
  };
  const reported = new Set<string>();
  for (const line of lines) {
    if (line.turned) continue;
    const box = nearestBox(line.element);
    if (!box || allowed(box) || !painted(box)) continue;
    if (allowOverflow.some((selector) => box.closest(selector))) continue;
    const outer = box.getBoundingClientRect();
    // Boxes of no size are anchors for labels that hang beside them.
    if (outer.width < 2 || outer.height < 2) continue;
    const letters = boundsOf(line.quad);
    const overhang = Math.max(
      outer.left - line.rect.left,
      line.rect.right - outer.right,
      outer.top - letters.top,
      letters.bottom - outer.bottom,
    );
    if (overhang > 1.5) {
      const key = `${describe(line.element)}|${line.node.data}`;
      if (reported.has(key)) continue;
      reported.add(key);
      push({
        kind: 'overflow',
        where: describe(line.element),
        text: snippet(line.node),
        other: describe(box),
        amount: `${Math.round(overhang)}px`,
        at: at(line.rect, outer),
      });
    }
  }

  const size = (cut: { along: number; across: number }) =>
    `${Math.round(cut.along)}×${Math.round(cut.across)}`;

  // ---------- Text over text ----------
  const sorted = lines
    .map((line) => ({ line, bounds: boundsOf(line.quad) }))
    .sort((a, b) => a.bounds.top - b.bounds.top);
  for (let i = 0; i < sorted.length; i += 1) {
    const a = sorted[i];
    for (let j = i + 1; j < sorted.length; j += 1) {
      const b = sorted[j];
      if (b.bounds.top >= a.bounds.bottom) break;
      if (a.line.node === b.line.node) continue;
      if (!intersect(a.bounds, b.bounds)) continue;
      const cut = meet(a.line, b.line.shape);
      if (!cut || cut.along < 1 || cut.across < 1) continue;
      if (pairAllowed(a.line.element, b.line.element) || !sameLayer(a.line.element, b.line.element))
        continue;
      push({
        kind: 'text-text',
        where: describe(a.line.element),
        text: snippet(a.line.node),
        other: `${describe(b.line.element)} "${snippet(b.line.node).slice(0, 30)}"`,
        amount: size(cut),
        at: at(a.line.rect, b.line.rect),
      });
    }
  }

  /** The quad of an element's border box on the screen (solved from its bounds when turned), with its frame. */
  const elementFrame = (element: Element) => {
    const bounds = element.getBoundingClientRect();
    const angle = turnOf(element);
    if (!turned(angle)) return { quad: quadOf(bounds), frame: null, bounds };
    // A turned HTML box: its layout size is its own; the centre of its bounds is its centre.
    const frame =
      element instanceof HTMLElement && element.offsetWidth > 0
        ? {
            cx: (bounds.left + bounds.right) / 2,
            cy: (bounds.top + bounds.bottom) / 2,
            width: element.offsetWidth,
            height: element.offsetHeight,
            angle,
          }
        : unturn(bounds, angle);
    return { quad: null, frame, bounds };
  };

  // ---------- Text over icons ----------
  const icons = [...root.querySelectorAll('svg, img')].filter((icon) => {
    if (icon instanceof SVGElement && icon.ownerSVGElement) return false;
    const rect = icon.getBoundingClientRect();
    return (
      rect.width > 2 &&
      rect.height > 2 &&
      rect.width <= 64 &&
      rect.height <= 64 &&
      !allowed(icon) &&
      !unseen(icon)
    );
  });
  for (const icon of icons) {
    const { frame, bounds } = elementFrame(icon);
    let quad: Quad;
    if (frame) {
      quad = turnQuad(frame, {
        left: -frame.width / 2 + 1,
        right: frame.width / 2 - 1,
        top: -frame.height / 2 + 1,
        bottom: frame.height / 2 - 1,
      });
    } else {
      const shown = shownPart(icon, {
        left: bounds.left + 1,
        top: bounds.top + 1,
        right: bounds.right - 1,
        bottom: bounds.bottom - 1,
      });
      if (!shown) continue;
      quad = quadOf(shown);
    }
    const iconBounds = boundsOf(quad);
    for (const line of lines) {
      if (icon.contains(line.element)) continue;
      if (!intersect(boundsOf(line.quad), iconBounds)) continue;
      const cut = meet(line, quad);
      if (!cut || cut.along < 1 || cut.across < 1) continue;
      if (pairAllowed(line.element, icon) || !sameLayer(line.element, icon)) continue;
      push({
        kind: 'text-icon',
        where: describe(line.element),
        text: snippet(line.node),
        other: describe(icon),
        amount: size(cut),
        at: at(line.rect, bounds),
      });
    }
  }

  // ---------- Text crossed by a rule ----------
  interface Rule {
    element: Element;
    quad: Quad;
  }
  const rules: Rule[] = [];
  for (const element of root.querySelectorAll('*')) {
    if (element instanceof SVGElement || allowed(element)) continue;
    const style = getComputedStyle(element);
    if (style.display === 'none' || style.visibility !== 'visible') continue;
    const sides = (['top', 'bottom', 'left', 'right'] as const).map((side) => ({
      side,
      width: parseFloat(style.getPropertyValue(`border-${side}-width`)),
      seen:
        !/none|hidden/.test(style.getPropertyValue(`border-${side}-style`)) &&
        !transparent(style.getPropertyValue(`border-${side}-color`)),
    }));
    const thin = parseFloat(style.height) <= 3 || parseFloat(style.width) <= 3;
    const filled = !transparent(style.backgroundColor);
    const bar = (thin && filled) || element.tagName === 'HR';
    if (!bar && !sides.some(({ width, seen }) => width > 0 && seen)) continue;
    if (unseen(element)) continue;
    const { frame, bounds } = elementFrame(element);
    if (bounds.width < 1 && bounds.height < 1) continue;
    // In the element's own frame: offsets from its centre.
    const w = frame ? frame.width : bounds.width;
    const h = frame ? frame.height : bounds.height;
    const centre = frame ?? {
      cx: (bounds.left + bounds.right) / 2,
      cy: (bounds.top + bounds.bottom) / 2,
      angle: 0,
    };
    const local = (box: Box) => turnQuad(centre, box);
    const L = -w / 2;
    const R = w / 2;
    const T = -h / 2;
    const B = h / 2;
    if (bar) {
      rules.push({ element, quad: local({ left: L, right: R, top: T, bottom: B }) });
      continue;
    }
    for (const { side, width, seen } of sides) {
      if (!(width > 0) || !seen) continue;
      const box =
        side === 'top'
          ? { left: L, right: R, top: T, bottom: T + width }
          : side === 'bottom'
            ? { left: L, right: R, top: B - width, bottom: B }
            : side === 'left'
              ? { left: L, right: L + width, top: T, bottom: B }
              : { left: R - width, right: R, top: T, bottom: B };
      rules.push({ element, quad: local(box) });
    }
  }
  // Straight strokes in drawings: <line> and the edges of <rect>, upright ones.
  for (const shape of root.querySelectorAll('line, rect')) {
    if (!(shape instanceof SVGGraphicsElement) || allowed(shape)) continue;
    // Shapes in definitions (clip paths, masks, patterns) are never painted as such.
    if (shape.closest('defs, clipPath, mask, pattern, symbol, marker') || unseen(shape)) continue;
    const style = getComputedStyle(shape);
    if (style.stroke === 'none' || parseFloat(style.strokeWidth) <= 0 || transparent(style.stroke))
      continue;
    if (style.strokeDasharray !== 'none') continue;
    const matrix = shape.getScreenCTM();
    if (!matrix || Math.abs(matrix.b) > 0.01 || Math.abs(matrix.c) > 0.01) continue;
    const point = (x: number, y: number) => ({
      x: matrix.a * x + matrix.e,
      y: matrix.d * y + matrix.f,
    });
    const segment = (p: Point, q: Point) => {
      if (Math.abs(p.x - q.x) > 0.5 && Math.abs(p.y - q.y) > 0.5) return; // slanted
      rules.push({
        element: shape,
        quad: quadOf({
          left: Math.min(p.x, q.x) - 0.5,
          right: Math.max(p.x, q.x) + 0.5,
          top: Math.min(p.y, q.y) - 0.5,
          bottom: Math.max(p.y, q.y) + 0.5,
        }),
      });
    };
    if (shape instanceof SVGLineElement) {
      segment(
        point(shape.x1.baseVal.value, shape.y1.baseVal.value),
        point(shape.x2.baseVal.value, shape.y2.baseVal.value),
      );
    } else if (shape instanceof SVGRectElement) {
      const x = shape.x.baseVal.value;
      const y = shape.y.baseVal.value;
      const w = shape.width.baseVal.value;
      const h = shape.height.baseVal.value;
      if (w <= 0 || h <= 0) continue;
      segment(point(x, y), point(x + w, y));
      segment(point(x, y + h), point(x + w, y + h));
      segment(point(x, y), point(x, y + h));
      segment(point(x + w, y), point(x + w, y + h));
    }
  }
  const lineBounds = lines.map((line) => boundsOf(line.quad));
  for (const rule of rules) {
    const ruleBounds = boundsOf(rule.quad);
    lines.forEach((line, index) => {
      if (!intersect(lineBounds[index], ruleBounds)) return;
      const cut = meet(line, rule.quad);
      if (!cut || Math.min(cut.along, cut.across) < 0.75) return;
      // The rule must run at least 3px through the letters, not just touch a corner.
      if (Math.max(cut.along, cut.across) < 3) return;
      // A rule across the line (narrow along it) within 3px of the line's ends
      // meets side bearings and optical margins, not letters.
      if (cut.along < 3 && (cut.fromStart < 3 || cut.toEnd < 3)) return;
      if (pairAllowed(line.element, rule.element) || !sameLayer(line.element, rule.element)) return;
      push({
        kind: 'text-line',
        where: describe(line.element),
        text: snippet(line.node),
        other: describe(rule.element),
        amount: size(cut),
        at: at(line.rect, ruleBounds),
      });
    });
  }
  return findings;
}
