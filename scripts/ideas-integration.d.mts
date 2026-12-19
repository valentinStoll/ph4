export const IDEAS_DIST: string;
export const VIDEO_DIR: string;
export const VIDEO_ROUTE: string;
export function ideasBuild(): boolean;
export function listVideos(): string[];
export default function ideas(): { name: string; hooks: Record<string, unknown> };
