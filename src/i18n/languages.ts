import { getLocales } from 'expo-localization';

// Order matters: this is the order shown in the language picker.
export const LANGUAGES = ['ar', 'en', 'ha'] as const;
export type Language = (typeof LANGUAGES)[number];

export const RTL_LANGUAGES: readonly Language[] = ['ar'];

// Each language is named in its own script so a user can find theirs
// whatever language the screen is currently in.
export const LANGUAGE_NAMES: Record<Language, string> = {
  ar: 'العربية',
  en: 'English',
  ha: 'Hausa',
};

export function isRTL(lang: Language): boolean {
  return RTL_LANGUAGES.includes(lang);
}

export function isLanguage(code: string | null | undefined): code is Language {
  return !!code && (LANGUAGES as readonly string[]).includes(code);
}

export function detectLanguage(): Language {
  for (const locale of getLocales()) {
    if (isLanguage(locale.languageCode)) return locale.languageCode;
  }
  return 'en';
}
