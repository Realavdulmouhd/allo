import { useColorScheme } from 'react-native';

import { useSettings } from '@/lib/settings';
import { themes, type ThemeName } from './tokens';

export * from './tokens';
export * from './typography';

export function useTheme() {
  const system = useColorScheme();
  const choice = useSettings((s) => s.theme);
  const name: ThemeName = choice === 'system' ? (system === 'dark' ? 'dark' : 'paper') : choice;
  return { name, colors: themes[name] };
}
