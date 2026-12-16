export function matchPdfAsset(
  pathname: string,
  base: string,
): { sheet: string; kind: 'pdf' | 'preview' } | null;
export const PREVIEW_WIDTH: number;
export default function devPdf(): { name: string; hooks: Record<string, unknown> };
export function renderPrintAssets(
  page: import('@playwright/test').Page,
  context: import('@playwright/test').BrowserContext,
  sharp: (input: Buffer) => import('sharp').Sharp,
): Promise<{ pdf: Buffer; preview: Buffer }>;
export const DEV_UI_SELECTOR: string;
export function hideDevUi(page: import('@playwright/test').Page): Promise<void>;
