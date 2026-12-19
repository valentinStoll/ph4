import AxeBuilder from '@axe-core/playwright';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { settleAnimations } from './helpers';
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
