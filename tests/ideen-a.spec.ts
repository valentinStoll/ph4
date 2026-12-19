import AxeBuilder from '@axe-core/playwright';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { settleAnimations, waitForScrollEnd } from './helpers';
import { ideasTest } from './ideen-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';
import { IDEAS_A } from '../src/ideas/registry-a';
import { IDEAS_B } from '../src/ideas/registry-b';

// Ideas round, area A (docs/ideen/17-auswahl.md): the switch infrastructure,
// the gallery and the ideas I-01 to I-07. Two builds are involved:
// - dist/ (normal build): must stay as it was before the round. `test` below.
// - dist-ideen/ (`npm run build:ideen`): the prototypes. `ideasTest` below.
const HOME = basePath();
const IDEAS = [...IDEAS_A, ...IDEAS_B];
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const DIST = join(PROJECT_ROOT, 'dist');
/**
 * File list of dist/ at the tag `sicherung-vor-ideen`, with the sha256 of
 * every text file (HTML, CSS, JS, XML, TXT; rendered files such as PDFs carry
 * a date and are listed by name only). Refresh after an intended change of
 * the site: `PH4_IDEEN_BASIS=update npx playwright test ideen-a --project=desktop`.
 */
const NORMAL_BUILD_MANIFEST = join(PROJECT_ROOT, 'tests', 'ideen-normal-build.json');
const TEXT_FILE = /\.(html|css|js|xml|txt)$/;
/** Anything that only the ideas round puts into a page. */
const IDEA_TRACES = /data-idee|data-ideen|ph4-ideen|ph4Ideas|ideas-panel|ideen-videos|\/ideen\//;

/** True once the registry marks the version as built; tests of unbuilt versions are skipped. */
const isBuilt = (number: number, version: string) =>
  IDEAS.some(
    (idea) =>
      idea.number === number && idea.versions.some((entry) => entry.id === version && entry.built),
  );
const isDesktop = (projectName: string) => projectName === 'desktop';
const isReduced = (projectName: string) => projectName.endsWith('-reduced');
const isMobile = (projectName: string) => projectName.startsWith('mobile');
const ideaAttributes = (page: Page) =>
  page.evaluate(() =>
    document.documentElement
      .getAttributeNames()
      .filter((name) => name.startsWith('data-idee'))
      .map((name) => `${name}=${document.documentElement.getAttribute(name)}`),
  );

function distFiles(): Record<string, string | null> {
  const files: Record<string, string | null> = {};
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else {
        files[relative(DIST, path)] = TEXT_FILE.test(entry.name)
          ? createHash('sha256').update(readFileSync(path)).digest('hex')
          : null;
      }
    }
  };
  walk(DIST);
  return Object.fromEntries(Object.entries(files).sort(([a], [b]) => a.localeCompare(b)));
}

test.describe('normal build is untouched by the ideas round', () => {
  test('dist/ has the same files and the same HTML, CSS and JS as before the round', async ({}, testInfo) => {
    test.skip(!isDesktop(testInfo.project.name), 'file check, once is enough');
    // The hashes belong to the default site and base (local build).
    test.skip(Boolean(process.env.PH4_BASE || process.env.PH4_SITE), 'other site or base');
    const files = distFiles();
    if (process.env.PH4_IDEEN_BASIS === 'update') {
      writeFileSync(NORMAL_BUILD_MANIFEST, `${JSON.stringify(files, null, 2)}\n`);
    }
    const expected = JSON.parse(readFileSync(NORMAL_BUILD_MANIFEST, 'utf8')) as typeof files;
    expect(Object.keys(files)).toEqual(Object.keys(expected));
    const changed = Object.keys(expected).filter((path) => expected[path] !== files[path]);
    expect(changed).toEqual([]);
  });

  test('dist/ has no gallery and no trace of an idea in any HTML, CSS or JS file', async ({}, testInfo) => {
    test.skip(!isDesktop(testInfo.project.name), 'file check, once is enough');
    expect(existsSync(join(DIST, 'ideen'))).toBe(false);
    expect(existsSync(join(DIST, 'ideen-videos'))).toBe(false);
    const withTraces = Object.keys(distFiles()).filter(
      (path) => TEXT_FILE.test(path) && IDEA_TRACES.test(readFileSync(join(DIST, path), 'utf8')),
    );
    expect(withTraces).toEqual([]);
  });

  test('?idee= does nothing, there is no panel and /ideen/ is the 404 page', async ({ page }) => {
    await page.goto(`${HOME}?idee=${IDEAS.map((idea) => `${idea.number}a`).join(',')}`);
    expect(await ideaAttributes(page)).toEqual([]);
    await expect(page.locator('[data-ideas-panel]')).toHaveCount(0);
    const response = await page.goto(`${HOME}ideen/`);
    expect(response?.status()).toBe(404);
  });
});

ideasTest.describe('ideas build: switch, panel and gallery', () => {
  const built = IDEAS.flatMap((idea) =>
    idea.versions
      .filter((version) => version.built)
      .map((version) => ({ number: idea.number, version: version.id })),
  );

  ideasTest('every idea is off without ?idee=', async ({ page }) => {
    await page.goto(HOME);
    expect(await ideaAttributes(page)).toEqual([]);
    await expect(page.locator('[data-ideas-panel]')).toBeVisible();
  });

  ideasTest('?idee= switches built versions on and ignores everything else', async ({ page }) => {
    ideasTest.skip(built.length === 0, 'no version is built yet');
    const { number, version } = built[0];
    await page.goto(`${HOME}?idee=${number}${version},99a,${number}z,unsinn`);
    expect(await ideaAttributes(page)).toEqual([
      `data-idee-${number}=${version}`,
      `data-ideen=${number}${version}`,
    ]);
  });

  ideasTest(
    'the choice survives a page change and a reload, ?idee= clears it',
    async ({ page }) => {
      ideasTest.skip(built.length === 0, 'no version is built yet');
      const { number, version } = built[0];
      const attribute = `data-idee-${number}`;
      await page.goto(`${HOME}?idee=${number}${version}`);
      await page.evaluate(() => ((window as unknown as { __marker: number }).__marker = 1));
      // Client-side navigation (the swap replaces the attributes of <html>).
      await page.locator('.home-starter__button').click();
      await page.waitForURL(/\/starter\/$/);
      await expect(page.locator('html')).toHaveAttribute(attribute, version);
      expect(await page.evaluate(() => (window as unknown as { __marker?: number }).__marker)).toBe(
        1,
      );
      await page.reload();
      await expect(page.locator('html')).toHaveAttribute(attribute, version);
      await page.goto(`${HOME}?idee=`);
      expect(await ideaAttributes(page)).toEqual([]);
    },
  );

  ideasTest('the panel lists every idea, switches one on and can be hidden', async ({ page }) => {
    await page.goto(HOME);
    const panel = page.locator('[data-ideas-panel]');
    await expect(panel.locator('fieldset')).toHaveCount(IDEAS.length);
    await panel.locator('summary').click();
    // Versions that are not built cannot be chosen.
    const unbuilt = IDEAS.flatMap((idea) =>
      idea.versions.filter((version) => !version.built).map((version) => [idea.number, version.id]),
    );
    for (const [number, version] of unbuilt.slice(0, 3)) {
      await expect(
        panel.locator(`input[name="idee-${number}"][value="${version}"]`),
      ).toBeDisabled();
    }
    if (built.length > 0) {
      const { number, version } = built[0];
      const radio = panel.locator(`input[name="idee-${number}"][value="${version}"]`);
      await radio.focus();
      await page.keyboard.press('Space');
      await expect(page.locator('html')).toHaveAttribute(`data-idee-${number}`, version);
      expect(new URL(page.url()).searchParams.get('idee')).toBe(`${number}${version}`);
      await panel.locator('[data-ideas-clear]').click();
      expect(await ideaAttributes(page)).toEqual([]);
    }
    await page.goto(`${HOME}?ideen-panel=aus`);
    await expect(page.locator('[data-ideas-panel]')).toBeHidden();
    await page.goto(`${HOME}?ideen-panel=an`);
    await expect(page.locator('[data-ideas-panel]')).toBeVisible();
  });

  ideasTest(
    'the gallery shows the guiding image, all ideas, a video slot per version and width',
    async ({ page }) => {
      const response = await page.goto(`${HOME}ideen/`);
      expect(response?.status()).toBe(200);
      await expect(page.locator('.ideas-gallery__guide p')).toHaveCount(3);
      await expect(page.locator('.ideas-gallery__idea')).toHaveCount(IDEAS.length);
      for (const idea of IDEAS) {
        const entry = page.locator(`.ideas-gallery__idea[data-idea="${idea.number}"]`);
        await expect(entry.locator('h2')).toHaveText(idea.title);
        await expect(entry.locator('.ideas-gallery__summary')).toHaveText(idea.summary);
        for (const version of idea.versions) {
          const row = entry.locator(`[data-version="${idea.number}${version.id}"]`);
          await expect(row.locator('.ideas-gallery__video')).toHaveCount(2);
          const link = row.locator('a.ideas-gallery__try');
          if (version.built) {
            await expect(link).toHaveAttribute(
              'href',
              new RegExp(`\\?idee=${idea.number}${version.id}`),
            );
          } else {
            await expect(link).toHaveCount(0);
          }
        }
      }
      const { violations } = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
      expect(violations).toEqual([]);
    },
  );

  ideasTest('the open panel passes axe on the home page', async ({ page }) => {
    await page.goto(HOME);
    await page.evaluate(() => document.fonts.ready);
    await page.locator('[data-ideas-panel] summary').click();
    const { violations } = await new AxeBuilder({ page })
      .include('[data-ideas-panel]')
      .withTags(AA_TAGS)
      .analyze();
    expect(violations).toEqual([]);
  });
});

