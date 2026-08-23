import { palette, semanticColors } from './palette';

export const spacing = {
  unit: 8,
  pageX: {
    xs: 2.5,
    sm: 4,
    md: 6,
  },
  sectionY: {
    xs: 8,
    md: 12,
    lg: 16,
  },
} as const;

export const radii = {
  none: 0,
  fine: 2,
  subtle: 4,
  panel: 8,
  round: 999,
} as const;

export const borders = {
  fine: `1px solid ${semanticColors.border}`,
  warm: `1px solid rgba(216, 200, 175, 0.56)`,
  dark: `1px solid rgba(244, 239, 230, 0.22)`,
} as const;

export const shadows = {
  none: 'none',
  low: '0 10px 30px rgba(23, 22, 19, 0.08)',
  medium: '0 18px 60px rgba(23, 22, 19, 0.14)',
  image: '0 28px 68px rgba(23, 22, 19, 0.32), 0 8px 24px rgba(23, 22, 19, 0.18), 0 2px 0 rgba(244, 239, 230, 0.24) inset',
  book: '0 28px 80px rgba(23, 22, 19, 0.24)',
} as const;

export const transitions = {
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  quick: '160ms cubic-bezier(0.22, 1, 0.36, 1)',
  standard: '240ms cubic-bezier(0.22, 1, 0.36, 1)',
} as const;

export const designTokens = {
  palette,
  semanticColors,
  spacing,
  radii,
  borders,
  shadows,
  transitions,
} as const;
