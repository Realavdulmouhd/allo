import { useColorScheme } from 'react-native';

import { useSettings } from '@/lib/settings';
import { fontsFor } from './fonts';
import { themes, type ThemeName } from './tokens';

export * from './tokens';

export function useTheme() {
  const system = useColorScheme();
  const choice = useSettings((s) => s.theme);
  const lang = useSettings((s) => s.language);
  const name: ThemeName = choice === 'system' ? (system === 'dark' ? 'dark' : 'sepia') : choice;
  return { name, colors: themes[name], fonts: fontsFor(lang) };
}
