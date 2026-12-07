import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

import { settingsStore } from './settings';

// One light tick per committed choice: a tab, a segment, a swatch. Always
// paired with a visible change, never the only feedback.
export function tick(): void {
  if (Platform.OS === 'web' || !settingsStore.getState().haptics) return;
  void Haptics.selectionAsync();
}
