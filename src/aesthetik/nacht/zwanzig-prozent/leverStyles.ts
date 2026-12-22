/**
 * Style sheet the test page /aesthetik/nacht/zwanzig-prozent/ adds to the real
 * pages it shows in its frames. Every rule hangs on a word in the attribute
 * `data-zp` of the framed <html>, so one sheet serves every combination of
 * levers. Nothing of this is on the site.
 */
import type { LeverId } from './levers';

/** Word in `data-zp` that switches a lever on (e.g. "z01"). */
export const leverFlag = (id: LeverId): string => id.toLowerCase().replace('-', '');

/** Selector prefix of one lever. */
/** `:root` lifts a rule over the scoped component styles (as in src/styles/type.css). */
const on = (id: LeverId): string => `html:root[data-zp~="${leverFlag(id)}"]`;

/** Attribute of the blue guide line on the left page edge (test page only). */
export const GUIDE_FLAG = 'guide';

const PHONE = '(max-width: 767px), (pointer: coarse) and (max-height: 500px)';

/** Z-03: no single word alone on a last line; headings and leads in even lines. */
const wrapRules = `
${on('Z-03')} :is(p, dd, figcaption, .work-plan__step-text) {
  text-wrap: pretty;
}
${on('Z-03')} :is(h2, h3, .page-hero__subtitle, .faq-item__question) {
  text-wrap: balance;
}
`;

/** Z-01: one size for a section heading on every page. */
const posterRules = `
@media (min-width: 768px) and (min-height: 501px) {
  ${on('Z-01')} :is(.section-heading, .home-recipes__heading, .home-flour-block__heading) {
    font-size: var(--fs-display-2xl);
    line-height: 0.9;
    letter-spacing: var(--track-name);
  }
}
@media ${PHONE} {
  ${on('Z-01')} :is(
    .section-heading,
    .home-recipes__heading,
    .home-flour-block__heading,
    .home-lessons__heading,
    .flour-chapter__title
  ) {
    font-size: 44px;
    line-height: 0.9;
  }
}
`;

/** Z-02: on a phone, more air between the parts of a page and a larger work step. */
const airRules = `
@media ${PHONE} {
  ${on('Z-02')} {
    --section-gap: 64px;
    --page-end-gap: 80px;
  }
  ${on('Z-02')} .work-plan__step-text {
    font-size: 17px;
  }
}
`;

/**
 * Z-08: the ink of large display type stands on the page edge. Big Shoulders
 * 900 carries 0.04 em of white before a straight stem and about 0.01 em before
 * a slanted one; ./frameLevers sets --zp-edge from the first letter. The code
 * above a title and the text below it carry almost none.
 */
export const EDGE_HEADINGS = [
  '.page-hero__name',
  '.section-heading',
  '.home-starter__heading',
  '.home-recipes__heading',
  '.home-flour-block__heading',
  '.home-lessons__heading',
  '.home-lessons__topic-heading',
  '.flour-chapter__title',
  '.recipe-row__name',
].join(', ');
const edgeRules = `
${on('Z-08')} :is(${EDGE_HEADINGS}) {
  margin-left: calc(-1 * var(--zp-edge, 0.04em));
}
html[data-zp~="${GUIDE_FLAG}"] body::after {
  content: '';
  position: fixed;
  z-index: 2147483000;
  top: 0;
  bottom: 0;
  left: max(var(--page-margin), (100vw - var(--page-max)) / 2 + var(--page-margin));
  width: 1px;
  background: var(--accent);
  pointer-events: none;
}
`;

/**
 * Z-04: lines are ink, in two weights. 2 px where a part begins or a thing is
 * framed, 1 px between rows. The four greys leave. Variant b also takes the
 * round corners off the flour cards and the mill video.
 */
const LINES = 'html:root:is([data-zp~="z04a"], [data-zp~="z04b"])';
const lineRules = `
${LINES} {
  --rule-soft: var(--ink);
  --rule-soft-sheet: var(--ink);
}
${LINES} .faq-item {
  border-top-width: var(--rule-thin);
}
${LINES} :is(.menu-card, .bread__variants, .bread__variant, .recipe-row__img) {
  border-color: var(--ink);
}
${LINES} .menu-card__leader {
  border-bottom: var(--rule-thin) dotted var(--ink);
}
${on('Z-04b')} :is(.menu-card, .origin-video, .origin-video *, .bread, .bread__popup) {
  border-radius: 0;
}
`;

/** Z-07: blue measures or marks the choice. Names, values and links are ink. */
const blueRules = `
${on('Z-07')} :is(
  .menu-card__title,
  .menu-card__value,
  .overview-bread__link,
  .flour-page a,
  .parts-list__scale-toggle,
  .home-sheet__kicker
) {
  color: var(--ink);
}
${on('Z-07')} .flour-page a {
  text-decoration-color: currentColor;
}
`;

