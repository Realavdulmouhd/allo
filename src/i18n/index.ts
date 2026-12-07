import { createInstance, type TFunction } from 'i18next';
import { useMemo } from 'react';

import { settingsStore, useSettings } from '@/lib/settings';
import ar from './locales/ar.json';
import en from './locales/en.json';
import ha from './locales/ha.json';
import type { Language } from './languages';

const i18n = createInstance();

void i18n.init({
  resources: { ar: { translation: ar }, en: { translation: en }, ha: { translation: ha } },
  lng: settingsStore.getState().language,
  fallbackLng: 'en',
  initAsync: false,
  interpolation: { escapeValue: false },
});

settingsStore.subscribe((state, prev) => {
  if (state.language !== prev.language) void i18n.changeLanguage(state.language);
});

// Components translate with the language they render, not the global one,
// so a web page hydrates in the language it was prerendered in.
export function useT(): { t: TFunction; language: Language } {
  const language = useSettings((s) => s.language);
  const t = useMemo(() => i18n.getFixedT(language), [language]);
  return { t, language };
}

export default i18n;
