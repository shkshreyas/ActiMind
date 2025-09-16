export const Colors = {
  // Primary colors
  primary: {
    50: '#ECFDF5',
    100: '#D1FAE5',
    200: '#A7F3D0',
    300: '#6EE7B7',
    400: '#34D399',
    500: '#10B981',
    600: '#059669',
    700: '#047857',
    800: '#065F46',
    900: '#064E3B',
  },
  
  // Secondary colors
  secondary: {
    50: '#F0F9FF',
    100: '#E0F2FE',
    200: '#BAE6FD',
    300: '#7DD3FC',
    400: '#38BDF8',
    500: '#0EA5E9',
    600: '#0284C7',
    700: '#0369A1',
    800: '#075985',
    900: '#0C4A6E',
  },
  
  // Accent colors
  accent: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F',
  },
  
  // Status colors
  success: {
    50: '#ECFDF5',
    100: '#D1FAE5',
    500: '#10B981',
    600: '#059669',
  },
  
  warning: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    500: '#F59E0B',
    600: '#D97706',
  },
  
  error: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    500: '#EF4444',
    600: '#DC2626',
  },
  
  // Neutral colors
  neutral: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#E5E5E5',
    300: '#D4D4D4',
    400: '#A3A3A3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
  
  // Dark theme colors
  dark: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',
  },
  
  // Glassmorphism colors
  glass: {
    light: 'rgba(255, 255, 255, 0.1)',
    medium: 'rgba(255, 255, 255, 0.2)',
    dark: 'rgba(0, 0, 0, 0.1)',
  },
  
  // Gradient presets
  gradients: {
    primary: ['#10B981', '#059669'],
    secondary: ['#0EA5E9', '#0284C7'],
    accent: ['#F59E0B', '#D97706'],
    danger: ['#EF4444', '#DC2626'],
    purple: ['#8B5CF6', '#7C3AED'],
    ocean: ['#0F172A', '#1E293B'],
    aurora: ['#10B981', '#0EA5E9', '#8B5CF6'],
  },
};

export const getThemeColors = (isDark: boolean = true) => ({
  background: isDark ? Colors.dark[900] : Colors.neutral[50],
  surface: isDark ? Colors.dark[800] : Colors.neutral[100],
  text: {
    primary: isDark ? '#FFFFFF' : Colors.neutral[900],
    secondary: isDark ? Colors.dark[400] : Colors.neutral[600],
    tertiary: isDark ? Colors.dark[500] : Colors.neutral[500],
  },
  border: isDark ? Colors.dark[700] : Colors.neutral[200],
  overlay: isDark ? 'rgba(0, 0, 0, 0.7)' : 'rgba(255, 255, 255, 0.7)',
});