export interface Filter {
  id: string;
  name: string;
  css: string; // CSS filter string for live preview
  ctxFilter: string; // Canvas context filter string for baking
}

export interface PhotoConfig {
  count: number;
  interval: number;
}

export interface CapturedImage {
  id: string;
  dataUrl: string;
  filterId: string;
}

export enum AppState {
  IDLE = 'IDLE',
  COUNTDOWN = 'COUNTDOWN',
  CAPTURING = 'CAPTURING',
  PROCESSING = 'PROCESSING', // Optional interstitial
  REVIEW = 'REVIEW',
}
