import { useCallback } from 'react';

import { useT } from '@/i18n';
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

type Counted = 'ayahs' | 'pages' | 'juzs';

// "7 ayahs" in the interface language, with the right Arabic plural form and
// the digits the reader chose.
export function useCount() {
  const { t } = useT();
  const num = useNumber();
  return useCallback(
    (what: Counted, n: number) => t(`count.${what}`, { count: n, n: num(n) }),
    [t, num],
  );
}
