import { SymbolView } from 'expo-symbols';
import light from 'expo-symbols/androidWeights/light';

import { isRTL } from '@/i18n/languages';
import { useSettings } from '@/lib/settings';

const symbols = {
  settings: { ios: 'gearshape', material: 'settings', mirrors: false },
  search: { ios: 'magnifyingglass', material: 'search', mirrors: false },
  forward: { ios: 'chevron.forward', material: 'chevron_right', mirrors: true },
  check: { ios: 'checkmark', material: 'check', mirrors: false },
} as const;

export type IconName = keyof typeof symbols;

type Props = { name: IconName; size?: number; color: string };

// Arrows and chevrons point the way the text reads, so they flip in RTL.
// SF Symbols' "forward" glyphs flip by themselves; Material ones do not.
export function Icon({ name, size = 24, color }: Props) {
  const rtl = useSettings((s) => isRTL(s.language));
  const symbol = symbols[name];
  const flip = symbol.mirrors && rtl;
  return (
    <SymbolView
      name={{ ios: symbol.ios, android: symbol.material, web: symbol.material }}
      weight={{ ios: 'light', android: light }}
      size={size}
      tintColor={color}
      style={flip ? { transform: [{ scaleX: -1 }] } : undefined}
    />
  );
}