ideasTest.describe('I-03 Foto aus dem Raster', () => {
  const ROW = '.recipe-list__item:first-child .recipe-row';
  const VERSIONS = [
    { version: 'a', cell: 4, durationMs: 350 },
    { version: 'b', cell: 7, durationMs: 700 },
  ];

  const photoState = (page: Page) =>
    page.locator(ROW).evaluate((row) => {
      const photo = row.querySelector<HTMLElement>('.recipe-row__photo')!;
      const image = photo.querySelector('img')!;
      const frame = photo.querySelector<HTMLElement>('.recipe-row__photo-frame')!;
      return {
        opacity: getComputedStyle(photo).opacity,
        dot: parseFloat(getComputedStyle(photo).getPropertyValue('--idea3-dot')),
        mask: getComputedStyle(image).maskImage,
        maskSize: getComputedStyle(image).maskSize,
        imageOutline: getComputedStyle(image).outlineStyle,
        frameOutline: `${getComputedStyle(frame).outlineStyle} ${getComputedStyle(frame).outlineWidth}`,
      };
    });

  async function openList(page: Page, query: string) {
    await page.goto(`${HOME}${query}`);
    await page.evaluate(() => document.fonts.ready);
    await page.locator(ROW).scrollIntoViewIfNeeded();
  }

  ideasTest(
    'off by default: the photo has no mask and keeps its own frame',
    async ({ page }, testInfo) => {
      ideasTest.skip(isMobile(testInfo.project.name), 'hover preview is desktop only');
      await openList(page, '');
      await page.locator(ROW).hover();
      const state = await photoState(page);
      expect(state.mask).toBe('none');
      expect(state.imageOutline).toBe('solid');
      expect(state.frameOutline).toContain('none');
    },
  );

  for (const { version, cell, durationMs } of VERSIONS) {
    ideasTest(
      `${version}: hover grows a ${cell}px dot raster until the photo is closed`,
      async ({ page }, testInfo) => {
        ideasTest.skip(isMobile(testInfo.project.name) || isReduced(testInfo.project.name));
        await openList(page, `?idee=3${version}`);
        const before = await photoState(page);
        expect(before.opacity).toBe('0');
        expect(before.dot).toBe(0);
        await page.locator(ROW).hover();
        // The radius is a transition of the registered property, with the version's duration.
        const transition = await page.locator(ROW).evaluate((row) => {
          void (row as HTMLElement).offsetHeight;
          const running = row
            .querySelector('.recipe-row__photo')!
            .getAnimations()
            .find((animation) => (animation as CSSTransition).transitionProperty === '--idea3-dot');
          return running?.effect?.getComputedTiming().duration;
        });
        expect(transition).toBe(durationMs);
        await settleAnimations(page);
        const after = await photoState(page);
        expect(after.opacity).toBe('1');
        expect(after.mask).toContain('radial-gradient');
        expect(after.maskSize).toBe(`${cell}px ${cell}px, ${cell}px ${cell}px`);
        // Two layers offset by half a cell: closed once the radius passes half a cell.
        expect(after.dot).toBeGreaterThan(cell / 2);
        // The 2px frame sits on the frame around the image, not on the masked image.
        expect(after.imageOutline).toBe('none');
        expect(after.frameOutline).toBe('solid 2px');
      },
    );

    ideasTest(
      `${version}: keyboard focus shows the photo the same way`,
      async ({ page }, testInfo) => {
        ideasTest.skip(isMobile(testInfo.project.name) || isReduced(testInfo.project.name));
        await openList(page, `?idee=3${version}`);
        await page.locator(ROW).focus();
        await page.keyboard.press('Shift+Tab');
        await page.keyboard.press('Tab');
        await expect(page.locator(ROW)).toBeFocused();
        await settleAnimations(page);
        const state = await photoState(page);
        expect(state.opacity).toBe('1');
        expect(state.dot).toBeGreaterThan(cell / 2);
      },
    );

    ideasTest(
      `${version}: reduced motion and phones show the photo without a mask`,
      async ({ page }, testInfo) => {
        ideasTest.skip(!isMobile(testInfo.project.name) && !isReduced(testInfo.project.name));
        await openList(page, `?idee=3${version}`);
        if (!isMobile(testInfo.project.name)) await page.locator(ROW).hover();
        await settleAnimations(page);
        const state = await photoState(page);
        expect(state.mask).toBe('none');
        // Phones never frame the list photo; desktop keeps the frame on the image.
        expect(state.imageOutline).toBe(isMobile(testInfo.project.name) ? 'none' : 'solid');
      },
    );
  }
});

