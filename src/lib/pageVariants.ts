/**
 * Alternative page transitions for comparison (task 5.3b). Loaded lazily by
 * pageWipe.ts only when the localStorage key `ph4-transition` is set, so the
 * default pages never carry this code. Each variant covers the viewport while
 * the next page loads, the page swaps behind it, then it uncovers again
 * (~0.9 s). Overlays are children of <html> (untouched by Astro's swap) and
 * built with inline styles: no extra CSS file, no layout shift (fixed, no
 * pointer events). Focus and the route announcer are Astro's own and
 * unchanged. Reduced motion never gets here (pageWipe returns early).
 *
 *   blatt        millimetre-paper sheet slides in, its grid lines draw on
 *   schriftfeld  drafting title block stamps in with the next page's code
 *   schalung     two concrete shutter halves close on a Klein-blue seam line
 */
import type { TransitionVariant } from './pageWipe';

type Direction = 'forward' | 'back';

interface Plan {
  /** Fills the overlay and returns the animations that cover the page. */
  cover: (root: HTMLElement, direction: Direction, target: string) => Animation[];
  /** Animations that uncover the page again. */
  uncover: (root: HTMLElement, direction: Direction) => Animation[];
}

const EASE = 'cubic-bezier(0.7, 0, 0.2, 1)';
const STEPPED = 'steps(3, end)';
const HOLD_MS = 80;
/** The overlay never stays up longer than this, whatever happens to a navigation. */
const FAILSAFE_MS = 6000;

const GRID_LINE = 'var(--concrete)';
const GRID_MAJOR = 'var(--accent)';

const state: {
  root?: HTMLElement;
  direction: Direction;
  plan?: Plan;
  failsafe?: number;
  uncoverTimer?: number;
} = { direction: 'forward' };

function box(parent: HTMLElement, css: string, text?: string): HTMLElement {
  const element = document.createElement('div');
  element.style.cssText = css;
  if (text) element.textContent = text;
  parent.append(element);
  return element;
}

const FILL = 'position:absolute;inset:0;';

function animate(
  element: HTMLElement,
  keyframes: Keyframe[],
  duration: number,
  options: { delay?: number; easing?: string } = {},
) {
  return element.animate(keyframes, {
    duration,
    delay: options.delay ?? 0,
    easing: options.easing ?? EASE,
    fill: 'both',
  });
}

/** `/rezepte/br-01-weizenbrot/` → { code: 'BR-01', title: 'WEIZENBROT' }. */
function labelFor(target: string) {
  const slug = new URL(target, location.href).pathname.split('/').filter(Boolean).pop() ?? '';
  const match = /^([a-z]{2}-\d{2})-(.+)$/.exec(slug);
  if (match) return { code: match[1].toUpperCase(), title: match[2].replaceAll('-', ' ') };
  return { code: 'pH4', title: slug ? slug.replaceAll('-', ' ') : 'start' };
}

const gridLines = (angle: '90deg' | '0deg') =>
  `repeating-linear-gradient(${angle}, ${GRID_MAJOR} 0 1px, transparent 1px 50px),` +
  `repeating-linear-gradient(${angle}, ${GRID_LINE} 0 1px, transparent 1px 10px)`;

