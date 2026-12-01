// Воробей Ілля, група IT-31
import { useColorScheme } from 'react-native';

export function useTheme() {
  const scheme = useColorScheme();
  const isDark = scheme === 'dark';

  return {
    isDark,
    background: isDark ? '#111827' : '#f3f4f6',
    card: isDark ? '#1f2937' : '#ffffff',
    text: isDark ? '#f9fafb' : '#111827',
    border: isDark ? '#374151' : '#d1d5db',
    gray: isDark ? '#9ca3af' : '#6b7280',
    green: isDark ? '#4ade80' : '#15803d',
    red: isDark ? '#f87171' : '#b91c1c',
  };
}
