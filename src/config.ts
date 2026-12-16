/** Site-wide constants. */

export const SITE_NAME = 'pH4';

// TODO(valentin): replace with the real repository URL.
export const GITHUB_URL = 'https://github.com/';

/** Default link preview image; per-page images `/og/<slug>.png` come in task 4.2. */
export const DEFAULT_OG_IMAGE = '/og/default.png';

/** Browser UI colour: the concrete fallback tone (SPEC §1 `--concrete`). */
export const THEME_COLOR = '#b7b5b0';

/**
 * How the Stückliste appears on mobile recipe pages (SPEC §5): `sheet` = black
 * bar fixed to the bottom that opens a sheet; `stacked` = fallback, the parts
 * list stays stacked before the work plan and no bar is rendered.
 */
export type PartsListMobileMode = 'sheet' | 'stacked';
export const PARTS_LIST_MOBILE_MODE: PartsListMobileMode = 'sheet';

/** Size of the generated PDF first-page preview (scripts/build-pdfs.mjs). */
export const PDF_PREVIEW = { width: 480, height: 679 } as const;
