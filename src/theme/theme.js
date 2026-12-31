import { MD3LightTheme } from 'react-native-paper';

export const COLORS = {
  background: '#FBF4EA',
  surface: '#F4E9D8',
  surfaceLight: '#FFFDF9',
  surfaceMuted: '#EFE2CE',
  primary: '#6E1B2B',
  primaryDark: '#4D101C',
  primarySoft: '#8A2B3D',
  accent: '#C49A6C',
  accentLight: '#E7D5BE',
  textPrimary: '#2A1A17',
  textSecondary: '#76625B',
  textOnPrimary: '#FFF9F2',
  border: '#E2D3BE',
  success: '#2E6F40',
  danger: '#B3261E',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
};

export const RADIUS = {
  sm: 8,
  md: 14,
  lg: 20,
  pill: 999,
};

export const natyamPaperTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: COLORS.primary,
    onPrimary: COLORS.textOnPrimary,
    primaryContainer: COLORS.accentLight,
    onPrimaryContainer: COLORS.textPrimary,
    secondary: COLORS.accent,
    onSecondary: COLORS.textPrimary,
    background: COLORS.background,
    surface: COLORS.surfaceLight,
    surfaceVariant: COLORS.surface,
    onSurface: COLORS.textPrimary,
    onSurfaceVariant: COLORS.textSecondary,
    outline: COLORS.border,
    error: COLORS.danger,
  },
};
