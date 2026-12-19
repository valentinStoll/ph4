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
