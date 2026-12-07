import { SymbolView } from 'expo-symbols';
import light from 'expo-symbols/androidWeights/light';

import { isRTL } from '@/i18n/languages';
import { useSettings } from '@/lib/settings';

const symbols = {
  settings: { ios: 'gearshape', material: 'settings', mirrors: false },
  search: { ios: 'magnifyingglass', material: 'search', mirrors: false },
  forward: { ios: 'chevron.right', material: 'chevron_right', mirrors: true },
  back: { ios: 'chevron.left', material: 'chevron_left', mirrors: true },
  check: { ios: 'checkmark', material: 'check', mirrors: false },
  mushaf: { ios: 'book', material: 'menu_book', mirrors: false },
  hifz: { ios: 'mic', material: 'mic', mirrors: false },
  listen: { ios: 'headphones', material: 'headphones', mirrors: false },
  progress: { ios: 'chart.bar', material: 'bar_chart', mirrors: false },
  theme: { ios: 'paintpalette', material: 'palette', mirrors: false },
  digits: { ios: 'textformat.123', material: '123', mirrors: false },
  haptics: { ios: 'iphone.radiowaves.left.and.right', material: 'vibration', mirrors: false },
  grain: { ios: 'circle.grid.3x3', material: 'grain', mirrors: false },
  reciter: { ios: 'person.wave.2', material: 'record_voice_over', mirrors: false },
  recitation: { ios: 'waveform', material: 'graphic_eq', mirrors: false },
  language: { ios: 'globe', material: 'language', mirrors: false },
  info: { ios: 'info.circle', material: 'info', mirrors: false },
  privacy: { ios: 'lock', material: 'lock', mirrors: false },
  licences: { ios: 'doc.text', material: 'description', mirrors: false },
  code: { ios: 'chevron.left.forwardslash.chevron.right', material: 'code', mirrors: false },
  version: { ios: 'number', material: 'tag', mirrors: false },
} as const;

export type IconName = keyof typeof symbols;

type Props = { name: IconName; size?: number; color: string };

// Arrows and chevrons point the way the text reads, so they flip in RTL.
// SF Symbols' "forward" glyphs flip with the device language, not the app's,
// so every platform uses fixed glyphs and flips them here.
export function Icon({ name, size = 24, color }: Props) {
  const rtl = useSettings((s) => isRTL(s.language));
  const symbol = symbols[name];
  const flip = symbol.mirrors && rtl;
  return (
    <SymbolView
      testID={`icon-${name}`}
      name={{ ios: symbol.ios, android: symbol.material, web: symbol.material }}
      weight={{ ios: 'light', android: light }}
      size={size}
      tintColor={color}
      style={flip ? { transform: [{ scaleX: -1 }] } : undefined}
    />
  );
}
