import type { Page } from '@playwright/test';

export interface FontFaceRequest {
  font: string;
  family: string;
}
export const FONT_FACES: Record<
  'stencil' | 'display' | 'body' | 'mono' | 'hand' | 'pdfHand',
  FontFaceRequest
>;
export function assertFontsLoaded(page: Page, faces: FontFaceRequest[]): Promise<void>;
