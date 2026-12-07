import { isRTL, type Language } from './languages';

// The web follows <html dir>, so no change of language needs a restart.
export function needsRestart(_from: Language, _to: Language): boolean {
  return false;
}

export async function restartInDirectionOf(_lang: Language): Promise<void> {}

export function matchDirectionOnLaunch(_lang: Language): void {}

export function applyDocumentDirection(lang: Language): void {
  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL(lang) ? 'rtl' : 'ltr';
}
