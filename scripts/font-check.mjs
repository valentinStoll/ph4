// Font assertion shared by scripts/render-dist.mjs and the tests.
// `document.fonts.check()` returns true for faces that are not used at all, so
// it proves nothing; instead each needed face is loaded explicitly and the
// loaded FontFace families are compared with the expected ones.

/** Faces the print and OG pages use (CSS font shorthand + family name). */
export const FONT_FACES = {
  stencil: {
    font: '900 54px "Big Shoulders Stencil Display"',
    family: 'Big Shoulders Stencil Display',
  },
  display: { font: '900 44px "Big Shoulders Display"', family: 'Big Shoulders Display' },
  body: { font: '400 14px "Schibsted Grotesk"', family: 'Schibsted Grotesk' },
  mono: { font: '400 12px "Martian Mono"', family: 'Martian Mono' },
  hand: { font: '19px "Leonie Handschrift"', family: 'Leonie Handschrift' },
  pdfHand: { font: '400 27px "Leonie Handschrift"', family: 'Leonie Handschrift' },
};

/**
 * Loads the given faces on the page and throws when one of the families is
 * not among the loaded FontFaces afterwards.
 * @param {import('@playwright/test').Page} page
 * @param {{ font: string, family: string }[]} faces
 */
export async function assertFontsLoaded(page, faces) {
  const loaded = await page.evaluate(async (wanted) => {
    await Promise.all(wanted.map(({ font }) => document.fonts.load(font, 'Aa0 äß')));
    await document.fonts.ready;
    return [...document.fonts]
      .filter((face) => face.status === 'loaded')
      .map((face) => face.family.replace(/^["']|["']$/g, ''));
  }, faces);
  const missing = faces.map(({ family }) => family).filter((family) => !loaded.includes(family));
  if (missing.length > 0) throw new Error(`fonts not loaded: ${missing.join(', ')}`);
}
