/**
 * "Was kann ich mit meinem Mehl backen?" (FlourPantry.astro): the selection
 * of the flours at home. Progressive enhancement: without this script every
 * variant stands there with its mix and the flours are a plain key.
 *
 * With it the flours become checkboxes. As soon as one is ticked, every
 * variant says "kann ich backen" or "fehlt: …" (text, not colour alone), the
 * ones that do not work step back, and a status line counts what works.
 */
import type { PageInitCleanup } from './pageInit';

export function initFlourPantry(root: HTMLElement): PageInitCleanup {
  const flours = [...root.querySelectorAll<HTMLInputElement>('[data-pantry-flour]')];
  const rows = [...root.querySelectorAll<HTMLElement>('[data-pantry-row]')];
  const summary = root.querySelector<HTMLElement>('[data-pantry-summary]');
  const labelOf = new Map(flours.map((flour) => [flour.value, flour.dataset.label ?? flour.value]));

  const update = () => {
    const have = new Set(flours.filter((flour) => flour.checked).map((flour) => flour.value));
    const choosing = have.size > 0;
    let works = 0;
    for (const row of rows) {
      const status = row.querySelector<HTMLElement>('[data-pantry-status]');
      const missing = (row.dataset.needs ?? '').split(' ').filter((flour) => !have.has(flour));
      const state = !choosing ? 'open' : missing.length === 0 ? 'works' : 'missing';
      if (state === 'works') works += 1;
      row.dataset.state = state;
      if (!status) continue;
      status.textContent =
        state === 'open'
          ? ''
          : state === 'works'
            ? 'kann ich backen'
            : `fehlt: ${missing.map((flour) => labelOf.get(flour)).join(', ')}`;
    }
    if (summary) {
      summary.textContent = choosing ? `kann ich backen: ${works} von ${rows.length}` : '';
    }
    root.toggleAttribute('data-choosing', choosing);
  };

  for (const flour of flours) flour.disabled = false;
  root.setAttribute('data-enhanced', '');
  root.addEventListener('change', update);
  update();
  return () => {
    root.removeEventListener('change', update);
    root.removeAttribute('data-enhanced');
    root.removeAttribute('data-choosing');
    for (const flour of flours) {
      flour.checked = false;
      flour.disabled = true;
    }
    update();
  };
}