ideasTest.describe('I-01 pH-Skala als Horizont', () => {
  /** Stem of the "4" and end of the ink, in units of the wordmark's font size (PhScale.astro). */
  const STEM_EM = 1.2894;
  const INK_BOTTOM_EM = 0.024;
  const LOAF_DROP = 0.044;

  async function openHome(page: Page, version?: string) {
    await page.goto(version ? `${HOME}?idee=1${version}` : HOME);
    await page.evaluate(() => document.fonts.ready);
    await settleAnimations(page);
  }

  const geometry = (page: Page) =>
    page.evaluate(() => {
      const box = (selector: string) => {
        const rect = document.querySelector(selector)!.getBoundingClientRect();
        return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
      };
      const four = document.querySelector<SVGLineElement>('.ph-scale__four')!;
      const fourBox = four.getBoundingClientRect();
      return {
        fontSize: parseFloat(getComputedStyle(document.querySelector('.home-wordmark')!).fontSize),
        wordmark: box('.home-wordmark'),
        row: box('.home-wordmark-row'),
        scale: box('.ph-scale'),
        axis: box('.ph-scale__axis'),
        ticks: box('.ph-scale__ticks'),
        fourCentre: (fourBox.left + fourBox.right) / 2,
        fourStroke: getComputedStyle(four).stroke,
        loaf: box('.home-intro .oven-spring-loaf'),
        lead: box('.home-intro__lead'),
        overflow: document.documentElement.scrollWidth - window.innerWidth,
      };
    });

  ideasTest('off by default: no scale, the intro is where it was', async ({ page }) => {
    await openHome(page);
    await expect(page.locator('.ph-scale')).toBeHidden();
    await expect(page.locator('.ph-scale-lead-note')).toBeHidden();
    await expect(page.locator('.home-intro__loaf')).toHaveCSS('position', 'relative');
  });

  for (const version of ['a', 'b', 'c']) {
    ideasTest(
      `${version}: 15 ticks, numbers 0, 7 and 14, one blue tick at 4, hidden from the accessibility tree`,
      async ({ page }) => {
        ideasTest.skip(!isBuilt(1, version), 'not built yet');
        await openHome(page, version);
        const scale = page.locator('.ph-scale');
        await expect(scale).toBeVisible();
        await expect(scale.locator('line.drawing__thin')).toHaveCount(15);
        await expect(scale.locator('text')).toHaveText(['0', '7', '14']);
        await expect(scale.locator('svg')).toHaveAttribute('aria-hidden', 'true');
        await expect(scale.locator('.visually-hidden')).toContainText('von 0 bis 14');
        const state = await geometry(page);
        expect(state.fourStroke).toBe('rgb(26, 53, 196)');
        // Tick 4 sits at 4/14 of the ticks' width.
        const expected = state.ticks.left + ((state.ticks.right - state.ticks.left) * 4) / 14;
        expect(Math.abs(state.fourCentre - expected)).toBeLessThan(1);
        expect(state.overflow).toBeLessThanOrEqual(0);
        // The scale never overlaps the lead.
        expect(state.scale.bottom).toBeLessThanOrEqual(state.lead.top);
        const { violations } = await new AxeBuilder({ page })
          .include('.home-wordmark-row')
          .include('.home-intro')
          .withTags(AA_TAGS)
          .analyze();
        expect(violations).toEqual([]);
      },
    );
  }

  ideasTest('a: the scale is as wide as the wordmark and moves nothing', async ({ page }) => {
    await openHome(page);
    const before = await geometry(page);
    await openHome(page, 'a');
    const state = await geometry(page);
    const width = state.scale.right - state.scale.left;
    expect(Math.abs(width - 1.426 * state.fontSize)).toBeLessThan(2);
    expect(state.scale.top).toBeGreaterThan(state.wordmark.bottom);
    // The room is there already (desktop) or is the scale's own (phones: only what follows moves).
    expect(state.wordmark).toEqual(before.wordmark);
    expect(state.loaf.left).toBe(before.loaf.left);
  });

  ideasTest(
    'b: the axis spans the column, wordmark and loaf stand on it, 4 is under the stem',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isBuilt(1, 'b'), 'not built yet');
      await openHome(page, 'b');
      const state = await geometry(page);
      expect(Math.abs(state.axis.left - state.row.left)).toBeLessThan(1);
      expect(Math.abs(state.axis.right - state.row.right)).toBeLessThan(1);
      if (isMobile(testInfo.project.name)) {
        // Phones: full width under the wordmark, no claim that 4 meets the stem.
        expect(state.axis.top).toBeGreaterThan(state.wordmark.bottom);
        return;
      }
      const inkBottom = state.wordmark.bottom - INK_BOTTOM_EM * state.fontSize;
      expect(Math.abs(state.axis.top - inkBottom)).toBeLessThan(1.5);
      const stem = state.wordmark.left + STEM_EM * state.fontSize;
      expect(Math.abs(state.fourCentre - stem)).toBeLessThan(1.5);
      expect(Math.abs(state.ticks.right - state.row.right)).toBeLessThan(1);
      // The stippled body (the sprite frame less its empty bottom rows) touches the axis.
      const loafHeight = state.loaf.bottom - state.loaf.top;
      expect(Math.abs(state.loaf.bottom - LOAF_DROP * loafHeight - state.axis.top)).toBeLessThan(2);
      // The lead is below the line and still on the first screen.
      expect(state.lead.top).toBeGreaterThan(state.axis.bottom);
      expect(state.lead.bottom).toBeLessThan(page.viewportSize()!.height);
      // Two blues on the first screen: the tick and the loaf's dimension line.
      await expect(page.locator('.home-intro .dimension-line')).toBeVisible();
      // Both notes stay.
      await expect(page.locator('.home-wordmark-note--wide')).toBeVisible();
      await expect(page.locator('.home-intro__note')).toBeVisible();
    },
  );

  ideasTest(
    'c: the loaf note moves under the lead, the scale draws itself once',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isBuilt(1, 'c'), 'not built yet');
      await page.goto(`${HOME}?idee=1c`);
      const scale = page.locator('.ph-scale');
      if (!isReduced(testInfo.project.name)) {
        const animation = await scale.evaluate((element) => {
          const running = element.getAnimations()[0] as CSSAnimation | undefined;
          return running && [running.animationName, running.effect?.getComputedTiming().duration];
        });
        expect(animation).toEqual(['idea1-draw', 700]);
      }
      await settleAnimations(page);
      await expect(page.locator('.home-intro__note')).toBeHidden();
      await expect(page.locator('.ph-scale-lead-note')).toBeVisible();
      await expect(page.locator('.ph-scale-lead-note')).toContainText('damit dein brot');
      await expect(page.locator('.ph-scale__four')).toHaveCSS('opacity', '1');
      const state = await geometry(page);
      expect(state.lead.top).toBeGreaterThan(state.axis.bottom);
      if (isMobile(testInfo.project.name)) expect(state.loaf.bottom).toBeLessThan(state.lead.top);
      if (!isMobile(testInfo.project.name)) {
        // The first screen shows wordmark, scale and loaf only: lead and note start below it.
        const viewport = page.viewportSize()!;
        expect(state.lead.top).toBeGreaterThanOrEqual(viewport.height);
        expect(state.axis.bottom).toBeLessThan(viewport.height);
        expect(state.loaf.bottom).toBeLessThan(viewport.height);
      }
    },
  );

  ideasTest(
    'the lead is there from the start; scale and notes follow, at once under reduced motion',
    async ({ page }, testInfo) => {
      await page.goto(`${HOME}?idee=1a`);
      await expect(page.locator('.home-intro__lead')).toHaveCSS('opacity', '1');
      const delays = await page.evaluate(() =>
        ['.ph-scale', '.home-intro .dimension-line', '.home-intro__note'].map(
          (selector) =>
            document.querySelector(selector)!.getAnimations()[0]?.effect?.getComputedTiming().delay,
        ),
      );
      expect(delays).toEqual(isReduced(testInfo.project.name) ? [0, 0, 0] : [1000, 1000, 1400]);
      await settleAnimations(page);
      await expect(page.locator('.ph-scale')).toHaveCSS('opacity', '1');
    },
  );
});

