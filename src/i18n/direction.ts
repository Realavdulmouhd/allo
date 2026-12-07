import { I18nManager } from 'react-native';
import * as Updates from 'expo-updates';

import { isRTL, type Language } from './languages';

// React Native fixes layout direction when the JS bundle starts, so a change
// between LTR and RTL only takes effect after a reload. Returns true when a
// reload was triggered.
export async function applyDirection(lang: Language): Promise<boolean> {
  const rtl = isRTL(lang);
  if (I18nManager.isRTL === rtl) return false;
  I18nManager.allowRTL(rtl);
  I18nManager.forceRTL(rtl);
  try {
    await Updates.reloadAsync();
  } catch {
    // Development builds without expo-updates enabled cannot reload this way.
    const { DevSettings } = await import('react-native');
    DevSettings.reload();
  }
  return true;
}
