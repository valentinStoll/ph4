/**
 * Kinds of equipment that exist as line drawings (src/components/EquipmentFigure.astro).
 * The general FAQ names them: beside a section of an answer (`figures`) and in
 * the list of Valentin's own equipment (`equipment`), see src/content.config.ts.
 */
export const EQUIPMENT_KINDS = [
  'starter-jar',
  'pot',
  'roaster',
  'loaf-tin',
  'basket-round',
  'basket-oval',
  'blade',
  'spoon',
  'dough-whisk',
  'mixer',
] as const;

export type EquipmentKind = (typeof EQUIPMENT_KINDS)[number];

let figureCount = 0;
/** A new id for the clip paths of one half section (EquipmentFigure). */
export function nextEquipmentFigureId(): string {
  figureCount += 1;
  return `ph4-equipment-${figureCount}`;
}