ideasTest.describe('I-02 Die Zeile geht auf', () => {
  const ROW = '.recipe-list__item:nth-child(3) .recipe-row';
  const RECIPE = /\/rezepte\/br-03-roggenmischbrot\/$/;

  interface Trace {
    rules: number;
    ruleShift: number[];
    wipeSeen: boolean;
    ownWipeSeen: boolean;
    runs: string[];
  }

  /** Records, frame by frame, what the page change shows; survives the client-side swap. */
  async function openListAndRecord(page: Page, query: string) {
    await page.goto(`${HOME}${query}`);
    await page.evaluate(() => document.fonts.ready);
    await page
      .locator(ROW)
      .evaluate((row) => row.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await waitForScrollEnd(page);
    await page.evaluate(() => {
      const trace = { rules: 0, ruleShift: [0, 0], wipeSeen: false, ownWipeSeen: false, runs: [] };
      const state = window as unknown as { __trace: Trace; __marker: number };
      state.__trace = trace as Trace;
      state.__marker = 1;
      const tick = () => {
        const rules = [...document.querySelectorAll('.idea2-rule')];
        trace.rules = Math.max(trace.rules, rules.length);
        rules.forEach((rule, index) => {
          const y = new DOMMatrixReadOnly(getComputedStyle(rule).transform).f;
          if (Math.abs(y) > Math.abs(trace.ruleShift[index])) trace.ruleShift[index] = y;
        });
        document.querySelectorAll('.page-wipe').forEach((panel) => {
          if (getComputedStyle(panel).visibility !== 'visible') return;
          if (panel.classList.contains('idea2-wipe')) trace.ownWipeSeen = true;
          else trace.wipeSeen = true;
        });
        const run = document.documentElement.getAttribute('data-idea2');
        if (run && !(trace.runs as string[]).includes(run)) (trace.runs as string[]).push(run);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  const trace = (page: Page) =>
    page.evaluate(() => (window as unknown as { __trace: Trace }).__trace);
  const sameDocument = (page: Page) =>
    page.evaluate(() => (window as unknown as { __marker?: number }).__marker === 1);
  /** The page change is over: nothing of it is left on the page. */
  async function expectClean(page: Page) {
    await expect(page.locator('.idea2-rule')).toHaveCount(0);
    await expect(page.locator('html')).not.toHaveAttribute('data-idea2');
    await expect(page.locator('html')).not.toHaveClass(/wipe-hold/);
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            [...document.querySelectorAll('.page-wipe')].filter(
              (panel) => getComputedStyle(panel).visibility === 'visible',
            ).length,
        ),
      )
      .toBe(0);
  }

  ideasTest(
    'off by default: a row click is the blue wipe, no rule moves',
    async ({ page }, testInfo) => {
      ideasTest.skip(isReduced(testInfo.project.name));
      await openListAndRecord(page, '');
      await page.locator(ROW).click();
      await page.waitForURL(RECIPE);
      await expectClean(page);
      const seen = await trace(page);
      expect(seen.rules).toBe(0);
      expect(seen.wipeSeen).toBe(true);
      expect(seen.ownWipeSeen).toBe(false);
    },
  );

  ideasTest(
    'a: the two rules part by 8px, then the blue starts from the row',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isBuilt(2, 'a') || isReduced(testInfo.project.name));
      await openListAndRecord(page, '?idee=2a');
      await page.locator(ROW).click();
      await page.waitForURL(RECIPE);
      await expectClean(page);
      expect(await sameDocument(page)).toBe(true);
      const seen = await trace(page);
      expect(seen.rules).toBe(2);
      expect(seen.ruleShift).toEqual([-8, 8]);
      expect(seen.ownWipeSeen).toBe(true);
      expect(seen.wipeSeen).toBe(false);
      await expect(page.locator('h1')).toBeVisible();
    },
  );

  ideasTest('a: every other page change keeps the blue wipe', async ({ page }, testInfo) => {
    ideasTest.skip(!isBuilt(2, 'a') || isReduced(testInfo.project.name));
    await openListAndRecord(page, '?idee=2a');
    await page.locator('.home-starter__button').click();
    await page.waitForURL(/\/starter\/$/);
    await expectClean(page);
    const seen = await trace(page);
    expect(seen.rules).toBe(0);
    expect(seen.wipeSeen).toBe(true);
    expect(seen.ownWipeSeen).toBe(false);
  });

  ideasTest(
    'b: the row opens without blue, the name travels, back closes on the same row',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isBuilt(2, 'b') || isReduced(testInfo.project.name));
      await openListAndRecord(page, '?idee=2b');
      const scrollBefore = await page.evaluate(() => window.scrollY);
      const viewport = page.viewportSize()!;
      const rowBox = (await page.locator(ROW).locator('xpath=..').boundingBox())!;
      await page.locator(ROW).click();
      await page.waitForURL(RECIPE);
      await expectClean(page);
      expect(await sameDocument(page)).toBe(true);
      let seen = await trace(page);
      expect(seen.rules).toBe(2);
      // The rules travel to the upper and the lower edge of the screen (phones:
      // the row may have unfolded its photo since it was measured).
      expect(seen.ruleShift[0]).toBeLessThanOrEqual(-rowBox.y);
      const toLowerEdge = viewport.height - rowBox.y - rowBox.height - 4;
      expect(seen.ruleShift[1]).toBeGreaterThanOrEqual(
        isMobile(testInfo.project.name) ? 1 : toLowerEdge,
      );
      expect(seen.wipeSeen || seen.ownWipeSeen).toBe(false);
      expect(seen.runs).toEqual(['open']);
      // The title is the element that travelled: it does not sweep in again.
      await expect(page.locator('.page-hero__name')).toHaveAttribute('data-reveal-done', '');
      await expect(page.locator('.page-hero__name')).toBeVisible();

      await page.goBack();
      await page.waitForURL((url) => url.pathname === HOME);
      await expect.poll(async () => (await trace(page)).runs).toEqual(['open', 'close']);
      await expectClean(page);
      seen = await trace(page);
      expect(seen.wipeSeen || seen.ownWipeSeen).toBe(false);
      // The list stands on the row one left, and nothing of the opening is left on it.
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scrollBefore);
      await expect
        .poll(() =>
          page.evaluate(
            () =>
              document.querySelectorAll(
                '[style*="translateY"], [style*="view-transition-name"], [style*="transparent"], .idea2-chosen, .idea2-still, .idea2-rule',
              ).length,
          ),
        )
        .toBe(0);
    },
  );

  ideasTest('b: other page changes keep the blue wipe', async ({ page }, testInfo) => {
    ideasTest.skip(!isBuilt(2, 'b') || isReduced(testInfo.project.name));
    await openListAndRecord(page, '?idee=2b');
    await page.locator('.home-starter__button').click();
    await page.waitForURL(/\/starter\/$/);
    await expectClean(page);
    const seen = await trace(page);
    expect(seen.rules).toBe(0);
    expect(seen.wipeSeen).toBe(true);
    expect(seen.runs).toEqual([]);
  });

  ideasTest(
    'b on phones: the list comes back as it was left, no row jumps on the way',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isBuilt(2, 'b') || testInfo.project.name !== 'mobile');
      await page.goto(`${HOME}?idee=2b`);
      await page.evaluate(() => document.fonts.ready);
      await page
        .locator('[data-recipe-list]')
        .evaluate((list) => list.scrollIntoView({ block: 'start', behavior: 'instant' }));
      await expect(page.locator('[data-recipe-row][data-active]')).toHaveCount(1);
      await settleAnimations(page);

      /** Scroll position, place of every row, and the row that shows its photo. */
      const listState = () =>
        page.evaluate(() => ({
          scroll: Math.round(window.scrollY),
          tops: [...document.querySelectorAll('[data-recipe-row]')].map((row) =>
            Math.round(row.getBoundingClientRect().top),
          ),
          photos: [...document.querySelectorAll<HTMLElement>('[data-recipe-row]')].map(
            (row) => row.querySelector<HTMLElement>('.recipe-row__photo')!.offsetHeight > 0,
          ),
        }));
      const left = await listState();
      expect(left.photos.filter(Boolean)).toHaveLength(1);

      await page.locator(ROW).tap();
      await page.waitForURL(RECIPE);
      await expectClean(page);
      // Watch the list from the first frame of the way back: no second photo may open.
      await page.evaluate(() => {
        const seen = { mostPhotos: 0 };
        (window as unknown as { __photos: typeof seen }).__photos = seen;
        const watch = () => {
          const open = [...document.querySelectorAll<HTMLElement>('.recipe-row__photo')].filter(
            (photo) => photo.offsetHeight > 0,
          ).length;
          seen.mostPhotos = Math.max(seen.mostPhotos, open);
          requestAnimationFrame(watch);
        };
        requestAnimationFrame(watch);
      });
      await page.goBack();
      await page.waitForURL((url) => url.pathname === HOME);
      await expect(page.locator('.idea2-rule')).toHaveCount(1 + 1);
      await expect(page.locator('.idea2-rule')).toHaveCount(0);
      await expect(page.locator('.idea2-still, .idea2-active, .idea2-chosen')).toHaveCount(0);
      const mostPhotos = await page.evaluate(
        () => (window as unknown as { __photos: { mostPhotos: number } }).__photos.mostPhotos,
      );
      expect(mostPhotos).toBe(1);
      await expect.poll(listState).toEqual(left);
      await expect(page.locator('[data-recipe-row][data-active]')).toHaveCount(1);
    },
  );

  for (const version of ['a', 'b']) {
    ideasTest(`${version}: reduced motion changes the page at once`, async ({ page }, testInfo) => {
      ideasTest.skip(!isBuilt(2, version) || !isReduced(testInfo.project.name));
      await openListAndRecord(page, `?idee=2${version}`);
      await page.locator(ROW).click();
      await page.waitForURL(RECIPE);
      await expectClean(page);
      const seen = await trace(page);
      expect(seen).toMatchObject({ rules: 0, wipeSeen: false, ownWipeSeen: false, runs: [] });
      await expect(page.locator('.page-hero__name')).toBeVisible();
    });
  }
});

