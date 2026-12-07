import { isRTL, type Language } from './languages';

// On the web, direction follows the dir attribute, so no reload is needed.
export async function applyDirection(lang: Language): Promise<boolean> {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRTL(lang) ? 'rtl' : 'ltr';
  }
  return false;
}
