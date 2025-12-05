import { Filter, PhotoConfig } from './types';

export const FILTERS: Filter[] = [
  {
    id: 'normal',
    name: 'Raw',
    css: 'none',
    ctxFilter: 'none',
  },
  {
    id: 'vintage',
    name: '1984',
    css: 'sepia(0.5) contrast(1.2) brightness(0.9) saturate(0.8)',
    ctxFilter: 'sepia(0.5) contrast(1.2) brightness(0.9) saturate(0.8)',
  },
  {
    id: 'bw',
    name: 'Noir',
    css: 'grayscale(1) contrast(1.2) brightness(1.1)',
    ctxFilter: 'grayscale(1) contrast(1.2) brightness(1.1)',
  },
  {
    id: 'cyber',
    name: 'Cyber',
    css: 'hue-rotate(180deg) saturate(2) contrast(1.1)',
    ctxFilter: 'hue-rotate(180deg) saturate(2) contrast(1.1)',
  },
  {
    id: 'dreamy',
    name: 'Haze',
    css: 'brightness(1.1) saturate(1.2) blur(0.5px)',
    ctxFilter: 'brightness(1.1) saturate(1.2) blur(0.5px)',
  },
];

export const DEFAULT_CONFIG: PhotoConfig = {
  count: 3,
  interval: 3,
};