ideasTest.describe('I-06 Mehlmatrix', () => {
  const SECTION = '#mehl-uebersicht';
  const MATRIX = `${SECTION} .flour-matrix`;

  async function openSheet(page: Page, query: string) {
    await page.goto(`${HOME}${query}`);
    await page.evaluate(() => document.fonts.ready);
    await page.locator(`${SECTION} summary`).click();
    await expect(page.locator(`${SECTION} .menu-cards`)).toBeVisible();
  }

  /** Filled cells per row label: "dot" or "ring", by column. */
  const cells = (page: Page) =>
    page.locator(`${MATRIX} tbody tr`).evaluateAll((rows) =>
      Object.fromEntries(
        rows.map((row) => [
          row.querySelector('th')!.textContent!.trim(),
          [...row.querySelectorAll('td')].map((cell) => {
            const dot = cell.querySelector('.flour-matrix__dot');
            if (!dot) return '';
            return dot.classList.contains('flour-matrix__dot--one-of') ? 'ring' : 'dot';
          }),
        ]),
      ),
    );

  ideasTest('off by default: the matrix is not shown', async ({ page }) => {
    ideasTest.skip(!isBuilt(6, 'a'), 'not built yet');
    await openSheet(page, '');
    await expect(page.locator(MATRIX)).toBeHidden();
  });

  ideasTest(
    'a: a real table, dots from the ingredients, heads lead to the recipes',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isBuilt(6, 'a'), 'not built yet');
      await openSheet(page, '?idee=6a');
      const matrix = page.locator(MATRIX);
      await expect(matrix).toBeVisible();
      await expect(matrix.locator('.flour-matrix__legend')).toBeHidden();

      const heads = matrix.locator('thead th a');
      await expect(heads).toHaveCount(7);
      await expect(matrix.locator('thead th[scope="col"]')).toHaveCount(8);
      await expect(matrix.locator('tbody th[scope="row"]')).toHaveCount(7);
      // Phones show "01" to "07"; the code stays in the accessible name.
      await expect(heads.first().locator('.flour-matrix__prefix')).toBeVisible({
        visible: !isMobile(testInfo.project.name),
      });
      await expect(heads.first()).toHaveAttribute('href', `${HOME}rezepte/br-01-weizenbrot/`);

      // The unpublished baguette (BR-08) has no column; the pattern follows the recipes.
      expect(await cells(page)).toEqual({
        T55: ['dot', 'ring', 'ring', '', 'ring', 'dot', 'dot'],
        T65: ['dot', 'ring', 'ring', 'dot', 'ring', '', ''],
        '550 S-Fit': ['dot', 'ring', 'ring', '', 'ring', '', ''],
        '1050': ['dot', 'dot', 'dot', '', '', '', ''],
        Weizenvollkorn: ['', 'dot', '', 'dot', 'dot', '', ''],
        Dinkelvollkorn: ['', 'dot', '', '', 'dot', '', ''],
        Roggenvollkorn: ['', '', 'dot', '', '', '', ''],
      });

      // Every dot 8px, ink, with a hidden text; no blue in the table.
      const dots = await matrix.locator('.flour-matrix__dot').evaluateAll((all) =>
        all.map((dot) => {
          const style = getComputedStyle(dot);
          return `${style.width} ${style.height} ${style.backgroundColor} ${dot.textContent!.trim()}`;
        }),
      );
      expect(new Set(dots)).toEqual(
        new Set(['8px 8px rgb(17, 17, 17) enthalten', '8px 8px rgb(17, 17, 17) eins von diesen']),
      );
      const colours = await matrix
        .locator('*')
        .evaluateAll((all) => [...new Set(all.map((element) => getComputedStyle(element).color))]);
      expect(colours).toEqual(['rgb(17, 17, 17)']);

      // The table fits the sheet.
      const fits = await matrix.evaluate(
        (element) => element.scrollWidth <= element.clientWidth + 1,
      );
      expect(fits).toBe(true);
      if (isMobile(testInfo.project.name)) {
        const widths = await matrix
          .locator('thead th')
          .evaluateAll((all) => all.map((cell) => Math.round(cell.getBoundingClientRect().width)));
        // The sheet is narrower than 110 + 7 × 34: the seven columns share the rest.
        expect(widths[0]).toBe(110);
        expect(new Set(widths.slice(1)).size).toBe(1);
        expect(widths[1]).toBeGreaterThanOrEqual(28);
        expect(widths[1]).toBeLessThanOrEqual(34);
      }

      const results = await new AxeBuilder({ page }).include(MATRIX).withTags(AA_TAGS).analyze();
      expect(results.violations).toEqual([]);

      await heads.nth(1).click();
      await page.waitForURL((url) => url.pathname.endsWith('/rezepte/br-02-vollkornbrot/'));
    },
  );

  ideasTest('b: the area is the share, a ring means one of these', async ({ page }) => {
    ideasTest.skip(!isBuilt(6, 'b'), 'not built yet');
    await openSheet(page, '?idee=6b');
    const matrix = page.locator(MATRIX);
    await expect(matrix.locator('.flour-matrix__legend')).toBeVisible();
    await expect(matrix.locator('.flour-matrix__legend')).toContainText('platzhalter');

    const dot = (row: number, column: number) =>
      matrix
        .locator('tbody tr')
        .nth(row)
        .locator('td')
        .nth(column)
        .locator('.flour-matrix__dot')
        .evaluate((element) => {
          const style = getComputedStyle(element);
          return {
            size: parseFloat(style.width),
            filled: style.backgroundColor === 'rgb(17, 17, 17)',
            ring: style.borderTopWidth,
          };
        });

    // BR-06 is all T55: the full dot. BR-04 has 100 g of 575 g whole wheat.
    expect(await dot(0, 5)).toEqual({ size: 22, filled: true, ring: '0px' });
    const small = await dot(4, 3);
    expect(small.size).toBeCloseTo(22 * Math.sqrt(100 / 575), 1);
    // BR-03: 460 g of 575 g is "T65/T55/550 S-Fit": a hollow ring.
    const ring = await dot(0, 2);
    expect(ring.filled).toBe(false);
    expect(ring.ring).toBe('1px');
    expect(ring.size).toBeCloseTo(22 * Math.sqrt(460 / 575), 1);
  });
});

