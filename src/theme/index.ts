import { useSyncExternalStore } from 'react';
import { Appearance, Platform } from 'react-native';

import { useSettings } from '@/lib/settings';
import { themes, type ThemeName } from './tokens';

export * from './tokens';
export * from './typography';

const subscribe = (onChange: () => void) => {
  const sub = Appearance.addChangeListener(onChange);
  return () => sub.remove();
};

// Web pages are prerendered in the light scheme. While React hydrates it
// reads that same scheme, then re-renders with the phone's, so a phone in
// dark mode gets no hydration mismatch.
function useSystemScheme() {
  return useSyncExternalStore(
    subscribe,
    () => Appearance.getColorScheme(),
    () => (Platform.OS === 'web' ? 'light' : Appearance.getColorScheme()),
  );
}

export function useTheme() {
  const system = useSystemScheme();
  const choice = useSettings((s) => s.theme);
  const name: ThemeName = choice === 'system' ? (system === 'dark' ? 'dark' : 'paper') : choice;
  return { name, colors: themes[name] };
}
