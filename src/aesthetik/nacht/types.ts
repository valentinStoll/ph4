/** One test page of the night round: src/aesthetik/nacht/<slug>/meta.ts exports it as default. */
export interface NightPageMeta {
  /** Position on the index page, ascending. */
  order: number;
  /** German title, as on the page. */
  title: string;
  /** One German sentence: what the page shows. */
  summary: string;
}
