/**
 * Client side of the recipe page (SPEC §5): flour/plan toggles and
 * "andere menge" scaling, as progressive enhancement over server-rendered
 * markup inside the `[data-recipe]` root:
 * - `[data-variant]` / `[data-plan]` blocks: the inactive ones get `hidden`
 *   (this includes ScheduleBar roots, which follow the same contract);
 * - `[data-amount]` cells (with `data-unit`; ranges also `data-amount-to`
 *   and `data-dash`) are rewritten for the factor;
 * - `[data-step-version]` (a step text whose wording follows the amount) gets
 *   the content of its sibling `<template data-factors="…">` of the factor,
 *   `[data-drawing][data-factors]` drawings and `[data-note-factors]` notes
 *   (work plan, schedule) show for their factors only;
 * - `[data-factor-hint]` (below the bake step of the work plan, `bake: true`)
 *   shows the bake-time hint of the active factor and stays hidden at 1×;
 * - buttons `[data-recipe-option="variant|plan|factor"][data-value]` set the
 *   state and get `aria-pressed`;
 * - `[data-fixed-amounts]` (a fixed amount's wording per factor, JSON) show
 *   the wording of the active factor;
 * - `[data-bakers-values]` (hydration and flour shares, JSON per factor) show
 *   the value of the active factor;
 * - `[data-yield]` (with `data-yield-label`) and `[data-basket]` follow the factor ("2 laibe", "2 gärkörbe", "bei 1×: blech mit backpapier");
 * - `[data-parts-factor]` (closed mobile bar) shows the factor unless it is 1×;
 * - `[data-parts-count]` shows the ingredient count of the active variant;
 * - `[data-scale-toggle]` opens its `aria-controls` panel;
 * - `[data-pdf-link]` links (with `data-pdf-dir`, `data-pdf-slug`,
 *   `data-pdf-default-plan`, `data-pdf-default-variant`) point at the PDF of
 *   the active variant × plan × factor;
 * - `[data-recipe-controls]` are hidden in the markup and revealed here.
 * The chosen variant, plan and amount are kept in the address
 * (`?variante=…&plan=…&menge=…`, defaults left out; review round, P-08), so
 * "Zurück" from another page brings the choice back.
 * Several copies of a control (e.g. the 3.3 mobile sheet) stay in sync
 * because everything is applied to the whole root.
 */
import { BAKE_TIME_HINTS, isBakeTimeEstimate } from '../content/site';
import { stripTodoMarker } from './draftText';
import {
  formatBasket,
  formatFactor,
  formatYield,
  formatIngredientCount,
  formatStepAmount,
  type ScaleFactor,
} from './scaling';
import { pdfSheetName } from './pdfAssets';
import { writeAmountCell } from './amountCell';
import type { PageInitCleanup } from './pageInit';

type RecipeOption = 'variant' | 'plan' | 'factor';

interface RecipeState {
  variant: string;
  plan: string;
  factor: number;
  /** Two-row variant toggle (round 5): selected option per axis. */
  axes: Record<string, string>;
}

/** Variant id → its option per axis (`data-variant-axes`, JSON). */
function readVariantAxes(root: HTMLElement): Record<string, Record<string, string>> {
  try {
    return JSON.parse(root.dataset.variantAxes ?? '{}');
  } catch {
    return {};
  }
}

/** Header words per factor (`data-scaled-yields`, JSON; round 8, block 52). */
function readScaledYields(element: HTMLElement): Record<string, string> {
  try {
    return JSON.parse(element.dataset.scaledYields ?? '{}');
  } catch {
    return {};
  }
}

function isRecipeOption(value: string | undefined): value is RecipeOption {
  return value === 'variant' || value === 'plan' || value === 'factor';
}

