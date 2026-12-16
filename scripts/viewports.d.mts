export interface ViewportOptions {
  userAgent: string;
  viewport: { width: number; height: number };
  deviceScaleFactor: number;
  isMobile: boolean;
  hasTouch: boolean;
}

export const VIEWPORTS: {
  desktop: ViewportOptions;
  laptop: ViewportOptions;
  mobile: ViewportOptions;
  landscape: ViewportOptions;
};
