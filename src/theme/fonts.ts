import type { Language } from '@/i18n/languages';

export const uiFonts = {
  arabic: { regular: 'IBMPlexSansArabic_400Regular', bold: 'IBMPlexSansArabic_600SemiBold' },
  latin: { regular: 'Inter_400Regular', bold: 'Inter_600SemiBold' },
} as const;

export function fontsFor(lang: Language) {
  return lang === 'ar' ? uiFonts.arabic : uiFonts.latin;
}
