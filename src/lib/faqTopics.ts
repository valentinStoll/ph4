/**
 * General FAQ topics, in display order (Valentin round 4, variant A): the home
 * page groups the general questions under these headings. Used by the content
 * schema and by getLessonTopics(). Review round (P-06): "Mehl" removed with its
 * only question; the flour sheet above the FAQ covers flour. FAQ revision FQ1
 * (2026-12-22, docs/faq-ueberarbeitung.md): "Equipment" folded into "Erste
 * Schritte", so the topics follow the bake from start to keeping the bread.
 */
export const GENERAL_FAQ_TOPICS = [
  'Erste Schritte',
  'Starter',
  'Teig & Gare',
  'Backen & Aufbewahren',
] as const;

/**
 * Page codes a question may point to (`refs`), in sort order: the starter, the
 * flour page, then the recipes by number (the order of the menu).
 */
export const FAQ_REF_PATTERN = /^(?:ST-00|MH-00|BR-\d{2})$/;
const FAQ_REF_PREFIX_ORDER = ['ST', 'MH', 'BR'];

/** Sort order of `refs`: ST-00, MH-00, BR-01, BR-02, … */
export function compareFaqRefs(first: string, second: string): number {
  const rank = (code: string) => FAQ_REF_PREFIX_ORDER.indexOf(code.slice(0, 2));
  return rank(first) - rank(second) || first.localeCompare(second);
}

/** Lower-case ASCII slug of a German label ("Teig & Gare" → "teig-gare"). */
function slugify(label: string): string {
  return label
    .toLowerCase()
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Anchor of one question in the full list on the home page (FQ2): pages that
 * show a question link to it, and the home page opens the question it is
 * called with. Derived from the question, so links are built in the same
 * build and can never point at a missing anchor.
 */
export function faqAnchor(question: string): string {
  return `frage-${slugify(question)}`;
}

/** Anchor of a topic group in the full list on the home page (FQ2). */
export function faqTopicAnchor(topic: (typeof GENERAL_FAQ_TOPICS)[number]): string {
  return `fragen-${slugify(topic)}`;
}
