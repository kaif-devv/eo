export const palette = {
  charcoal: {
    900: '#171613',
    800: '#24221D',
    700: '#343127',
  },
  ivory: {
    50: '#FFF9EF',
    100: '#F8F2E8',
    200: '#F4EFE6',
  },
  terracotta: {
    600: '#A7472A',
    700: '#8F3B24',
    800: '#74301E',
  },
  olive: {
    500: '#687052',
    600: '#565E44',
    700: '#434A36',
  },
  sand: {
    200: '#E5D9C6',
    300: '#D8C8AF',
    400: '#BCA889',
  },
  ink: {
    muted: '#5F5A4F',
    soft: '#81786B',
  },
  utility: {
    focus: '#C66A3C',
    divider: 'rgba(23, 22, 19, 0.16)',
    veil: 'rgba(23, 22, 19, 0.72)',
  },
} as const;

export const semanticColors = {
  background: palette.ivory[200],
  surface: palette.ivory[50],
  surfaceWarm: palette.ivory[100],
  text: palette.charcoal[900],
  textMuted: palette.ink.muted,
  accent: palette.terracotta[600],
  accentDark: palette.terracotta[700],
  botanical: palette.olive[500],
  border: palette.utility.divider,
} as const;
