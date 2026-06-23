import { useColorScheme } from 'react-native';

export const lightTheme = {
  colors: {
    background: '#f8fafc',
    surface: '#ffffff',
    primary: '#4f46e5',
    text: '#0f172a',
    textMuted: '#64748b',
    border: '#e2e8f0',
    danger: '#ef4444',
    success: '#10b981',
  },
  spacing: {
    s: 8,
    m: 16,
    l: 24,
    xl: 32,
  },
  borderRadius: {
    s: 4,
    m: 8,
    l: 12,
    round: 9999,
  }
};

export const darkTheme = {
  ...lightTheme,
  colors: {
    background: '#09090b',
    surface: '#18181b',
    primary: '#6366f1',
    text: '#f8fafc',
    textMuted: '#94a3b8',
    border: '#27272a',
    danger: '#f87171',
    success: '#34d399',
  }
};

export const useTheme = () => {
  const colorScheme = useColorScheme();
  return colorScheme === 'dark' ? darkTheme : lightTheme;
};
