import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import ar from './locales/ar.json';
import en from './locales/en.json';
import ha from './locales/ha.json';
import type { Language } from './languages';

export const resources = {
  ar: { translation: ar },
  en: { translation: en },
  ha: { translation: ha },
};

const i18n = createInstance();

export function initI18n(lng: Language) {
  if (i18n.isInitialized) {
    if (i18n.language !== lng) void i18n.changeLanguage(lng);
    return i18n;
  }
  void i18n.use(initReactI18next).init({
    resources,
    lng,
    fallbackLng: 'en',
    initAsync: false,
    interpolation: { escapeValue: false },
  });
  return i18n;
}

export default i18n;
