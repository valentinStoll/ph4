/**
 * Client side of the recipe page (SPEC §5): flour/plan toggles and
 * "andere menge" scaling, as progressive enhancement over server-rendered
 * markup inside the `[data-recipe]` root:
 * - `[data-variant]` / `[data-plan]` blocks: the inactive ones get `hidden`
 *   (this includes ScheduleBar roots, which follow the same contract);
 * - `[data-amount]` cells (with `data-unit`) are rewritten for the factor;
 * - `[data-factor-hint]` (inside the bake step of the work plan, `bake: true`)
 *   shows the bake-time hint of the active factor and stays hidden at 1×;
 * - buttons `[data-recipe-option="variant|plan|factor"][data-value]` set the
 *   state and get `aria-pressed`;
 * - `[data-yield]` (with `data-yield-label`) and `[data-basket]` follow the factor ("2× menge", "bei 1×: gärkorb …");
 * - `[data-parts-factor]` (closed mobile bar) shows the factor unless it is 1×;
 * - `[data-parts-count]` shows the ingredient count of the active variant;
 * - `[data-scale-toggle]` opens its `aria-controls` panel;
 * - `[data-pdf-link]` links (with `data-pdf-dir`, `data-pdf-slug`,
 *   `data-pdf-default-plan`) point at the PDF of the active plan × factor;
 * - `[data-recipe-controls]` are hidden in the markup and revealed here.
 * Several copies of a control (e.g. the 3.3 mobile sheet) stay in sync
 * because everything is applied to the whole root.
 */
import { BAKE_TIME_HINTS } from '../content/site';
import {
  formatAmount,
  formatBasket,
  formatFactor,
  formatYield,
  formatIngredientCount,
  scaleAmount,
  type ScaleFactor,
} from './scaling';
import { pdfSheetName } from './pdfAssets';
import type { PageInitCleanup } from './pageInit';

type RecipeOption = 'variant' | 'plan' | 'factor';

interface RecipeState {
  variant: string;
  plan: string;
  factor: number;
}

function isRecipeOption(value: string | undefined): value is RecipeOption {
  return value === 'variant' || value === 'plan' || value === 'factor';
}

function renderRecipeState(root: HTMLElement, state: RecipeState) {
  root.querySelectorAll<HTMLElement>('[data-variant]').forEach((element) => {
    element.hidden = element.dataset.variant !== state.variant;
  });
  root.querySelectorAll<HTMLElement>('[data-plan]').forEach((element) => {
    element.hidden = element.dataset.plan !== state.plan;
  });
  const hintText = BAKE_TIME_HINTS[state.factor as ScaleFactor];
  root.querySelectorAll<HTMLElement>('[data-factor-hint]').forEach((element) => {
    element.hidden = !hintText;
    element.textContent = hintText ? `${hintText}\u00A0· schätzung` : '';
  });
  root.querySelectorAll<HTMLElement>('[data-amount]').forEach((element) => {
    const unit = element.dataset.unit ?? '';
    element.textContent = formatAmount(
      scaleAmount(Number(element.dataset.amount), unit, state.factor),
      unit,
    );
  });
  root.querySelectorAll<HTMLElement>('[data-yield]').forEach((element) => {
    element.textContent = formatYield(state.factor, element.dataset.yieldLabel);
  });
  root.querySelectorAll<HTMLElement>('[data-basket]').forEach((element) => {
    element.textContent = formatBasket(state.factor, element.dataset.basket ?? '');
  });
  root.querySelectorAll<HTMLElement>('[data-parts-factor]').forEach((element) => {
    element.hidden = state.factor === 1;
    element.textContent = state.factor === 1 ? '' : `${formatFactor(state.factor)} · `;
  });
  root.querySelectorAll<HTMLAnchorElement>('[data-pdf-link]').forEach((link) => {
    const { pdfDir = '', pdfSlug = '', pdfDefaultPlan = '' } = link.dataset;
    const file = `${pdfSheetName(pdfSlug, state.plan, state.factor, pdfDefaultPlan)}.pdf`;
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
  root.querySelectorAll<HTMLButtonElement>('[data-recipe-option]').forEach((button) => {
    const option = button.dataset.recipeOption;
    if (!isRecipeOption(option)) return;
    button.setAttribute('aria-pressed', String(button.dataset.value === String(state[option])));
  });
  root.dataset.activeVariant = state.variant;
  root.dataset.activePlan = state.plan;
  root.dataset.activeFactor = String(state.factor);
}

/** Binds one recipe page root; returns the cleanup for onEachPageLoad. */
export function initRecipeControls(root: HTMLElement): PageInitCleanup {
  const state: RecipeState = {
    variant: root.dataset.activeVariant ?? '',
    plan: root.dataset.activePlan ?? '',
    factor: 1,
  };

  const onClick = (event: MouseEvent) => {
    const target = event.target as Element;
    const optionButton = target.closest<HTMLButtonElement>('[data-recipe-option]');
    const option = optionButton?.dataset.recipeOption;
    if (optionButton && isRecipeOption(option) && optionButton.dataset.value) {
      if (option === 'factor') state.factor = Number(optionButton.dataset.value);
      else state[option] = optionButton.dataset.value;
      renderRecipeState(root, state);
      return;
    }
    const scaleToggle = target.closest<HTMLButtonElement>('[data-scale-toggle]');
    if (scaleToggle) {
      const panel = document.getElementById(scaleToggle.getAttribute('aria-controls') ?? '');
      if (!panel) return;
      const open = scaleToggle.getAttribute('aria-expanded') !== 'true';
      scaleToggle.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    }
  };

  root.querySelectorAll<HTMLElement>('[data-recipe-controls]').forEach((control) => {
    control.hidden = false;
  });
  renderRecipeState(root, state);
  const listeners = new AbortController();
  root.addEventListener('click', onClick, { signal: listeners.signal });
  return () => listeners.abort();
}
