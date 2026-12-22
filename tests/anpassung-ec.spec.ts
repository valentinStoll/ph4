import { test, expect } from './fixtures';

// Valentin, 2026-12-22, on the second authenticity round: "F4a übernehmen.
// F5a übernehmen. F-E4b übernehmen. F-Staub b (ein Teil treibt langsam)
// nehmen. Auf jeden Fall auf der Mehl-Seite, aber auf Starter- und
// Rezeptseiten passt es auch gut. […] Prüf bitte, ob die Bewegung wirklich
// sichtbar ist."

const RECIPE = '/rezepte/br-01-weizenbrot/';
const WITH_FLOUR_GROUND = ['/mehl/', '/starter/', RECIPE];
const WITHOUT_FLOUR_GROUND = ['/', '/impressum/'];

/** Where the two drifting layers stand: the sway of the outer plus the rise of the inner element. */
const driftPositions = () =>
  [...document.querySelectorAll<HTMLElement>('[data-flour-drift]')].map((rise) => {
    const shift = (element: Element) => {
      const [x = '0', y = '0'] = getComputedStyle(element).translate.split(' ');
      return [parseFloat(x) || 0, parseFloat(y) || 0];
    };
    const [swayX, swayY] = shift(rise.parentElement!);
    const [riseX, riseY] = shift(rise);
    return [swayX + riseX, swayY + riseY];
  });

test.describe('F-Staub b: flour dust in the ground', () => {
  for (const route of WITH_FLOUR_GROUND) {
    test(`${route} has the dust on the concrete, behind everything`, async ({ page }) => {
      await page.goto(route);
      const ground = page.locator('[data-flour-ground]');
      await expect(ground).toHaveCount(1);
      await expect(ground).toHaveAttribute('aria-hidden', 'true');
      const facts = await ground.evaluate((element) => {
        const style = getComputedStyle(element);
        return {
          zIndex: style.zIndex,
          pointerEvents: style.pointerEvents,
          image: style.backgroundImage,
          height: element.getBoundingClientRect().height,
          // As long as the body, like the second layer of the concrete.
          pageHeight: document.body.getBoundingClientRect().height,
          // A sheet above it is opaque: no speck shows through.
          // (The block on the tag has no ground of its own: the tag's face is its paper.)
          sheets: [
            ...document.querySelectorAll('.mm-paper:not(.object-tag__block), .object-tag__face'),
          ].map((sheet) => getComputedStyle(sheet).backgroundColor),
        };
      });
      expect(facts.zIndex).toBe('-1');
      expect(facts.pointerEvents).toBe('none');
      expect(facts.image).toContain('flour-ground-still.svg');
      expect(Math.abs(facts.height - facts.pageHeight)).toBeLessThanOrEqual(1);
      for (const colour of facts.sheets) expect(colour).not.toMatch(/, 0\)$|transparent/);
      // The page is no wider than before: the drifting layers are clipped.
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
      ).toBe(true);
    });
  }

  for (const route of WITHOUT_FLOUR_GROUND) {
    test(`${route} has no dust`, async ({ page }) => {
      await page.goto(route);
      await expect(page.locator('[data-flour-ground]')).toHaveCount(0);
    });
  }

  // Valentin, 2026-12-22, on the first version (loose specks fixed to the
  // window): "Der bewegt sich ja beim Scrollen mit. Das will ich nicht. Er
  // soll fest auf dem Hintergrund bleiben."
  for (const route of WITH_FLOUR_GROUND) {
    test(`${route}: all dust belongs to the wall and scrolls with it`, async ({ page }) => {
      await page.goto(route);
      const measure = () =>
        page.evaluate(() => {
          const ground = document.querySelector<HTMLElement>('[data-flour-ground]')!;
          const shiftY = (element: Element) =>
            parseFloat(getComputedStyle(element).translate.split(' ')[1] ?? '0') || 0;
          return {
            scrollY: window.scrollY,
            pageHeight: document.body.getBoundingClientRect().height,
            wall: ground.getBoundingClientRect().top,
            positions: [ground, ...ground.querySelectorAll('*')].map(
              (element) => getComputedStyle(element).position,
            ),
            layers: [...ground.querySelectorAll<HTMLElement>('[data-flour-drift]')].map((rise) => ({
              // Where the layer stands in the window, without its own slow drift.
              top: rise.getBoundingClientRect().top - shiftY(rise) - shiftY(rise.parentElement!),
              height: rise.getBoundingClientRect().height,
            })),
          };
        });
      const before = await measure();
      await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
      const after = await measure();
      expect(after.scrollY - before.scrollY).toBe(300);
      // Nothing is fixed to the window or sticks to it.
      expect(new Set(before.positions)).toEqual(new Set(['absolute']));
      expect(after.wall - before.wall).toBeCloseTo(-300, 1);
      expect(before.layers).toHaveLength(2);
      before.layers.forEach((layer, index) => {
        expect(after.layers[index].top - layer.top).toBeCloseTo(-300, 1);
        // As long as the page (plus the room for the sway): dust down to the footer.
        expect(layer.height).toBeGreaterThanOrEqual(before.pageHeight);
      });
    });
  }

  test('a part of it drifts: visibly, but slowly; still with reduced motion', async ({
    page,
  }, testInfo) => {
    await page.goto('/mehl/');
    const start = await page.evaluate(driftPositions);
    const startedAt = Date.now();
    await page.waitForTimeout(2000);
    const end = await page.evaluate(driftPositions);
    const seconds = (Date.now() - startedAt) / 1000;
    expect(start).toHaveLength(2);
    const speeds = end.map(
      ([x, y], index) => Math.hypot(x - start[index][0], y - start[index][1]) / seconds,
    );
    if (testInfo.project.name.endsWith('-reduced')) {
      expect(speeds).toEqual([0, 0]);
      return;
    }
    // Seen within a second or two (well over 2 px a second right after the
    // page opens), and never faster than a calm 10 px a second.
    for (const speed of speeds) {
      expect(speed).toBeGreaterThan(2);
      expect(speed).toBeLessThan(10);
    }
    // Only the compositor works: nothing but `translate` is animated.
    const animated = await page.evaluate(() =>
      document
        .getAnimations()
        .filter((animation) =>
          (animation.effect as KeyframeEffect).target?.closest('[data-flour-ground]'),
        )
        .flatMap((animation) =>
          (animation.effect as KeyframeEffect)
            .getKeyframes()
            .flatMap((frame) =>
              Object.keys(frame).filter(
                (key) => !['offset', 'computedOffset', 'easing', 'composite'].includes(key),
              ),
            ),
        ),
    );
    expect([...new Set(animated)]).toEqual(['translate']);
  });
});