/** Z-05: the foot of every page is the title block of the sheet. */
const footRules = `
${on('Z-05')} .site-footer {
  display: none;
}
.zp-foot {
  margin-bottom: 40px;
  border: var(--rule) solid var(--ink);
  background: var(--paper);
  color: var(--ink);
}
.zp-foot a {
  color: inherit;
  text-decoration: none;
}
.zp-foot a:hover {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}
.zp-foot__head {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  border-bottom: var(--rule) solid var(--ink);
}
.zp-foot__mark {
  display: flex;
  align-items: center;
  padding: 10px 28px 12px 20px;
  border-right: var(--rule) solid var(--ink);
  font-family: var(--font-stencil);
  font-weight: 900;
  font-size: 64px;
  line-height: 0.9;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}
.zp-foot__fields {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr);
}
.zp-foot__field {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  min-width: 0;
  padding: 10px 14px 12px;
}
.zp-foot__field + .zp-foot__field {
  border-left: var(--rule-thin) solid var(--ink);
}
.zp-foot__field dt,
.zp-foot__label {
  font-family: var(--font-mono);
  font-size: 10px;
  line-height: 1.4;
  letter-spacing: var(--track-mono);
  text-transform: lowercase;
}
.zp-foot__field dd {
  overflow: hidden;
  font-family: var(--font-display);
  font-weight: 900;
  font-size: var(--fs-display-m);
  line-height: 1;
  text-overflow: ellipsis;
  text-transform: uppercase;
  white-space: nowrap;
}
.zp-foot__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
}
.zp-foot__sheets-cell {
  padding: 10px 14px 12px 20px;
}
.zp-foot__sheets {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
  gap: 0 var(--space-m);
  margin-top: 4px;
  list-style: none;
}
.zp-foot__sheets a {
  display: flex;
  gap: 8px;
  align-items: baseline;
  padding-block: 5px;
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  line-height: 1.4;
  letter-spacing: var(--track-mono);
  text-transform: lowercase;
}
.zp-foot__sheets a[aria-current='page'] .zp-foot__name {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 3px;
}
.zp-foot__code {
  flex: none;
  width: 5.5ch;
  text-transform: none;
  white-space: nowrap;
}
.zp-foot__name {
  min-width: 0;
  hyphens: auto;
  overflow-wrap: anywhere;
}
.zp-foot__links {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 2px;
  min-width: 170px;
  padding: 10px 14px 12px;
  border-left: var(--rule-thin) solid var(--ink);
  list-style: none;
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  line-height: 1.4;
  letter-spacing: var(--track-mono);
  text-transform: lowercase;
}
.zp-foot__links a {
  display: inline-block;
  padding-block: 5px;
  text-decoration: underline;
  text-underline-offset: 3px;
}
@media ${PHONE} {
  .zp-foot__head {
    grid-template-columns: minmax(0, 1fr);
  }
  .zp-foot__mark {
    padding: 12px 14px 14px;
    border-right: 0;
    border-bottom: var(--rule) solid var(--ink);
    font-size: 56px;
  }
  .zp-foot__fields {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr) minmax(0, 1fr);
  }
  .zp-foot__field {
    padding: 8px 10px 10px;
  }
  .zp-foot__field:first-child {
    padding-left: 14px;
  }
  .zp-foot__field dd {
    font-size: var(--fs-display-s);
  }
  .zp-foot__body {
    grid-template-columns: minmax(0, 1fr);
  }
  .zp-foot__sheets-cell {
    padding: 10px 14px 6px;
  }
  .zp-foot__sheets {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 0 var(--space-xs);
  }
  .zp-foot__sheets a,
  .zp-foot__links a {
    align-items: center;
    min-height: 44px;
    padding-block: 0;
  }
  .zp-foot__links a {
    display: inline-flex;
  }
  .zp-foot__links {
    flex-direction: row;
    justify-content: flex-start;
    gap: var(--space-m);
    padding: 0 14px;
    border-top: var(--rule-thin) solid var(--ink);
    border-left: 0;
  }
}
`;

/** Z-06: the end of a sheet leads on to its neighbours. */
const nextRules = `
.zp-next {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  border-top: var(--rule) solid var(--ink);
}
${on('Z-05')} .zp-next {
  margin-bottom: var(--space-l);
  border-bottom: var(--rule) solid var(--ink);
}
.zp-next__link {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 6px;
  min-height: 44px;
  padding: 14px 0 18px;
  color: var(--ink);
  text-decoration: none;
}
.zp-next__link--next {
  grid-column: 2;
  padding-left: var(--space-s);
  border-left: var(--rule) solid var(--ink);
  justify-items: end;
  text-align: right;
}
.zp-next__link--prev {
  grid-column: 1;
  padding-right: var(--space-s);
}
.zp-next__label {
  font-family: var(--font-mono);
  font-size: var(--fs-mono);
  line-height: 1.4;
  letter-spacing: var(--track-mono);
  text-transform: lowercase;
}
.zp-next__code {
  font-family: var(--font-stencil);
  font-weight: 900;
  font-size: 20px;
  line-height: 1;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.zp-next__name {
  max-width: 100%;
  overflow-wrap: break-word;
  font-family: var(--font-display);
  font-weight: 900;
  font-size: var(--fs-display-2xl);
  line-height: 0.9;
  letter-spacing: var(--track-name);
  text-transform: uppercase;
  hyphens: auto;
}
@media (hover: hover) {
  .zp-next__link:hover {
    color: var(--accent);
  }
}
@media ${PHONE} {
  .zp-next__name {
    font-size: 30px;
    letter-spacing: 0;
  }
  .zp-next__code {
    font-size: 16px;
  }
  .zp-next__link--next {
    padding-left: var(--space-xs);
  }
  .zp-next__link--prev {
    padding-right: var(--space-xs);
  }
}
`;

/** The switch panel of the aesthetics build is not part of the site: out of every frame. */
const frameRules = `
.aesthetik-panel {
  display: none !important;
}
`;

/** The whole sheet; which rules apply is decided by `data-zp` on <html>. */
export const LEVER_STYLE_SHEET = [
  frameRules,
  wrapRules,
  posterRules,
  airRules,
  edgeRules,
  lineRules,
  blueRules,
  footRules,
  nextRules,
].join('\n');
