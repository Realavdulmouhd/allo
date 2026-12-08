import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import { createStore } from 'zustand/vanilla';
import { createJSONStorage, persist } from 'zustand/middleware';

import { detectLanguage, type Language } from '@/i18n/languages';
import { DEFAULT_RECITER, type ReciterId } from '@/data/reciters';
import type { ThemeName } from '@/theme/tokens';
import { kvStorage } from './storage';

export type ThemeChoice = ThemeName | 'system';
export type MistakeFeedback = 'vibration' | 'sound' | 'both' | 'none';

type Saved = {
  language: Language;
  theme: ThemeChoice;
  // Arabic-Indic digits (٠١٢) in the Arabic interface.
  arabicDigits: boolean;
  haptics: boolean;
  reciter: ReciterId;
  // How the app tells the reader it heard a mistake while they recite.
  mistakeFeedback: MistakeFeedback;
  // Last page opened in the Mushaf; null until the reader opens one.
  lastPage: number | null;
};

export type SettingsState = Saved & {
  setLanguage: (language: Language) => void;
  setTheme: (theme: ThemeChoice) => void;
  set: (patch: Partial<Saved>) => void;
};

const defaults: Saved = {
  language: 'ar',
  theme: 'system',
  arabicDigits: true,
  haptics: true,
  reciter: DEFAULT_RECITER,
  mistakeFeedback: 'vibration',
  lastPage: null,
};

export const settingsStore = createStore<SettingsState>()(
  persist(
    (set) => ({
      ...defaults,
      language: detectLanguage(),
      setLanguage: (language) => set({ language }),
      setTheme: (theme) => set({ theme }),
      set: (patch) => set(patch),
    }),
    {
      name: 'allo.settings',
      version: 2,
      // Version 1 stored whether onboarding was done. Onboarding is gone.
      migrate: (saved) => {
        const { onboarded: _, ...rest } = saved as Saved & { onboarded?: boolean };
        return rest as SettingsState;
      },
      storage: createJSONStorage(() => kvStorage),
      partialize: ({
        language,
        theme,
        arabicDigits,
        haptics,
        reciter,
        mistakeFeedback,
        lastPage,
      }) => ({
        language,
        theme,
        arabicDigits,
        haptics,
        reciter,
        mistakeFeedback,
        lastPage,
      }),
    },
  ),
);

// Web pages are prerendered with these values. React uses them while it
// hydrates, then re-renders with the saved settings, so the first client
// render always matches the HTML. They come from the defaults, never from
// the store: on the web the store has already read the saved settings by the
// time this module runs.
export const prerenderState: SettingsState = {
  ...settingsStore.getState(),
  ...defaults,
};

export function useSettings<T>(selector: (state: SettingsState) => T): T {
  return useSyncExternalStore(
    settingsStore.subscribe,
    () => selector(settingsStore.getState()),
    () => selector(Platform.OS === 'web' ? prerenderState : settingsStore.getState()),
  );
}