const PLANS: Record<TransitionVariant, Plan> = {
  blatt: {
    cover(root, direction) {
      const out = direction === 'back' ? -100 : 100;
      const sheet = box(root, `${FILL}background:var(--sheet);will-change:transform;`);
      const frame = box(sheet, 'position:absolute;inset:16px;border:2px solid var(--ink);');
      const columns = box(sheet, `${FILL}background:${gridLines('90deg')};`);
      const rows = box(sheet, `${FILL}background:${gridLines('0deg')};`);
      return [
        animate(sheet, [{ transform: `translateY(${out}%)` }, { transform: 'translateY(0)' }], 340),
        animate(columns, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], 300, {
          delay: 140,
        }),
        animate(rows, [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0)' }], 300, {
          delay: 200,
        }),
        animate(frame, [{ opacity: 0 }, { opacity: 1 }], 200, { delay: 320, easing: 'linear' }),
      ];
    },
    uncover(root, direction) {
      const sheet = root.firstElementChild as HTMLElement;
      const out = direction === 'back' ? 100 : -100;
      return [
        animate(sheet, [{ transform: 'translateY(0)' }, { transform: `translateY(${out}%)` }], 400),
      ];
    },
  },

  schriftfeld: {
    cover(root, direction, target) {
      const { code, title } = labelFor(target);
      const panel = box(root, `${FILL}background:var(--paper);`);
      const block = box(
        panel,
        'position:absolute;left:50%;top:50%;width:min(440px,80vw);margin:-90px 0 0;' +
          'translate:-50% -50%;border:2px solid var(--ink);background:var(--paper);' +
          'display:grid;grid-template-columns:1fr;',
      );
      box(block, 'height:10px;background:var(--accent);');
      box(
        block,
        'padding:14px 16px 4px;font:700 clamp(64px,16vw,104px)/0.86 var(--font-stencil);' +
          'color:var(--ink);white-space:nowrap;',
        code,
      );
      box(
        block,
        'padding:0 16px 14px;font:700 clamp(24px,6vw,34px)/0.9 var(--font-display);' +
          'color:var(--ink);text-transform:uppercase;overflow:hidden;white-space:nowrap;' +
          'text-overflow:ellipsis;',
        title,
      );
      box(
        block,
        'padding:8px 16px;border-top:2px solid var(--ink);font:12px/1 var(--font-mono);' +
          'color:var(--ink);text-transform:uppercase;letter-spacing:0.08em;',
        'pH4 · blatt 1/1',
      );
      const from = direction === 'back' ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)';
      return [
        animate(panel, [{ clipPath: from }, { clipPath: 'inset(0)' }], 260),
        animate(
          block,
          [
            { opacity: 0, transform: 'scale(1.14)' },
            { opacity: 1, transform: 'scale(1)' },
          ],
          200,
          { delay: 240, easing: STEPPED },
        ),
      ];
    },
    uncover(root, direction) {
      const panel = root.firstElementChild as HTMLElement;
      const to = direction === 'back' ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)';
      return [animate(panel, [{ clipPath: 'inset(0)' }, { clipPath: to }], 380)];
    },
  },

  schalung: {
    cover(root, direction) {
      const left = box(
        root,
        'position:absolute;inset:0 50% 0 0;background:var(--concrete);' +
          'border-right:2px solid var(--ink);will-change:transform;',
      );
      const right = box(
        root,
        'position:absolute;inset:0 0 0 50%;background:var(--concrete);' +
          'border-left:2px solid var(--ink);will-change:transform;',
      );
      const seam = box(
        root,
        'position:absolute;top:0;bottom:0;left:50%;width:4px;margin-left:-2px;' +
          'background:var(--accent);',
      );
      const sign = direction === 'back' ? -1 : 1;
      return [
        animate(left, [{ transform: 'translateX(-100%)' }, { transform: 'translateX(0)' }], 380),
        animate(right, [{ transform: 'translateX(100%)' }, { transform: 'translateX(0)' }], 380),
        animate(
          seam,
          [
            { transform: 'scaleY(0)', transformOrigin: sign > 0 ? 'top' : 'bottom' },
            { transform: 'scaleY(1)', transformOrigin: sign > 0 ? 'top' : 'bottom' },
          ],
          200,
          {
            delay: 300,
          },
        ),
      ];
    },
    uncover(root, direction) {
      const [left, right, seam] = [...root.children] as HTMLElement[];
      const origin = direction === 'back' ? 'top' : 'bottom';
      return [
        animate(
          seam,
          [
            { transform: 'scaleY(1)', transformOrigin: origin },
            { transform: 'scaleY(0)', transformOrigin: origin },
          ],
          160,
        ),
        animate(left, [{ transform: 'translateX(0)' }, { transform: 'translateX(-100%)' }], 400, {
          delay: 120,
        }),
        animate(right, [{ transform: 'translateX(0)' }, { transform: 'translateX(100%)' }], 400, {
          delay: 120,
        }),
      ];
    },
  },
};

/** True while a variant overlay is on screen. */
export const isVariantActive = () => !!state.root;

export function hideVariant() {
  window.clearTimeout(state.failsafe);
  window.clearTimeout(state.uncoverTimer);
  state.root?.remove();
  state.root = undefined;
  state.plan = undefined;
}

/** Called on `astro:before-preparation`: covers the page, holds the loader until done. */
export function coverWithVariant(
  name: TransitionVariant,
  event: Event & { loader: () => Promise<void>; direction: string; to: URL },
) {
  hideVariant();
  state.direction = event.direction === 'back' ? 'back' : 'forward';
  state.plan = PLANS[name];
  const root = document.createElement('div');
  root.className = 'page-variant';
  root.dataset.variant = name;
  root.setAttribute('aria-hidden', 'true');
  root.style.cssText = 'position:fixed;inset:0;z-index:1000;pointer-events:none;overflow:hidden;';
  document.documentElement.append(root);
  state.root = root;
  const animations = state.plan.cover(root, state.direction, event.to.href);
  state.failsafe = window.setTimeout(hideVariant, FAILSAFE_MS);
  const load = event.loader;
  event.loader = async () => {
    try {
      await Promise.all([
        load(),
        Promise.all(animations.map((animation) => animation.finished)).catch(() => undefined),
      ]);
    } catch (error) {
      // A failed navigation must not leave the overlay covering the page.
      hideVariant();
      throw error;
    }
  };
}

/** Called on `astro:page-load`: uncovers the new page. */
export function uncoverVariant() {
  const { root, plan } = state;
  if (!root || !plan) return;
  state.uncoverTimer = window.setTimeout(() => {
    Promise.all(plan.uncover(root, state.direction).map((animation) => animation.finished)).then(
      () => {
        if (state.root === root) hideVariant();
      },
      () => undefined,
    );
  }, HOLD_MS);
}
