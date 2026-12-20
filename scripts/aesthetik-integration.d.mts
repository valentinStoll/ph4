export const AESTHETIK_DIST: string;
export const VIDEO_DIR: string;
export const VIDEO_ROUTE: string;
export function aesthetikBuild(): boolean;
export function listVideos(): string[];
export default function aesthetik(): { name: string; hooks: Record<string, unknown> };
