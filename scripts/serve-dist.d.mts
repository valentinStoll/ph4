import type { BrowserContext } from '@playwright/test';

export const ORIGIN: string;
export const PROJECT_ROOT: string;
export const SINGLE_PROCESS_CHROMIUM: boolean;
export const CHROMIUM_ARGS: string[];
export function basePath(): string;
export type PathnameMatch = { file: string; redirect?: never } | { redirect: string; file?: never };
export function fileForPathname(pathname: string, distDir?: string): PathnameMatch | null;
export function serveDist(
  context: BrowserContext,
  options?: { distDir?: string; origin?: string },
): Promise<void>;
export function discoverRoutes(options?: { distDir?: string; includeTest?: boolean }): string[];
export function routeSlug(route: string): string;
