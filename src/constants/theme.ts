export const theme = {
  colors: {
    primary: '#2563EB',
    secondary: '#1D4ED8',
    success: '#10B981',
    warning: '#F59E0B',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#0F172A',
    muted: '#64748B',
  },
  animation: {
    fast: 150,
    normal: 200,
  },
} as const;

export type ThemeColors = (typeof theme)['colors'];
