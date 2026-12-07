import { I18nManager } from 'react-native';
import * as Updates from 'expo-updates';

import { isRTL, type Language } from './languages';

// React Native fixes layout direction when the app starts, so moving
// between an RTL and an LTR language needs a restart.
export function needsRestart(from: Language, to: Language): boolean {
  return isRTL(from) !== isRTL(to);
}

export async function restartInDirectionOf(lang: Language): Promise<void> {
  const rtl = isRTL(lang);
  I18nManager.allowRTL(rtl);
  I18nManager.forceRTL(rtl);
  try {
    await Updates.reloadAsync();
  } catch {
    const { DevSettings } = await import('react-native');
    DevSettings.reload();
  }
}

// Corrects a mismatch left by an OS-level language change.
export function matchDirectionOnLaunch(lang: Language): void {
  if (I18nManager.isRTL !== isRTL(lang)) void restartInDirectionOf(lang);
}

export function applyDocumentDirection(_lang: Language): void {}
