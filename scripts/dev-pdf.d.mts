export function matchPdfAsset(
  pathname: string,
  base: string,
): { slug: string; kind: 'pdf' | 'preview' } | null;
export default function devPdf(): { name: string; hooks: Record<string, unknown> };
