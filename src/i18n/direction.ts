import { I18nManager } from 'react-native';
import * as Updates from 'expo-updates';
import Storage from 'expo-sqlite/kv-store';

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

const AUTO_RESTART_KEY = 'allo.autoRestartAt';
// A reload takes seconds. A stamp younger than this means the last automatic
// restart did not fix the direction, and another one would loop forever.
const RETRY_AFTER_MS = 60_000;

type LaunchState = { mismatch: boolean; lastAutoRestart: number | null; now: number };

export function launchAction({ mismatch, lastAutoRestart, now }: LaunchState) {
  if (!mismatch) return 'none';
  if (lastAutoRestart !== null && now - lastAutoRestart < RETRY_AFTER_MS) return 'give-up';
  return 'restart';
}

// Corrects a mismatch left by an OS-level language change, at most once.
export function matchDirectionOnLaunch(lang: Language): void {
  const stamp = Number(Storage.getItemSync(AUTO_RESTART_KEY));
  const action = launchAction({
    mismatch: I18nManager.isRTL !== isRTL(lang),
    lastAutoRestart: stamp > 0 ? stamp : null,
    now: Date.now(),
  });
  if (action === 'restart') {
    Storage.setItemSync(AUTO_RESTART_KEY, String(Date.now()));
    void restartInDirectionOf(lang);
    return;
  }
  Storage.removeItemSync(AUTO_RESTART_KEY);
  if (action === 'give-up') {
    console.warn(`Layout direction still wrong for "${lang}" after one restart; not retrying.`);
  }
}

export function applyDocumentDirection(_lang: Language): void {}