function renderRecipeState(root: HTMLElement, state: RecipeState) {
  root.querySelectorAll<HTMLElement>('[data-variant]').forEach((element) => {
    element.hidden = element.dataset.variant !== state.variant;
  });
  // Margin notes that belong to some flour variants only (round 5, block 19).
  root.querySelectorAll<HTMLElement>('[data-note-variants]').forEach((element) => {
    element.hidden = !(element.dataset.noteVariants ?? '').split(' ').includes(state.variant);
  });
  root.querySelectorAll<HTMLElement>('[data-plan]').forEach((element) => {
    element.hidden = element.dataset.plan !== state.plan;
  });
  // The hints are rough estimates; a TODO marker in site.ts would not be shown.
  const hint = BAKE_TIME_HINTS[state.factor as ScaleFactor];
  const hintText = hint && stripTodoMarker(hint);
  root.querySelectorAll<HTMLElement>('[data-factor-hint]').forEach((element) => {
    element.hidden = !hintText;
    // ", schätzung" stays on the line of the hint's end (B-103; round 12: comma);
    // none after the 2× sentences (Valentin, 2026-12-23).
    element.textContent = !hintText
      ? ''
      : isBakeTimeEstimate(hintText)
        ? `${hintText},\u00A0schätzung`
        : hintText;
  });
  // A step whose wording follows the amount: put in the wording of this factor
  // (before the amounts below, so its grams are scaled like all others).
  const isOfFactor = (factors: string | undefined) =>
    (factors ?? '').split(' ').includes(String(state.factor));
  const factorOf = (element: HTMLElement) => isOfFactor(element.dataset.factors);
  root.querySelectorAll<HTMLElement>('[data-step-version]').forEach((version) => {
    const wording = [
      ...(version.parentElement?.querySelectorAll<HTMLTemplateElement>(
        ':scope > template[data-factors]',
      ) ?? []),
    ].find(factorOf);
    if (wording) version.replaceChildren(wording.content.cloneNode(true));
  });
  // Drawings that follow the amount (StepDrawings.astro, the ciabatta's pieces).
  root.querySelectorAll<HTMLElement>('[data-drawing][data-factors]').forEach((drawing) => {
    drawing.hidden = !factorOf(drawing);
  });
  // Notes of some amounts only (the ciabatta's "teilen" where it is divided).
  // `toggleAttribute`: the stroke of a schedule note is an SVG element.
  root.querySelectorAll<HTMLElement | SVGElement>('[data-note-factors]').forEach((note) => {
    note.toggleAttribute('hidden', !isOfFactor(note.dataset.noteFactors));
  });
  root.querySelectorAll<HTMLElement>('[data-amount]').forEach((element) => {
    const { amount, amountTo, dash, unit = '' } = element.dataset;
    const text = formatStepAmount(
      {
        amount: Number(amount),
        amountTo: amountTo === undefined ? undefined : Number(amountTo),
        dash,
        unit,
      },
      state.factor,
    );
    // A cell of the Stückliste keeps its digits in place (two fixed-width parts).
    if (element.classList.contains('parts-list__amount')) writeAmountCell(element, text);
    else element.textContent = text;
  });
  // A fixed amount with its own words at some factors ("1 Handvoll pro Laib" at 2×).
  root.querySelectorAll<HTMLElement>('[data-fixed-amounts]').forEach((element) => {
    const texts: Record<string, string> = JSON.parse(element.dataset.fixedAmounts ?? '{}');
    const text = texts[String(state.factor)];
    if (text && element.textContent !== text) element.textContent = text;
  });
  // Hydration and shares are computed from the grams of the active amount.
  root.querySelectorAll<HTMLElement>('[data-bakers-values]').forEach((element) => {
    const values: Record<string, string> = JSON.parse(element.dataset.bakersValues ?? '{}');
    const value = values[String(state.factor)];
    if (value) element.textContent = value.replaceAll(' ', '\u00A0');
  });
  root.querySelectorAll<HTMLElement>('[data-yield]').forEach((element) => {
    element.textContent = formatYield(
      state.factor,
      element.dataset.yieldLabel,
      readScaledYields(element),
    );
  });
  root.querySelectorAll<HTMLElement>('[data-basket]').forEach((element) => {
    element.textContent = formatBasket(state.factor, element.dataset.basket ?? '');
  });
  root.querySelectorAll<HTMLElement>('[data-parts-factor]').forEach((element) => {
    element.hidden = state.factor === 1;
    element.textContent = state.factor === 1 ? '' : `${formatFactor(state.factor)} `;
  });
  root.querySelectorAll<HTMLAnchorElement>('[data-pdf-link]').forEach((link) => {
    const { pdfDir = '', pdfSlug = '', pdfDefaultPlan = '', pdfDefaultVariant = '' } = link.dataset;
    const sheet = pdfSheetName(pdfSlug, state.plan, state.factor, pdfDefaultPlan, {
      id: state.variant,
      defaultId: pdfDefaultVariant,
    });
    const file = `${sheet}.pdf`;
    link.href = `${pdfDir}${file}`;
    link.download = file;
  });
  // Several copies of the table exist (page + sheet): count one.
  const activeRows = root
    .querySelector(`table[data-variant="${state.variant}"]`)
    ?.querySelectorAll('tbody tr');
  root.querySelectorAll<HTMLElement>('[data-parts-count]').forEach((element) => {
    element.textContent = formatIngredientCount(activeRows?.length ?? 0);
  });
  root.querySelectorAll<HTMLButtonElement>('[data-recipe-option="axis"]').forEach((button) => {
    const axis = button.dataset.axis ?? '';
    button.setAttribute('aria-pressed', String(state.axes[axis] === button.dataset.value));
  });
  root.querySelectorAll<HTMLButtonElement>('[data-recipe-option]').forEach((button) => {
    const option = button.dataset.recipeOption;
    if (!isRecipeOption(option)) return;
    button.setAttribute('aria-pressed', String(button.dataset.value === String(state[option])));
  });
  root.dataset.activeVariant = state.variant;
  root.dataset.activePlan = state.plan;
  root.dataset.activeFactor = String(state.factor);
}

