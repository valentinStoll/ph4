import AxeBuilder from '@axe-core/playwright';
import { aesthetikTest, expect } from './aesthetik-fixtures';
import { basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';

// Aesthetics round, proposal 2206 (docs/aesthetik/25-auswahl.md): the hang
// tag with a stronger line and as a batch slip. Runs against dist-aesthetik/.
const RECIPE = `${basePath()}rezepte/br-01-weizenbrot/`;
const STARTER = `${basePath()}starter/`;
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const builtVersions = (STYLES_A.find((proposal) => proposal.number === 2206)?.versions ?? [])
  .filter((version) => version.built)
  .map((version) => version.id);
// Palette "Rohbau" (theme 1), the site's colours since the takeover (2026-12-21).
const INK = 'rgb(10, 10, 10)';

/** Facts of the tag that shows at this viewport (at the heading or further down). */
function shownTag(page: import('@playwright/test').Page) {
  return page.evaluate(() => {
    const tag = [...document.querySelectorAll<HTMLElement>('.object-tag')].find(
      (candidate) => candidate.getClientRects().length > 0,
    )!;
    const style = (selector: string) => {
      const element = tag.querySelector(selector);
      return element ? getComputedStyle(element) : undefined;
    };
    const box = tag.getBoundingClientRect();
    const drawing = tag.querySelector<HTMLElement>('.title-block__drawing');
    return {
      text: tag.innerText.replace(/\s+/g, ' ').trim(),
      left: Math.round(box.left),
      // From the heading: a lower slip may move the whole text block next to the photo.
      top: Math.round(box.top - document.querySelector('h1')!.getBoundingClientRect().bottom),
      width: Math.round(box.width),
      rest: getComputedStyle(tag).getPropertyValue('--tag-rest').trim(),
      eyelet: style('.object-tag__eyelet')?.borderTopWidth,
      string: style('.object-tag__string--front')?.strokeWidth,
      headGround: style('.title-block__head')?.backgroundColor,
      numberColour: style('.title-block__grid > .title-block__field:first-child dd')?.color,
      drawingShown: drawing ? drawing.getClientRects().length > 0 : false,
    };
  });
}

aesthetikTest.describe('2206: the hang tag with a stronger line', () => {
  for (const version of builtVersions) {
    aesthetikTest(`2206${version}: same place, tilt and values`, async ({ page }, testInfo) => {
      const mobile = testInfo.project.name.startsWith('mobile');
      // Phones show the small tag since N1 (Valentin, 2026-12-21); the 2206
      // switch of the closed round was built for the large one.
      aesthetikTest.skip(mobile, 'the small tag on phones is not part of the round');
      await page.goto(RECIPE);
      const before = await shownTag(page);
      expect(before.eyelet).toBe('1px');
      await page.goto(`${RECIPE}?stil=2206${version}`);
      const tag = await shownTag(page);
      // No word and no value is lost, the tag hangs where it hung.
      expect(tag.text).toBe(before.text);
      expect(tag.left).toBe(before.left);
      expect(tag.top).toBe(before.top);
      expect(tag.width).toBe(before.width);
      expect(tag.rest).toBe('3deg');
      expect(tag.eyelet).toBe('2px');
      if (!mobile) expect(tag.string).toBe('2px');
      if (version === 'a') expect(tag.drawingShown).toBe(before.drawingShown);
      if (version === 'b') {
        // The bread drawing is left out, the sheet number stands on black.
        expect(tag.drawingShown).toBe(false);
        expect(tag.numberColour).not.toBe(INK);
        if (!mobile) expect(tag.headGround).toBe(INK);
      }
      const { violations } = await new AxeBuilder({ page })
        .include('.object-tag')
        .withTags(AA_TAGS)
        .analyze();
      expect(violations).toEqual([]);

      // The starter tag keeps its jar.
      await page.goto(STARTER);
      const starterBefore = await shownTag(page);
      await page.goto(`${STARTER}?stil=2206${version}`);
      const starterTag = await shownTag(page);
      expect(starterTag.text).toBe(starterBefore.text);
      expect(starterTag.drawingShown).toBe(true);
    });
  }
});
