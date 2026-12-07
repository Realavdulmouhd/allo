import { Platform } from 'react-native';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { detectLanguage, type Language } from '@/i18n/languages';
import type { ThemeName } from '@/theme/tokens';
import { kvStorage } from './storage';

export type ThemeChoice = ThemeName | 'system';

type SettingsState = {
  language: Language;
  theme: ThemeChoice;
  setLanguage: (language: Language) => void;
  setTheme: (theme: ThemeChoice) => void;
};

const STORAGE_KEY = 'allo.settings';

// Web pages are rendered ahead of time in Arabic. The first client render
// must match that HTML exactly, so on the web saved settings load only after
// hydration. Screens call hydrateWebSettings from an effect, which React runs
// only after that screen's server HTML has been hydrated.
const isWeb = Platform.OS === 'web';

export const useSettings = create<SettingsState>()(
  persist(
    (set) => ({
      language: isWeb ? 'ar' : detectLanguage(),
      theme: 'system',
      setLanguage: (language) => set({ language }),
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => kvStorage),
      partialize: ({ language, theme }) => ({ language, theme }),
      skipHydration: isWeb,
    },
  ),
);

let webHydrationStarted = false;

export async function hydrateWebSettings() {
  if (!isWeb || webHydrationStarted) return;
  webHydrationStarted = true;
  const firstVisit = kvStorage.getItem(STORAGE_KEY) === null;
  await useSettings.persist.rehydrate();
  if (firstVisit) useSettings.getState().setLanguage(detectLanguage());
}