ideasTest.describe('I-04 Explosionszeichnung des Laibs', () => {
  const TOPIC = '.home-lessons__topic:has(.exploded-loaf)';
  const NUMBERED = [
    [1, 'Der Schnitt saß zu weit an der Seite.'],
    [2, 'Wie viel soll das Brot im Ofen noch aufgehen?'],
    [3, 'Die Krume ist feucht und klebrig, obwohl die Kruste perfekt aussieht.'],
    [4, 'Woran erkenne ich, dass das Brot fertig ist?'],
  ] as const;

  async function openTopic(page: Page, query: string) {
    await page.goto(`${HOME}${query}`);
    await page.evaluate(() => document.fonts.ready);
    await page.locator(`${TOPIC} h3`).scrollIntoViewIfNeeded();
  }

  /** Corner frame of a summary: "none" unless the idea (or focus) draws it. */
  const frameOf = (page: Page, part: number) =>
    page
      .locator(`.faq-item__summary:has(#laib-teil-${part})`)
      .evaluate((summary) => getComputedStyle(summary, '::after').content);

  ideasTest('off by default: no drawing, no numbers', async ({ page }) => {
    ideasTest.skip(!isBuilt(4, 'a'), 'not built yet');
    await openTopic(page, '');
    await expect(page.locator('.exploded-loaf')).toHaveCount(2);
    for (const drawing of await page.locator('.exploded-loaf').all()) {
      await expect(drawing).toBeHidden();
    }
    await expect(page.locator('.loaf-part-number')).toHaveCount(4);
    await expect(page.locator('.loaf-part-number').first()).toBeHidden();
    const topicDisplay = await page
      .locator(TOPIC)
      .evaluate((topic) => getComputedStyle(topic).display);
    expect(topicDisplay).toBe('block');
  });

  ideasTest(
    'a: line drawing with four numbers, the questions carry them',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isBuilt(4, 'a'), 'not built yet');
      await openTopic(page, '?idee=4a');
      const drawing = page.locator('.exploded-loaf--a');
      await expect(drawing).toBeVisible();
      await expect(page.locator('.exploded-loaf--b')).toBeHidden();
      expect((await drawing.boundingBox())!.width).toBe(220);
      await expect(drawing.locator('.exploded-loaf__number')).toHaveCount(4);
      await expect(drawing.locator('a')).toHaveCount(0);
      // Four parts on one centre line, no dot fill, no blue.
      await expect(drawing.locator('svg .drawing__edge')).toHaveCount(4);
      await expect(drawing.locator('svg .drawing__axis')).toHaveCount(1);
      await expect(drawing.locator('svg .drawing__dots')).toHaveCount(0);
      const strokes = await drawing
        .locator('svg *')
        .evaluateAll((all) => [...new Set(all.map((element) => getComputedStyle(element).stroke))]);
      expect(strokes.every((stroke) => stroke === 'none' || stroke === 'rgb(17, 17, 17)')).toBe(
        true,
      );

      for (const [number, question] of NUMBERED) {
        const summary = page.locator(`.faq-item__summary:has(#laib-teil-${number})`);
        await expect(summary.locator('.loaf-part-number')).toHaveText(String(number));
        await expect(summary.locator('.loaf-part-number')).toBeVisible();
        await expect(summary.locator('.faq-item__question')).toHaveText(question);
      }

      // Wide: right of the group heading. Phones: between heading and first question.
      const heading = (await page.locator(`${TOPIC} h3`).boundingBox())!;
      const box = (await drawing.boundingBox())!;
      const firstQuestion = (await page.locator(`${TOPIC} .faq-item`).first().boundingBox())!;
      expect(box.y + box.height).toBeLessThanOrEqual(firstQuestion.y);
      if (isMobile(testInfo.project.name)) {
        expect(box.y).toBeGreaterThanOrEqual(heading.y + heading.height);
      } else {
        expect(box.x).toBeGreaterThan(heading.x + heading.width);
      }

      const results = await new AxeBuilder({ page }).include(TOPIC).withTags(AA_TAGS).analyze();
      expect(results.violations).toEqual([]);
    },
  );

  ideasTest(
    'b: dot fill, leaders, number and question find each other',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isBuilt(4, 'b'), 'not built yet');
      await openTopic(page, '?idee=4b');
      const drawing = page.locator('.exploded-loaf--b');
      await expect(drawing).toBeVisible();
      await expect(page.locator('.exploded-loaf--a')).toBeHidden();
      expect((await drawing.boundingBox())!.width).toBeLessThanOrEqual(360);
      await expect(drawing.locator('svg .drawing__dots')).toHaveCount(2);
      await expect(drawing.locator('svg line.drawing__thin')).toHaveCount(4);
      const links = drawing.locator('a.exploded-loaf__link');
      await expect(links).toHaveCount(4);
      await expect(links.nth(2)).toHaveAttribute('href', '#laib-teil-3');
      await expect(links.nth(2)).toHaveText(/3\s*krume/);
      // The four words are new: marked as placeholders at the drawing, clear of the questions.
      const note = drawing.locator('.drawing-note');
      await expect(note).toHaveText('platzhalter: ohr, kruste, krume, boden');
      await expect(note).toHaveCSS('font-size', '10px');
      const noteBox = (await note.boundingBox())!;
      const firstItem = (await page.locator(`${TOPIC} .faq-item`).first().boundingBox())!;
      expect(noteBox.y + noteBox.height).toBeLessThanOrEqual(firstItem.y + 1);

      for (const [number] of NUMBERED) expect(await frameOf(page, number)).toBe('none');

      if (!isMobile(testInfo.project.name)) {
        // Pointing at a number frames its question, and only that one.
        await links.nth(1).hover();
        expect(await frameOf(page, 2)).toBe('""');
        expect(await frameOf(page, 3)).toBe('none');
        // Pointing at a question fills its number.
        await page.locator('.faq-item__summary:has(#laib-teil-4)').hover();
        await expect(links.nth(3)).toHaveCSS('background-color', 'rgb(17, 17, 17)');
        await expect(links.nth(0)).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
        expect(await frameOf(page, 2)).toBe('none');
      }

      // The keyboard does the same, and Enter jumps to the question.
      await links.nth(0).focus();
      await page.keyboard.press('Tab');
      await expect(links.nth(1)).toBeFocused();
      expect(await frameOf(page, 2)).toBe('""');
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(/#laib-teil-2$/);
      await waitForScrollEnd(page);
      await expect(page.locator('#laib-teil-2')).toBeInViewport();
      await page.mouse.move(0, 0);
      expect(await frameOf(page, 2)).toBe('""');
      expect(await frameOf(page, 1)).toBe('none');

      const results = await new AxeBuilder({ page }).include(TOPIC).withTags(AA_TAGS).analyze();
      expect(results.violations).toEqual([]);
    },
  );
});

