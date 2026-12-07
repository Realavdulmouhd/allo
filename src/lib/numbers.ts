import { useCallback } from 'react';

import type { Language } from '@/i18n/languages';
import { useSettings } from './settings';

const ARABIC_INDIC = '٠١٢٣٤٥٦٧٨٩';

export function formatNumber(n: number, language: Language, arabicDigits: boolean): string {
  const s = String(n);
  if (language !== 'ar' || !arabicDigits) return s;
  return s.replace(/[0-9]/g, (d) => ARABIC_INDIC[Number(d)]);
}

export function useNumber() {
  const language = useSettings((s) => s.language);
  const arabicDigits = useSettings((s) => s.arabicDigits);
  return useCallback(
    (n: number) => formatNumber(n, language, arabicDigits),
    [language, arabicDigits],
  );
}
