import type { Components, Theme } from '@mui/material/styles';

import { palette, semanticColors } from './palette';
import { borders, radii, shadows, spacing, transitions } from './tokens';

export const components: Components<Omit<Theme, 'components'>> = {
  MuiAppBar: {
    defaultProps: {
      elevation: 0,
      color: 'transparent',
    },
    styleOverrides: {
      root: {
        backgroundImage: 'none',
        boxShadow: shadows.none,
      },
    },
  },
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: {
        borderRadius: radii.fine,
        minHeight: 46,
        paddingInline: 24,
        transition: `background-color ${transitions.quick}, border-color ${transitions.quick}, color ${transitions.quick}, transform ${transitions.quick}`,
        '&:focus-visible': {
          outline: `2px solid ${palette.utility.focus}`,
          outlineOffset: 3,
        },
        '@media (hover: hover)': {
          '&:hover': {
            transform: 'translateY(-1px)',
          },
        },
      },
      contained: {
        backgroundColor: semanticColors.accent,
        color: palette.ivory[200],
        border: `1px solid ${semanticColors.accent}`,
        '&:hover': {
          backgroundColor: semanticColors.accentDark,
          borderColor: semanticColors.accentDark,
        },
      },
      outlined: {
        borderColor: semanticColors.text,
        color: semanticColors.text,
        '&:hover': {
          backgroundColor: 'rgba(23, 22, 19, 0.04)',
          borderColor: semanticColors.accent,
          color: semanticColors.accent,
        },
      },
      text: {
        color: semanticColors.text,
        '&:hover': {
          backgroundColor: 'rgba(23, 22, 19, 0.04)',
          color: semanticColors.accent,
        },
      },
    },
  },
  MuiContainer: {
    defaultProps: {
      maxWidth: 'lg',
    },
    styleOverrides: {
      root: {
        paddingLeft: spacing.pageX.xs * spacing.unit,
        paddingRight: spacing.pageX.xs * spacing.unit,
        '@media (min-width: 600px)': {
          paddingLeft: spacing.pageX.sm * spacing.unit,
          paddingRight: spacing.pageX.sm * spacing.unit,
        },
        '@media (min-width: 900px)': {
          paddingLeft: spacing.pageX.md * spacing.unit,
          paddingRight: spacing.pageX.md * spacing.unit,
        },
      },
    },
  },
  MuiCssBaseline: {
    styleOverrides: {
      ':root': {
        '--color-charcoal': palette.charcoal[900],
        '--color-ivory': palette.ivory[200],
        '--color-terracotta': palette.terracotta[600],
        '--color-olive': palette.olive[500],
        '--color-sand': palette.sand[300],
      },
      html: {
        backgroundColor: semanticColors.background,
      },
      body: {
        backgroundColor: semanticColors.background,
        color: semanticColors.text,
      },
      '#root': {
        minHeight: '100vh',
      },
    },
  },
  MuiDialog: {
    styleOverrides: {
      paper: {
        borderRadius: radii.panel,
        border: borders.warm,
        backgroundImage: 'none',
        backgroundColor: semanticColors.surface,
        boxShadow: shadows.book,
      },
    },
  },
  MuiDrawer: {
    styleOverrides: {
      paper: {
        backgroundImage: 'none',
        backgroundColor: semanticColors.background,
      },
    },
  },
  MuiInputBase: {
    styleOverrides: {
      root: {
        borderRadius: radii.fine,
        color: semanticColors.text,
      },
      input: {
        '&::placeholder': {
          color: palette.ink.soft,
          opacity: 1,
        },
      },
    },
  },
  MuiLink: {
    defaultProps: {
      underline: 'none',
    },
    styleOverrides: {
      root: {
        color: 'inherit',
        textUnderlineOffset: '0.18em',
        '&:focus-visible': {
          outline: `2px solid ${palette.utility.focus}`,
          outlineOffset: 3,
        },
      },
    },
  },
  MuiPaper: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: {
        backgroundImage: 'none',
        borderRadius: radii.panel,
      },
    },
  },
  MuiTypography: {
    styleOverrides: {
      root: {
        textWrap: 'pretty',
      },
    },
  },
};