ideasTest.describe('I-07 Soll und Ist (404)', () => {
  const NOT_FOUND = `${HOME}404.html`;
  const OUTLINE = '.target-loaf';
  const LOAF = '.not-found__loaf';

  async function openNotFound(page: Page, query: string) {
    await page.goto(`${NOT_FOUND}${query}`);
    await page.evaluate(() => document.fonts.ready);
  }

  ideasTest('off by default: no outline, no list', async ({ page }) => {
    ideasTest.skip(!isBuilt(7, 'a'), 'not built yet');
    await openNotFound(page, '');
    await expect(page.locator(OUTLINE)).toBeHidden();
    await expect(page.locator('.failed-questions')).toBeHidden();
  });

  ideasTest('a: dashed outline of the risen loaf over the flat one', async ({ page }, testInfo) => {
    ideasTest.skip(!isBuilt(7, 'a'), 'not built yet');
    await openNotFound(page, '?idee=7a');
    const outline = page.locator(OUTLINE);
    await expect(outline).toBeVisible();
    await expect(page.locator('.failed-questions')).toBeHidden();
    await expect(outline).toHaveAttribute('aria-hidden', 'true');

    // 1px ink, dashed, no fill, no blue.
    const path = outline.locator('path');
    await expect(path).toHaveCSS('stroke', 'rgb(17, 17, 17)');
    await expect(path).toHaveCSS('stroke-width', '1px');
    await expect(path).toHaveCSS('stroke-dasharray', '6px, 4px');
    await expect(path).toHaveCSS('fill', 'none');
    await expect(outline.locator('.target-loaf__word')).toHaveText(['soll', 'ist']);
    await expect(outline.locator('.target-loaf__word').first()).toHaveCSS('font-size', '10px');
    // Both words are new: marked as placeholders at the drawing, above the footer.
    const note = outline.locator('.drawing-note');
    await expect(note).toHaveText('platzhalter: soll, ist');
    await expect(note).toBeVisible();
    const noteBox = (await note.boundingBox())!;
    const footerBox = (await page.locator('footer').first().boundingBox())!;
    expect(noteBox.y + noteBox.height).toBeLessThanOrEqual(footerBox.y);

    // As wide as the flat loaf, as high as the loaf of the home page (unsquashed
    // frame 900:581), standing on the same base.
    const box = (await outline.boundingBox())!;
    const flat = (await page.locator(LOAF).boundingBox())!;
    expect(Math.abs(box.width - flat.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(box.x - flat.x)).toBeLessThanOrEqual(1);
    expect(box.height / box.width).toBeCloseTo(581 / 900, 2);
    expect(Math.abs(box.y + box.height - (flat.y + flat.height))).toBeLessThanOrEqual(1);
    expect(flat.height / box.height).toBeCloseTo(0.45, 1);

    // The outline does not cover the text, and the button stays on the first screen.
    const button = (await page.locator('.not-found__text a').first().boundingBox())!;
    const viewport = page.viewportSize()!;
    expect(button.y + button.height).toBeLessThanOrEqual(viewport.height);
    if (isMobile(testInfo.project.name)) {
      expect(box.y).toBeGreaterThanOrEqual(button.y + button.height);
    } else {
      // Right edge of the title's text (the heading box is wider than its lines).
      const titleRight = await page.locator('.not-found__title').evaluate((title) => {
        const range = document.createRange();
        range.selectNodeContents(title);
        return range.getBoundingClientRect().right;
      });
      expect(box.x).toBeGreaterThan(titleRight);
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
  });

  ideasTest(
    'b: the "ging schief" questions lead home and open their answer',
    async ({ page }, testInfo) => {
      ideasTest.skip(!isBuilt(7, 'b'), 'not built yet');
      await openNotFound(page, '?idee=7b');
      await expect(page.locator(OUTLINE)).toBeVisible();
      const list = page.locator('.failed-questions');
      await expect(list).toBeVisible();
      await expect(list.locator('.failed-questions__title')).toHaveText('ging schief');
      const links = list.locator('a');
      await expect(links).toHaveText([
        'Da steht Flüssigkeit auf meinem Starter. Ist der kaputt?',
        'Der Teig klebt am Gärkorb fest.',
        'Welcher Fehler ist mir am häufigsten passiert?',
        'Mein Brot geht im Ofen kaum auf.',
        'Die Krume ist feucht und klebrig, obwohl die Kruste perfekt aussieht.',
        'Der Schnitt saß zu weit an der Seite.',
      ]);
      const colours = await list
        .locator('*')
        .evaluateAll((all) => [...new Set(all.map((element) => getComputedStyle(element).color))]);
      expect(colours).toEqual(['rgb(17, 17, 17)']);
      // Wide screens: the whole drawing, with its note, stays on the first screen.
      const noteBox = (await page.locator(`${OUTLINE} .drawing-note`).boundingBox())!;
      if (!isMobile(testInfo.project.name)) {
        expect(noteBox.y + noteBox.height).toBeLessThanOrEqual(page.viewportSize()!.height);
      }
      const flat = (await page.locator(LOAF).boundingBox())!;
      const outlineBox = (await page.locator(OUTLINE).boundingBox())!;
      expect(
        Math.abs(outlineBox.y + outlineBox.height - (flat.y + flat.height)),
      ).toBeLessThanOrEqual(1);
      // The list keeps clear of the loaf.
      const listBox = (await list.boundingBox())!;
      const loafBox = (await page.locator(OUTLINE).boundingBox())!;
      const apart =
        listBox.x + listBox.width <= loafBox.x || listBox.y + listBox.height <= loafBox.y + 1;
      expect(apart).toBe(true);

      const results = await new AxeBuilder({ page })
        .include('.not-found')
        .withTags(AA_TAGS)
        .analyze();
      expect(results.violations).toEqual([]);

      await links.nth(1).click();
      await page.waitForURL((url) => url.pathname === HOME && url.searchParams.has('frage'));
      const opened = page.locator('.home-lessons .faq-item[open]');
      await expect(opened).toHaveCount(1);
      await expect(opened.locator('.faq-item__question')).toHaveText(
        'Der Teig klebt am Gärkorb fest.',
      );
      await waitForScrollEnd(page);
      await expect(opened.locator('.faq-item__summary')).toBeInViewport();
    },
  );

  ideasTest('b: without the idea a ?frage= link opens nothing', async ({ page }) => {
    ideasTest.skip(!isBuilt(7, 'b'), 'not built yet');
    await page.goto(`${HOME}?frage=3`);
    await expect(page.locator('.home-lessons')).toBeAttached();
    await expect(page.locator('.home-lessons .faq-item[open]')).toHaveCount(0);
  });
});

ideasTest.describe('I-05 Equipment-Blatt', () => {
  const ITEM = '.home-lessons .faq-item:has([data-equipment-sheet])';
  const ACCENT = 'rgb(26, 53, 196)';
  const INK = 'rgb(17, 17, 17)';

  async function openAnswer(page: Page, query: string) {
    await page.goto(`${HOME}${query}`);
    await page.evaluate(() => document.fonts.ready);
    await page.locator(`${ITEM} summary`).click();
    await expect(page.locator(`${ITEM} .faq-item__answer`)).toBeVisible();
  }

  const strokes = (page: Page, scope: string) =>
    page
      .locator(`${scope} svg :is(path, ellipse, rect)`)
      .evaluateAll((all) => [...new Set(all.map((element) => getComputedStyle(element).stroke))]);

  ideasTest('off by default: only this one answer carries the hooks, hidden', async ({ page }) => {
    ideasTest.skip(!isBuilt(5, 'a'), 'not built yet');
    await openAnswer(page, '');
    await expect(page.locator('[data-equipment-sheet]')).toHaveCount(1);
    await expect(page.locator(`${ITEM} .faq-item__question`)).toHaveText(
      'Was brauche ich am Anfang?',
    );
    await expect(page.locator('[data-equipment-sheet]')).toBeHidden();
    for (const drawing of await page.locator('[data-equipment-inline]').all()) {
      await expect(drawing).toBeHidden();
    }
  });

  ideasTest('a: small drawings under the subheadings, no measure, no blue', async ({ page }) => {
    ideasTest.skip(!isBuilt(5, 'a'), 'not built yet');
    await openAnswer(page, '?idee=5a');
    await expect(page.locator('[data-equipment-sheet]')).toBeHidden();
    const rows = page.locator(`${ITEM} [data-equipment-inline]`);
    await expect(rows).toHaveCount(2);
    // Each row follows its subheading directly.
    const before = await rows.evaluateAll((all) =>
      all.map((row) => row.previousElementSibling?.textContent?.trim()),
    );
    expect(before).toEqual(['Topf', 'Für den Anfang']);
    await expect(rows.nth(0).locator('svg')).toHaveCount(1);
    await expect(rows.nth(1).locator('svg')).toHaveCount(2);
    for (const figure of await rows.locator('svg').all()) {
      await expect(figure).toBeVisible();
      expect(Math.round((await figure.boundingBox())!.height)).toBe(96);
    }
    await expect(rows.locator('.equipment-figure__measure')).toHaveCount(0);
    expect(await strokes(page, `${ITEM} [data-equipment-inline]`)).toEqual([INK]);
    // The text of the answer is all still there.
    await expect(page.locator(`${ITEM} .faq-item__answer h4`)).toHaveText([
      'Gläser',
      'Topf',
      'Rühren und Kneten',
      'Für den Anfang',
    ]);
  });

  ideasTest('b: a paper sheet with four drawings on one base line', async ({ page }, testInfo) => {
    ideasTest.skip(!isBuilt(5, 'b'), 'not built yet');
    await openAnswer(page, '?idee=5b');
    for (const drawing of await page.locator('[data-equipment-inline]').all()) {
      await expect(drawing).toBeHidden();
    }
    const sheet = page.locator(`${ITEM} [data-equipment-sheet]`);
    await expect(sheet).toBeVisible();
    await expect(sheet).toHaveCSS('background-color', 'rgb(236, 234, 228)');
    await expect(sheet).toHaveCSS('box-shadow', 'none');
    await expect(sheet.locator('.equipment-sheet__name')).toHaveText([
      'Gärkorb rund',
      'Gärkorb oval',
      'Topf',
      'Klinge',
    ]);
    // The kinds of view are new words: marked as placeholders on the sheet.
    await expect(sheet.locator('.drawing-note')).toHaveText(
      'platzhalter: ansicht, draufsicht, schnitt',
    );
    await expect(sheet.locator('.drawing-note')).toHaveCSS('font-size', '10px');
    // Measures only where the parts lists name one; the blade has no angle.
    await expect(sheet.locator('.equipment-figure__measure')).toHaveText(['ø 22 cm', '25 × 15 cm']);
    await expect(sheet.locator('.equipment-figure__measure').nth(1)).toHaveCSS('color', INK);
    // Blue is the one measure line of the round basket, nothing else.
    await expect(sheet.locator('.drawing__measure')).toHaveCount(2);
    await expect(sheet.locator('li').first().locator('.drawing__measure')).toHaveCount(2);
    expect((await strokes(page, `${ITEM} [data-equipment-sheet]`)).sort()).toEqual(
      [INK, ACCENT].sort(),
    );
    const colours = await sheet
      .locator('span')
      .evaluateAll((all) => [...new Set(all.map((element) => getComputedStyle(element).color))]);
    expect(colours).toEqual([INK]);
    // The oval basket shows at most four dashed rings; the loaf in the pot is dashed.
    await expect(sheet.locator('li').nth(1).locator('.drawing__hidden')).toHaveCount(3);
    await expect(sheet.locator('li').nth(2).locator('.drawing__hidden')).toHaveCount(1);
    // The blade: a notched razor blade with its slot on a slim handle.
    await expect(sheet.locator('li').nth(3).locator('rect.drawing__thin')).toHaveCount(1);

    const sheetBox = (await sheet.boundingBox())!;
    const answerBox = (await page.locator(`${ITEM} .faq-item__answer`).boundingBox())!;
    expect(Math.abs(sheetBox.width - answerBox.width)).toBeLessThanOrEqual(1);
    const figures = await sheet
      .locator('svg')
      .evaluateAll((all) => all.map((svg) => svg.getBoundingClientRect().toJSON()));
    if (isMobile(testInfo.project.name)) {
      // One below the other, in the same rhythm.
      const steps = figures.slice(1).map((box, index) => Math.round(box.y - figures[index].y));
      expect(new Set(steps).size).toBe(1);
    } else {
      // One base line, equal spacing.
      expect(new Set(figures.map((box) => Math.round(box.bottom))).size).toBe(1);
      const steps = figures.slice(1).map((box, index) => Math.round(box.x - figures[index].x));
      expect(Math.max(...steps) - Math.min(...steps)).toBeLessThanOrEqual(1);
    }

    const results = await new AxeBuilder({ page }).include(ITEM).withTags(AA_TAGS).analyze();
    expect(results.violations).toEqual([]);
  });
});
