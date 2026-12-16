import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// B-071: handwritten schedule notes never overlap each other, the bar labels or
// the section heading, and stay inside the viewport (1512, 1280 and 390 via the
// desktop/laptop/mobile projects). The quads follow the rotated note boxes.
const RECIPES = ['br-01-weizenbrot', 'br-02-vollkornbrot', 'br-05-sauerteig-toast'];

test.beforeEach(async ({}, testInfo) => {
  test.skip(testInfo.project.name.endsWith('-reduced'), 'geometry is motion-independent');
});

// Extra widths run once (laptop project): the notes are laid out for the
// narrowest horizontal bar (viewport >= 768px).
const EXTRA_WIDTHS = [1024, 800, 768];

const CASES = RECIPES.flatMap((slug) => [
  { slug, width: 0 },
  ...EXTRA_WIDTHS.map((width) => ({ slug, width })),
]);

for (const { slug, width } of CASES) {
  test(`${slug}: schedule notes do not overlap anything${width ? ` at ${width}px` : ''}`, async ({
    page,
  }, testInfo) => {
    if (width) {
      test.skip(testInfo.project.name !== 'laptop', 'extra widths run once');
      await page.setViewportSize({ width, height: 900 });
    }
    await page.goto(`${basePath()}rezepte/${slug}/`);
    await page.evaluate(() => document.fonts.ready);
    const toggles = page.locator('button[data-recipe-option="plan"]');
    const planCount = Math.max(1, await toggles.count());
    let checkedNotes = 0;

    for (let plan = 0; plan < planCount; plan++) {
      if ((await toggles.count()) > 0) await toggles.nth(plan).click();
      const result = await page.evaluate(() => {
        type Point = [number, number];
        const quadOf = (el: HTMLElement): Point[] => {
          const old = el.style.transform;
          el.style.transform = 'none';
          const r = el.getBoundingClientRect();
          el.style.transform = old;
          const m = new DOMMatrix(getComputedStyle(el).transform);
          const [ox, oy] = getComputedStyle(el).transformOrigin.split(' ').map(parseFloat);
          const cx = r.x + ox;
          const cy = r.y + oy;
          return (
            [
              [r.x, r.y],
              [r.right, r.y],
              [r.right, r.bottom],
              [r.x, r.bottom],
            ] as Point[]
          ).map(([x, y]): Point => {
            const p = m.transformPoint(new DOMPoint(x - cx, y - cy));
            return [cx + p.x, cy + p.y];
          });
        };
        const rectQuad = (el: Element): Point[] => {
          const r = el.getBoundingClientRect();
          return [
            [r.x, r.y],
            [r.right, r.y],
            [r.right, r.bottom],
            [r.x, r.bottom],
          ];
        };
        const separated = (a: Point[], b: Point[]) => {
          for (const quad of [a, b]) {
            for (let i = 0; i < 4; i++) {
              const [x1, y1] = quad[i];
              const [x2, y2] = quad[(i + 1) % 4];
              const axis = [y1 - y2, x2 - x1];
              const range = (pts: Point[]) => {
                const v = pts.map(([x, y]) => x * axis[0] + y * axis[1]);
                return [Math.min(...v), Math.max(...v)];
              };
              const [minA, maxA] = range(a);
              const [minB, maxB] = range(b);
              if (maxA <= minB + 0.5 || maxB <= minA + 0.5) return true;
            }
          }
          return false;
        };
        const visible = (el: Element) => (el as HTMLElement).getClientRects().length > 0;
        const figure = [...document.querySelectorAll('figure[data-schedule]')].find(visible);
        if (!figure) return { notes: 0, problems: [] as string[] };
        const notes = [...figure.querySelectorAll<HTMLElement>('.schedule__note')].filter(visible);
        const quads = notes.map(quadOf);
        const problems: string[] = [];
        const heading = document.querySelector('#zeitplan');
        const others = [
          ...(heading ? [['heading', rectQuad(heading)] as const] : []),
          ...[
            ...figure.querySelectorAll(
              '.schedule__chip, .schedule__clock-label, .schedule__day-label',
            ),
          ]
            .filter(visible)
            .map((el) => ['label', rectQuad(el)] as const),
        ];
        quads.forEach((quad, i) => {
          const xs = quad.map(([x]) => x);
          if (Math.min(...xs) < 0 || Math.max(...xs) > window.innerWidth) {
            problems.push(`note "${notes[i].textContent}" leaves the viewport`);
          }
          for (let j = i + 1; j < quads.length; j++) {
            if (!separated(quad, quads[j])) {
              problems.push(`"${notes[i].textContent}" overlaps "${notes[j].textContent}"`);
            }
          }
          for (const [name, other] of others) {
            if (!separated(quad, other)) {
              problems.push(`"${notes[i].textContent}" overlaps ${name}`);
            }
          }
        });
        return { notes: notes.length, problems };
      });
      expect(result.problems).toEqual([]);
      checkedNotes += result.notes;
    }
    // BR-01 carries note data for both plans; the others have no schedule yet.
    if (slug === 'br-01-weizenbrot') expect(checkedNotes).toBeGreaterThan(10);
  });
}
