import AxeBuilder from '@axe-core/playwright';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { aesthetikTest } from './aesthetik-fixtures';
import { PROJECT_ROOT, basePath } from '../scripts/serve-dist.mjs';
import { STYLES_A } from '../src/aesthetik/registry-a';
import { STYLES_B } from '../src/aesthetik/registry-b';
import { STYLES_PROBE } from '../src/aesthetik/registry-probe';
import { THEMES } from '../src/aesthetik/themes';
import { isSwitchable } from '../src/aesthetik/types';

// Aesthetics round, agent 20 (docs/aesthetik/koordination.md): the switch
// infrastructure and the gallery. Two builds are involved:
// - dist/ (normal build): must stay as it was before the round. `test` below.
// - dist-aesthetik/ (`npm run build:aesthetik`): the variants. `aesthetikTest` below.
// Since the takeover (2026-12-21) the round is an archive: taken-over versions
// and theme 1 are the site, others no longer work on top (`status`); none of
// them can be switched, and no theme can be switched at all.
const HOME = basePath();
const PROPOSALS = [...STYLES_A, ...STYLES_B];
const SWITCHABLE = [...PROPOSALS, ...STYLES_PROBE];
const AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const DIST = join(PROJECT_ROOT, 'dist');
/**
 * File list of dist/ at the tag `sicherung-vor-aesthetik` (commit d166b68),
 * with the sha256 of every text file (HTML, CSS, JS, XML, TXT; rendered files
 * such as PDFs carry a date and are listed by name only). Refresh only after
 * an intended change of the site, never for a variant:
 * `PH4_AESTHETIK_BASIS=update npx playwright test aesthetik-infra --project=desktop`.
 */
const NORMAL_BUILD_MANIFEST = join(PROJECT_ROOT, 'tests', 'aesthetik-normal-build.json');
const TEXT_FILE = /\.(html|css|js|xml|txt)$/;
/** Anything that only the aesthetics round puts into a page. */
const AESTHETIK_TRACES =
  /data-stil|data-thema|ph4-stil|ph4-thema|ph4Aesthetik|aesthetik-panel|aesthetik-videos|\/aesthetik\//;

const isDesktop = (projectName: string) => projectName === 'desktop';
const switchAttributes = (page: Page) =>
  page.evaluate(() =>
    document.documentElement
      .getAttributeNames()
      .filter((name) => name.startsWith('data-stil') || name === 'data-thema')
      .sort()
      .map((name) => `${name}=${document.documentElement.getAttribute(name)}`),
  );

/**
 * The starter type plate carries the build day, and the ASCII title block
 * after the doctype (N9-12, src/lib/sourceTitleBlock.ts) the build day and
 * the commit; neither must change the hash.
 */
const withoutBuildDay = (text: string) =>
  text
    .replace(
      /<time datetime="\d{4}-\d{2}-\d{2}"( data-type-plate-date[^>]*)>\d{2}\.\d{2}\.\d{4}/g,
      '<time datetime="build-day"$1>build-day',
    )
    .replace(/^(<!DOCTYPE html>)<!--\n\+-[\s\S]*?\n-->/, '$1<!--title-block-->');

function distFiles(): Record<string, string | null> {
  const files: Record<string, string | null> = {};
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.name !== '.DS_Store') {
        files[relative(DIST, path)] = TEXT_FILE.test(entry.name)
          ? createHash('sha256')
              .update(withoutBuildDay(readFileSync(path, 'utf8')))
              .digest('hex')
          : null;
      }
    }
  };
  walk(DIST);
  return Object.fromEntries(Object.entries(files).sort(([a], [b]) => a.localeCompare(b)));
}

test.describe('normal build is untouched by the aesthetics round', () => {
  test('dist/ has the same files and the same HTML, CSS and JS as before the round', async ({}, testInfo) => {
    test.skip(!isDesktop(testInfo.project.name), 'file check, once is enough');
    // The hashes belong to the default site and base (local build) without drafts.
    test.skip(
      Boolean(process.env.PH4_BASE || process.env.PH4_SITE || process.env.PH4_SHOW_UNPUBLISHED),
      'other site, base or drafts',
    );
    const files = distFiles();
    if (process.env.PH4_AESTHETIK_BASIS === 'update') {
      writeFileSync(NORMAL_BUILD_MANIFEST, `${JSON.stringify(files, null, 2)}\n`);
    }
    const expected = JSON.parse(readFileSync(NORMAL_BUILD_MANIFEST, 'utf8')) as typeof files;
    expect(Object.keys(files)).toEqual(Object.keys(expected));
    const changed = Object.keys(expected).filter((path) => expected[path] !== files[path]);
    expect(changed).toEqual([]);
  });

  test('dist/ has no gallery and no trace of a variant in any HTML, CSS or JS file', async ({}, testInfo) => {
    test.skip(!isDesktop(testInfo.project.name), 'file check, once is enough');
    expect(existsSync(join(DIST, 'aesthetik'))).toBe(false);
    expect(existsSync(join(DIST, 'aesthetik-videos'))).toBe(false);
    const withTraces = Object.keys(distFiles()).filter(
      (path) =>
        TEXT_FILE.test(path) && AESTHETIK_TRACES.test(readFileSync(join(DIST, path), 'utf8')),
    );
    expect(withTraces).toEqual([]);
  });

  test('?stil= and ?thema= do nothing, there is no panel and /aesthetik/ is the 404 page', async ({
    page,
  }) => {
    await page.goto(`${HOME}?stil=0a,22a,23b&thema=1`);
    expect(await switchAttributes(page)).toEqual([]);
    await expect(page.locator('[data-aesthetik-panel]')).toHaveCount(0);
    const response = await page.goto(`${HOME}aesthetik/`);
    expect(response?.status()).toBe(404);
  });
});