test.describe('F-E4b: the grid is printed very faintly and does not begin at the edge', () => {
  test('the millimetre paper of the parts list', async ({ page }) => {
    await page.goto(RECIPE);
    const paper = await page
      .locator('.parts-list.mm-paper')
      .first()
      .evaluate((element) => {
        const style = getComputedStyle(element);
        return { image: style.backgroundImage, position: style.backgroundPosition };
      });
    expect(paper.image).toContain('rgba(10, 10, 10, 0.024');
    expect(paper.image).toContain('rgba(10, 10, 10, 0.05)');
    expect(paper.image).not.toContain('rgba(255, 255, 255, 0.95)');
    expect(paper.position.startsWith('3px 5px, 3px 5px, 27px 21px, 27px 21px')).toBe(true);
  });
});

test.describe('F5a: blind emboss of the mark in the parts list', () => {
  test('bottom right of the last row, in the tone of the paper, under the print', async ({
    page,
  }) => {
    const recipes = await (async () => {
      await page.goto('/');
      return page
        .locator('a[href*="/rezepte/"]')
        .evaluateAll((links) => [
          ...new Set(links.map((link) => new URL((link as HTMLAnchorElement).href).pathname)),
        ]);
    })();
    expect(recipes.length).toBeGreaterThanOrEqual(7);
    for (const recipe of recipes) {
      await page.goto(recipe);
      const rows = await page
        .locator('.parts-list:not(.parts-list--feed) .parts-list__table')
        .evaluateAll((tables) =>
          tables.map((table) => {
            // Every variant, also the ones not shown.
            const cell = table.querySelector('tbody tr:last-child .parts-list__name')!;
            const emboss = getComputedStyle(cell, '::after');
            return {
              content: emboss.content,
              colour: emboss.color,
              // In the paper, under the print: a long name is printed over it.
              layer: emboss.zIndex,
              isolated: getComputedStyle(table.closest('.parts-list')!).isolation,
              others: [...table.querySelectorAll('tbody tr:not(:last-child) .parts-list__name')]
                .map((other) => getComputedStyle(other, '::after').content)
                .filter((content) => content !== 'none'),
            };
          }),
        );
      expect(rows.length, recipe).toBeGreaterThan(0);
      for (const row of rows) {
        expect(row.content, recipe).toContain('PH4');
        expect(row.colour, recipe).toBe('rgb(246, 245, 242)');
        expect(row.others, recipe).toEqual([]);
        expect(row.layer, recipe).toBe('-1');
        expect(row.isolated, recipe).toBe('isolate');
      }
    }
  });

  test('the feed list of the starter has none', async ({ page }) => {
    await page.goto('/starter/');
    const contents = await page
      .locator('.parts-list--feed :is(th, td)')
      .evaluateAll((cells) => cells.map((cell) => getComputedStyle(cell, '::after').content));
    expect(contents.length).toBeGreaterThan(0);
    expect(contents.filter((content) => content !== 'none')).toEqual([]);
  });
});

test.describe('F4a: black as a material', () => {
  test('the equipment plate is cast iron; the narrow black heads keep their flour dust', async ({
    page,
  }) => {
    await page.goto('/');
    const plate = await page
      .locator('.tool-wall__plate')
      .evaluate((element) => getComputedStyle(element).backgroundImage);
    expect(plate).toContain('ink-iron');
    await page.goto(RECIPE);
    const head = await page
      .locator('.parts-list__head')
      .first()
      .evaluate((element) => getComputedStyle(element).backgroundImage);
    expect(head).toContain('ink-flour-dust');
    expect(head).not.toContain('ink-iron');
  });
});
