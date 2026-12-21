import type { Page } from '@playwright/test';
import { test, expect } from './fixtures';
import { basePath } from '../scripts/serve-dist.mjs';

// Starter jar (task 2.3) on the internal check page.
const PAGE = `${basePath()}test/starter-jar/`;
const TICK_MS = 120;
const LOOP_MS = 14_400;

interface JarState {
  art: string;
  stage: number;
  level: number;
  /** data-stage-index of the highlighted (accent) row. */
  highlighted: number[];
}

async function readJar(page: Page): Promise<JarState> {
  return page.evaluate(() => {
    const root = document.querySelector<HTMLElement>('[data-starter-jar]')!;
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    const probe = document.createElement('span');
    probe.style.color = accent;
    document.body.append(probe);
    const accentRgb = getComputedStyle(probe).color;
    probe.remove();
    const highlighted = [...root.querySelectorAll<HTMLElement>('[data-stage-index]')]
      .filter((row) => getComputedStyle(row).color === accentRgb)
      .map((row) => Number(row.dataset.stageIndex));
    return {
      art: root.querySelector('[data-starter-jar-art]')!.textContent ?? '',
      stage: Number(root.dataset.stage),
      level: Number(root.dataset.level),
      highlighted,
    };
  });
}

/** Row (0 = top) of the highest starter character in the jar. */
function surfaceRow(art: string): number {
  return art.split('\n').findIndex((line) => /[~:oO]/.test(line));
}

test('jar loops in ~14 s and the rows follow its level', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.endsWith('-reduced'), 'animation runs without reduced motion');
  // Paused fake clock: timers only advance through runFor.
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1_000);
  await page.goto(PAGE);
  const serverFrame = await readJar(page);
  await page.locator('[data-starter-jar]').scrollIntoViewIfNeeded();
  // The IntersectionObserver starts the timer at the server frame (doubled,
  // near the peak), so the first draw does not jump.
  await expect(page.locator('[data-starter-jar]')).toHaveAttribute('data-running', 'true');
  await page.clock.runFor(TICK_MS / 2);

  const start = await readJar(page);
  expect(start.stage).toBe(1);
  expect(start.highlighted).toEqual([1]);
  expect(start.level).toBe(serverFrame.level);
  expect(start.art).toBe(serverFrame.art);

  const samples: JarState[] = [start];
  for (let elapsed = TICK_MS; elapsed <= LOOP_MS; elapsed += TICK_MS) {
    await page.clock.runFor(TICK_MS);
    samples.push(await readJar(page));
  }

  for (const sample of samples) {
    // Exactly one row is highlighted and it is the jar's stage.
    expect(sample.highlighted).toEqual([sample.stage]);
    // Rows in sync with the level: low = fed, high and rising = doubled,
    // after the peak = falling.
    if (sample.level >= 0.75) expect([1, 2]).toContain(sample.stage);
    if (sample.level < 0.45) expect([0, 2]).toContain(sample.stage);
  }

  const peak = samples.reduce((best, sample) => (sample.level > best.level ? sample : best));
  const trough = samples.reduce((low, sample) => (sample.level < low.level ? sample : low));
  expect(peak.level).toBeGreaterThan(0.8);
  // The surface at the peak is clearly higher (smaller row) than when fed.
  expect(surfaceRow(peak.art)).toBeLessThan(surfaceRow(trough.art) - 10);
  // The starter is made of the four characters of the legend only.
  for (const sample of samples) expect(sample.art).toMatch(/^[\s:oO~]+$/);

  // Every stage occurs, in order 1 → 2 → 0 → 1 within one loop.
  const stages = samples.map((sample) => sample.stage);
  const changes = stages.filter((stage, i) => i === 0 || stage !== stages[i - 1]);
  expect(changes).toEqual([1, 2, 0, 1]);

  // Period: after 14.4 s (120 ticks) the frame repeats in level and stage;
  // the frames differ only in the bubbling texture.
  const last = samples[samples.length - 1];
  expect(last.level).toBe(start.level);
  expect(last.stage).toBe(start.stage);
  expect(surfaceRow(last.art)).toBe(surfaceRow(start.art));
  // Fed again (stage 0) after the fall, and the fed stage lasts 15 % of the loop.
  const fedStart = stages.indexOf(0, stages.indexOf(2));
  const fedEnd = stages.indexOf(1, fedStart);
  expect((fedEnd - fedStart) * TICK_MS).toBe(LOOP_MS * 0.15);
});

