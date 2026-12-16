export function matchPdfAsset(
  pathname: string,
  base: string,
): { slug: string; kind: 'pdf' | 'preview' } | null;
export const PREVIEW_WIDTH: number;
export default function devPdf(): { name: string; hooks: Record<string, unknown> };
