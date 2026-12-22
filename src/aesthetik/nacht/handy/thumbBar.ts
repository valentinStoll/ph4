/**
 * Draft "Leiste am Daumen" (night round N7-03): style sheets that the test
 * page writes into a framed copy of the real recipe page (same origin), so
 * the real menu and the real parts bar show the draft. The site itself is
 * untouched; on the site this would be a change of MorphNav.css and
 * PartsSheet.astro.
 */

/** Both variants: a framed page shows no scrollbar, like a phone. */
export const FRAME_BASE_CSS = `
html { scrollbar-width: none; }
html::-webkit-scrollbar { display: none; }
/* The switch panel of the aesthetics round is a tool of the test build, not part of the site. */
.aesthetik-panel { display: none; }
`;

/**
 * a: the menu sits at the bottom, in one bar with the parts list. It opens
 * upwards, over the whole width, and it no longer hides while scrolling.
 */
const ONE_BAR_CSS = `
.site-header {
  --morph-open-width: 100vw;
  --morph-pill-height: 58px;
  height: 14px;
}
.morph-nav,
.morph-nav.morph-nav--hidden {
  /* The site's menu scrolls with the page on phones since N7-03b; the draft fixes it again. */
  position: fixed;
  top: auto;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 60;
  width: auto;
  transform: none;
}
.morph-nav__frame {
  flex-direction: column-reverse;
  width: 100%;
  border-width: var(--rule) 0 0;
}
.morph-nav__panel {
  width: 100%;
  max-height: calc(100dvh - 58px - 48px);
  padding-bottom: 4px;
}
.morph-nav__wordmark { font-size: 22px; }
.morph-nav__wordmark,
.morph-nav__toggle { padding: 0 18px; }
body { padding-bottom: 58px; }

/* A recipe page: menu left, parts list right, one bar. */
body:has([data-parts-sheet='on']) .morph-nav:not(:has(.morph-nav__frame--open, .morph-nav__frame--opening, .morph-nav__frame--closing)) {
  right: auto;
  width: 152px;
}
body:has([data-parts-sheet='on']) .morph-nav__frame--closed {
  border-right-width: var(--rule);
}
body:has([data-parts-sheet='on']) .morph-nav__frame--closed .morph-nav__wordmark { padding-right: 8px; }
body:has([data-parts-sheet='on']) .morph-nav__frame--closed .morph-nav__toggle { padding-left: 8px; padding-right: 14px; }
[data-parts-sheet='on'] .parts-bar {
  left: 152px;
  padding-inline: 14px;
}
`;

/**
 * b: no travelling menu. It stays at the top of the page and scrolls away;
 * the bottom belongs to the parts list alone.
 */
const NO_NAV_CSS = `
.morph-nav,
.morph-nav.morph-nav--hidden {
  position: absolute;
  transform: translateX(-50%);
}
`;

export const THUMB_BAR_VARIANTS = {
  a: { label: 'a: eine leiste unten', css: ONE_BAR_CSS },
  b: { label: 'b: kein mitlaufendes menü', css: NO_NAV_CSS },
} as const;

export type ThumbBarVariant = keyof typeof THUMB_BAR_VARIANTS;