test('jar pauses while offscreen', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name.endsWith('-reduced'), 'animation runs without reduced motion');
  await page.clock.install();
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(PAGE);
  await page.locator('[data-starter-jar]').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-starter-jar]')).toHaveAttribute('data-running', 'true');
  await page.clock.runFor(TICK_MS * 10);
  await page.evaluate(() => {
    const spacer = document.createElement('div');
    spacer.style.height = '5000px';
    document.querySelector('main')!.prepend(spacer);
    window.scrollTo(0, 0);
  });
  await expect(page.locator('[data-starter-jar]')).toHaveAttribute('data-running', 'false');
  const hidden = await readJar(page);
  await page.clock.runFor(TICK_MS * 20);
  expect((await readJar(page)).art).toBe(hidden.art);
});

test('reduced motion: static jar, no row cycling', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.endsWith('-reduced'), 'reduced-motion projects only');
  // Paused fake clock: timers only advance through runFor.
  await page.clock.install({ time: 0 });
  await page.clock.pauseAt(1_000);
  await page.goto(PAGE);
  await page.locator('[data-starter-jar]').scrollIntoViewIfNeeded();
  const first = await readJar(page);
  // Representative frame: doubled, near the peak, that row highlighted.
  expect(first.stage).toBe(1);
  expect(first.level).toBeGreaterThan(0.8);
  expect(first.highlighted).toEqual([1]);
  for (let i = 0; i < 6; i++) {
    await page.clock.runFor(2_500);
    const later = await readJar(page);
    expect(later.art).toBe(first.art);
    expect(later.stage).toBe(1);
    expect(later.highlighted).toEqual([1]);
  }
  await expect(page.locator('[data-starter-jar]')).not.toHaveAttribute('data-running', 'true');
});

test('jar fits its column and has a text alternative', async ({ page }) => {
  await page.goto(PAGE);
  const art = page.locator('[data-starter-jar-art]');
  await expect(art).toHaveAttribute('role', 'img');
  await expect(art).toHaveAttribute('aria-label', /ASCII-Glas mit Starter/);
  await expect(page.getByRole('img', { name: /ASCII-Glas mit Starter/ })).toHaveCount(1);
  const fits = await page.locator('[data-starter-jar]').evaluate((jar) => {
    const figure = jar.querySelector('figure')!.getBoundingClientRect();
    const wrap = jar.querySelector('.starter-jar__art-wrap')!.getBoundingClientRect();
    return wrap.left >= figure.left - 1 && wrap.right <= figure.right + 1;
  });
  expect(fits).toBe(true);
  // Row labels come from the starter content.
  await expect(page.locator('[data-stage-index]')).toHaveText([
    /gefüttert/,
    /verdoppelt, jetzt backen/,
    /fällt wieder zusammen/,
  ]);
});

test('drawn glass: 2 px line, scale with one blue line, no stage word inside', async ({ page }) => {
  await page.goto(PAGE);
  const jar = page.locator('[data-starter-jar]');
  await expect(jar.locator('.starter-jar__glass')).toHaveCSS('border-bottom-width', '2px');
  await expect(jar.locator('.starter-jar__scale-mark')).toHaveText(['start', '×2']);
  const accent = await page.evaluate(() => {
    const probe = document.createElement('span');
    probe.style.color = getComputedStyle(document.documentElement).getPropertyValue('--accent');
    document.body.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });
  const blueTicks = await jar
    .locator('.starter-jar__tick')
    .evaluateAll(
      (ticks, color) => ticks.filter((tick) => getComputedStyle(tick).borderTopColor === color),
      accent,
    );
  expect(blueTicks).toHaveLength(1);
  // The stage is named by the rows beside the jar only (Valentin, 2026-12-21).
  const figureText = ((await jar.locator('figure').textContent()) ?? '').toLowerCase();
  for (const label of await jar.locator('.starter-jar__label').allTextContents()) {
    expect(figureText).not.toContain(label.trim().toLowerCase());
  }
  // The legend names the four characters and is marked as a draft.
  await expect(jar.locator('.starter-jar__legend')).toContainText('kleine blase');
  await expect(jar.locator('.starter-jar__legend .draft-tag')).toHaveText('entwurf');
});
