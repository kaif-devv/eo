import { createTheme } from '@mui/material/styles';

import { components } from './components';
import { palette as brandPalette, semanticColors } from './palette';
import { designTokens } from './tokens';
import { typography } from './typography';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: semanticColors.accent,
      dark: semanticColors.accentDark,
      contrastText: brandPalette.ivory[200],
    },
    secondary: {
      main: semanticColors.botanical,
      dark: brandPalette.olive[600],
      contrastText: brandPalette.ivory[200],
    },
    background: {
      default: semanticColors.background,
      paper: semanticColors.surface,
    },
    text: {
      primary: semanticColors.text,
      secondary: semanticColors.textMuted,
    },
    divider: semanticColors.border,
  },
  typography,
  spacing: designTokens.spacing.unit,
  shape: {
    borderRadius: designTokens.radii.fine,
  },
  shadows: [
    'none',
    designTokens.shadows.low,
    designTokens.shadows.low,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.medium,
    designTokens.shadows.book,
    designTokens.shadows.book,
    designTokens.shadows.book,
    designTokens.shadows.book,
  ],
  components,
});