/** URL parameter that preselects a variant (round 8, block 55: the bread
 * links in "Welches Mehl ergibt welches Brot?"), e.g. `?variante=roggen`. */
export const VARIANT_PARAM = 'variante';
/** URL parameter for the plan, e.g. `?plan=tag` (review round, P-08). */
export const PLAN_PARAM = 'plan';
/** URL parameter for the amount factor, e.g. `?menge=2` (review round, P-08). */
export const FACTOR_PARAM = 'menge';

/** The value named in the URL when the page knows it, else the fallback. */
function requestedValue(name: string, isKnown: (value: string) => boolean, fallback: string) {
  const requested = new URLSearchParams(window.location.search).get(name);
  return requested && isKnown(requested) ? requested : fallback;
}

/** Writes the non-default choices into the address; keeps the hash and the
 * router's `history.state` (scroll data). */
function writeRecipeStateToUrl(state: RecipeState, defaults: RecipeState) {
  const url = new URL(window.location.href);
  const entries: [string, string, string][] = [
    [VARIANT_PARAM, state.variant, defaults.variant],
    [PLAN_PARAM, state.plan, defaults.plan],
    [FACTOR_PARAM, String(state.factor), String(defaults.factor)],
  ];
  for (const [name, value, fallback] of entries) {
    if (value === fallback) url.searchParams.delete(name);
    else url.searchParams.set(name, value);
  }
  if (url.href !== window.location.href) history.replaceState(history.state, '', url);
}

/** Opens or closes the "andere menge" panel of one toggle. */
function setScalePanelOpen(toggle: HTMLButtonElement, open: boolean) {
  const panel = document.getElementById(toggle.getAttribute('aria-controls') ?? '');
  if (!panel) return;
  toggle.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
}

/** Binds one recipe page root; returns the cleanup for onEachPageLoad. */
export function initRecipeControls(root: HTMLElement): PageInitCleanup {
  const variantAxes = readVariantAxes(root);
  const defaults: RecipeState = {
    variant: root.dataset.activeVariant ?? '',
    plan: root.dataset.activePlan ?? '',
    factor: 1,
    axes: {},
  };
  /** True when a `[data-variant]` / `[data-plan]` block has this value. */
  const isRendered = (key: 'variant' | 'plan') => (value: string) =>
    [...root.querySelectorAll<HTMLElement>(`[data-${key}]`)].some(
      (element) => element.dataset[key] === value,
    );
  const factorButtons = [
    ...root.querySelectorAll<HTMLElement>('[data-recipe-option="factor"][data-value]'),
  ];
  const initialVariant = requestedValue(VARIANT_PARAM, isRendered('variant'), defaults.variant);
  const state: RecipeState = {
    variant: initialVariant,
    plan: requestedValue(PLAN_PARAM, isRendered('plan'), defaults.plan),
    factor: Number(
      requestedValue(
        FACTOR_PARAM,
        (value) => factorButtons.some((button) => button.dataset.value === value),
        String(defaults.factor),
      ),
    ),
    axes: { ...(variantAxes[initialVariant] ?? {}) },
  };

  const onClick = (event: MouseEvent) => {
    const target = event.target as Element;
    const optionButton = target.closest<HTMLButtonElement>('[data-recipe-option]');
    const option = optionButton?.dataset.recipeOption;
    if (optionButton && option === 'axis' && optionButton.dataset.axis) {
      state.axes[optionButton.dataset.axis] = optionButton.dataset.value ?? '';
      const match = Object.entries(variantAxes).find(([, axes]) =>
        Object.entries(state.axes).every(([axis, value]) => axes[axis] === value),
      );
      if (match) state.variant = match[0];
      renderRecipeState(root, state);
      writeRecipeStateToUrl(state, defaults);
      return;
    }
    if (optionButton && isRecipeOption(option) && optionButton.dataset.value) {
      if (option === 'factor') state.factor = Number(optionButton.dataset.value);
      else state[option] = optionButton.dataset.value;
      renderRecipeState(root, state);
      writeRecipeStateToUrl(state, defaults);
      return;
    }
    const scaleToggle = target.closest<HTMLButtonElement>('[data-scale-toggle]');
    if (scaleToggle)
      setScalePanelOpen(scaleToggle, scaleToggle.getAttribute('aria-expanded') !== 'true');
  };

  root.querySelectorAll<HTMLElement>('[data-recipe-controls]').forEach((control) => {
    control.hidden = false;
  });
  // An amount other than 1× from the address: open "andere menge" so the
  // active factor is visible.
  if (state.factor !== defaults.factor) {
    root
      .querySelectorAll<HTMLButtonElement>('[data-scale-toggle]')
      .forEach((toggle) => setScalePanelOpen(toggle, true));
  }
  renderRecipeState(root, state);
  const listeners = new AbortController();
  root.addEventListener('click', onClick, { signal: listeners.signal });
  return () => listeners.abort();
}
