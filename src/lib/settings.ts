import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import { createStore } from 'zustand/vanilla';
import { createJSONStorage, persist } from 'zustand/middleware';

import { detectLanguage, type Language } from '@/i18n/languages';
import { DEFAULT_RECITER, type ReciterId } from '@/data/reciters';
import type { ThemeName } from '@/theme/tokens';
import { kvStorage } from './storage';

export type ThemeChoice = ThemeName | 'system';

type Saved = {
  language: Language;
  theme: ThemeChoice;
  // Arabic-Indic digits (٠١٢) in the Arabic interface.
  arabicDigits: boolean;
  haptics: boolean;
  // Paper texture on the light themes.
  grain: boolean;
  reciter: ReciterId;
  onboarded: boolean;
  // Last page opened in the Mushaf; null until the reader opens one.
  lastPage: number | null;
};

export type SettingsState = Saved & {
  setLanguage: (language: Language) => void;
  setTheme: (theme: ThemeChoice) => void;
  set: (patch: Partial<Saved>) => void;
};

export const settingsStore = createStore<SettingsState>()(
  persist(
    (set) => ({
      language: detectLanguage(),
      theme: 'system',
      arabicDigits: true,
      haptics: true,
      grain: true,
      reciter: DEFAULT_RECITER,
      onboarded: false,
      lastPage: null,
      setLanguage: (language) => set({ language }),
      setTheme: (theme) => set({ theme }),
      set: (patch) => set(patch),
    }),
    {
      name: 'allo.settings',
      version: 1,
      storage: createJSONStorage(() => kvStorage),
      partialize: ({
        language,
        theme,
        arabicDigits,
        haptics,
        grain,
        reciter,
        onboarded,
        lastPage,
      }) => ({
        language,
        theme,
        arabicDigits,
        haptics,
        grain,
        reciter,
        onboarded,
        lastPage,
      }),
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
  arabicDigits: true,
  grain: true,
  // The home page is what gets prerendered; first-time visitors move on to
  // onboarding once the page is live.
  onboarded: true,
  lastPage: null,
};

export function useSettings<T>(selector: (state: SettingsState) => T): T {
  return useSyncExternalStore(
    settingsStore.subscribe,
    () => selector(settingsStore.getState()),
    () => selector(Platform.OS === 'web' ? prerenderState : settingsStore.getState()),
  );
}