aesthetikTest.describe('aesthetics build: switch, themes, panel and gallery', () => {
  const built = SWITCHABLE.flatMap((proposal) =>
    proposal.versions
      .filter(isSwitchable)
      .map((version) => ({ number: proposal.number, version: version.id })),
  );
  // The switch probe 0a is always built (src/aesthetik/registry-probe.ts).
  const probe = { number: 0, version: 'a' };

  aesthetikTest('nothing is switched on without ?stil= and ?thema=', async ({ page }) => {
    await page.goto(HOME);
    expect(await switchAttributes(page)).toEqual([]);
    await expect(page.locator('[data-aesthetik-panel]')).toBeVisible();
  });

  aesthetikTest(
    '?stil= switches built versions on and ignores everything else; ?thema= does nothing any more',
    async ({ page }) => {
      expect(THEMES.filter(isSwitchable)).toEqual([]);
      const closed = PROPOSALS.flatMap((proposal) =>
        proposal.versions
          .filter((version) => version.status)
          .map((version) => `${proposal.number}${version.id}`),
      );
      expect(closed.length).toBeGreaterThan(0);
      await page.goto(
        `${HOME}?stil=${probe.number}${probe.version},999a,0z,unsinn,${closed.join(',')}&thema=1`,
      );
      expect(await switchAttributes(page)).toEqual([
        `data-stil=${probe.number}${probe.version}`,
        `data-stil-${probe.number}=${probe.version}`,
      ]);
      await page.goto(`${HOME}?thema=2`);
      expect(await switchAttributes(page)).toEqual([
        `data-stil=${probe.number}${probe.version}`,
        `data-stil-${probe.number}=${probe.version}`,
      ]);
    },
  );

  aesthetikTest(
    'the choice survives a page swap and a reload, empty parameters clear it',
    async ({ page }) => {
      await page.goto(`${HOME}?stil=${probe.number}${probe.version}`);
      await page.evaluate(() => ((window as unknown as { __marker: number }).__marker = 1));
      // Client-side navigation: the swap replaces the attributes of <html>.
      await page.locator('.home-starter__button').click();
      await page.waitForURL(/\/starter\/$/);
      await expect(page.locator('html')).toHaveAttribute(
        `data-stil-${probe.number}`,
        probe.version,
      );
      // Still the same document: the page was swapped, not loaded.
      expect(await page.evaluate(() => (window as unknown as { __marker?: number }).__marker)).toBe(
        1,
      );
      // And back through the history.
      await page.goBack();
      await page.waitForURL((url) => url.pathname === HOME);
      await expect(page.locator('html')).toHaveAttribute(
        `data-stil-${probe.number}`,
        probe.version,
      );
      await page.reload();
      await expect(page.locator('html')).toHaveAttribute(
        `data-stil-${probe.number}`,
        probe.version,
      );
      await page.goto(`${HOME}?stil=&thema=`);
      expect(await switchAttributes(page)).toEqual([]);
    },
  );

  aesthetikTest(
    'the panel lists every entry, works with the keyboard and can be hidden',
    async ({ page }) => {
      await page.goto(HOME);
      const panel = page.locator('[data-aesthetik-panel]');
      await expect(panel.locator('fieldset[data-aesthetik-style]')).toHaveCount(SWITCHABLE.length);
      await expect(panel.locator('fieldset[data-aesthetik-themes] input')).toHaveCount(
        THEMES.length + 1,
      );
      // Open with the keyboard.
      await panel.locator('summary').focus();
      await page.keyboard.press('Enter');
      await expect(panel.locator('details')).toHaveAttribute('open', '');
      // Unbuilt, taken-over and retired versions and themes cannot be chosen.
      for (const proposal of SWITCHABLE) {
        for (const version of proposal.versions.filter((entry) => !isSwitchable(entry))) {
          await expect(
            panel.locator(`input[name="stil-${proposal.number}"][value="${version.id}"]`),
          ).toBeDisabled();
        }
      }
      for (const theme of THEMES) {
        const radio = panel.locator(`input[name="thema"][value="${theme.id}"]`);
        if (isSwitchable(theme)) await expect(radio).toBeEnabled();
        else await expect(radio).toBeDisabled();
      }
      // Switch a built version on with the keyboard.
      const { number, version } = built[0];
      const radio = panel.locator(`input[name="stil-${number}"][value="${version}"]`);
      await radio.focus();
      await page.keyboard.press('Space');
      await expect(page.locator('html')).toHaveAttribute(`data-stil-${number}`, version);
      expect(new URL(page.url()).searchParams.get('stil')).toBe(`${number}${version}`);
      await expect(panel.locator('[data-aesthetik-count]')).toHaveText('1');
      // The panel follows a page swap.
      await page.locator('.home-starter__button').click();
      await page.waitForURL(/\/starter\/$/);
      await expect(
        page.locator(`[data-aesthetik-panel] input[name="stil-${number}"][value="${version}"]`),
      ).toBeChecked();
      await page.locator('[data-aesthetik-panel] [data-aesthetik-clear]').click();
      expect(await switchAttributes(page)).toEqual([]);
      // Hidden for videos, and back.
      await page.goto(`${HOME}?aesthetik-panel=aus`);
      await expect(page.locator('[data-aesthetik-panel]')).toBeHidden();
      await page.goto(HOME);
      await expect(page.locator('[data-aesthetik-panel]')).toBeHidden();
      await page.goto(`${HOME}?aesthetik-panel=an`);
      await expect(page.locator('[data-aesthetik-panel]')).toBeVisible();
    },
  );

  aesthetikTest('the panel opens without animation and passes axe', async ({ page }) => {
    await page.goto(HOME);
    await page.evaluate(() => document.fonts.ready);
    const panel = page.locator('[data-aesthetik-panel]');
    await panel.locator('summary').click();
    await expect(panel.locator('details')).toHaveAttribute('open', '');
    // No transitions or animations: the same with and without reduced motion.
    const moving = await panel.evaluate(
      (element) =>
        element.getAnimations({ subtree: true }).length +
        [element, ...element.querySelectorAll('*')].filter((node) => {
          const style = getComputedStyle(node);
          return (
            // Reduced motion sets every duration to 0.01 ms site-wide (base.css).
            style.transitionDuration.split(',').some((value) => parseFloat(value) > 0.001) ||
            style.animationName !== 'none'
          );
        }).length,
    );
    expect(moving).toBe(0);
    const { violations } = await new AxeBuilder({ page })
      .include('[data-aesthetik-panel]')
      .withTags(AA_TAGS)
      .analyze();
    expect(violations).toEqual([]);
  });

  aesthetikTest(
    'the gallery shows the direction, the three themes and every proposal with its slots',
    async ({ page }) => {
      const response = await page.goto(`${HOME}aesthetik/`);
      expect(response?.status()).toBe(200);
      await expect(page.locator('.aesthetik-gallery__direction p')).toHaveCount(3);
      await expect(page.locator('[data-theme]')).toHaveCount(THEMES.length);
      for (const theme of THEMES) {
        const entry = page.locator(`[data-theme="${theme.id}"]`);
        await expect(entry.locator('h3')).toHaveText(theme.title);
        await expect(entry.locator('.aesthetik-gallery__video')).toHaveCount(2);
        if (theme.status) {
          await expect(entry.locator('.aesthetik-gallery__status-tag')).toHaveText(theme.status);
        }
        const link = entry.locator('a.aesthetik-gallery__try');
        if (isSwitchable(theme)) {
          await expect(link).toHaveAttribute('href', new RegExp(`\\?thema=${theme.id}`));
        } else await expect(link).toHaveCount(0);
      }
      await expect(page.locator('[data-proposal]')).toHaveCount(PROPOSALS.length);
      // The switch probe is a tool, not a proposal.
      await expect(page.locator('[data-proposal="0"]')).toHaveCount(0);
      for (const proposal of PROPOSALS) {
        const entry = page.locator(`[data-proposal="${proposal.number}"]`);
        await expect(entry.locator('h3')).toHaveText(proposal.title);
        await expect(entry.locator('.aesthetik-gallery__summary')).toHaveText(proposal.summary);
        for (const version of proposal.versions) {
          const row = entry.locator(`[data-version="${proposal.number}${version.id}"]`);
          await expect(row.locator('.aesthetik-gallery__video')).toHaveCount(2);
          if (version.status) {
            await expect(row.locator('.aesthetik-gallery__status-tag')).toHaveText(version.status);
          }
          const link = row.locator('a.aesthetik-gallery__try');
          if (isSwitchable(version)) {
            await expect(link).toHaveAttribute(
              'href',
              new RegExp(`\\?stil=${proposal.number}${version.id}`),
            );
          } else await expect(link).toHaveCount(0);
        }
      }
      const { violations } = await new AxeBuilder({ page }).withTags(AA_TAGS).analyze();
      expect(violations).toEqual([]);
    },
  );
});
