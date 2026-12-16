import type { BrowserContext, Page } from '@playwright/test';
import type { FontFaceRequest } from './font-check.mjs';

export const PROJECT_ROOT: string;
export const DIST: string;
export function withDistPage<T>(
  options: {
    path: string;
    viewport: { width: number; height: number };
    deviceScaleFactor?: number;
    fonts?: FontFaceRequest[];
  },
  work: (page: { page: Page; context: BrowserContext }) => Promise<T>,
): Promise<T>;
export function reportFailures(name: string, failures: string[]): void;
