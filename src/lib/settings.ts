import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import { createStore } from 'zustand/vanilla';
import { createJSONStorage, persist } from 'zustand/middleware';

import { detectLanguage, type Language } from '@/i18n/languages';
import type { ThemeName } from '@/theme/tokens';
import { kvStorage } from './storage';

export type ThemeChoice = ThemeName | 'system';

export type SettingsState = {
  language: Language;
  theme: ThemeChoice;
  setLanguage: (language: Language) => void;
  setTheme: (theme: ThemeChoice) => void;
};

export const settingsStore = createStore<SettingsState>()(
  persist(
    (set) => ({
      language: detectLanguage(),
      theme: 'system',
      setLanguage: (language) => set({ language }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'allo.settings',
      version: 1,
      storage: createJSONStorage(() => kvStorage),
      partialize: ({ language, theme }) => ({ language, theme }),
    },
  ),
);

// Web pages are prerendered with these values. React uses them while it
// hydrates, then re-renders with the saved settings, so the first client
// render always matches the HTML.
const prerenderState: SettingsState = {
  ...settingsStore.getState(),
  language: 'ar',
  theme: 'system',
};

export function useSettings<T>(selector: (state: SettingsState) => T): T {
  return useSyncExternalStore(
    settingsStore.subscribe,
    () => selector(settingsStore.getState()),
    () => selector(Platform.OS === 'web' ? prerenderState : settingsStore.getState()),
  );
}
