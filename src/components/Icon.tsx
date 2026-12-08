import { Text } from 'react-native';

import { isRTL } from '@/i18n/languages';
import { useSettings } from '@/lib/settings';
import codepoints from './icon-codepoints.json';

type Glyph = keyof typeof codepoints;

// One family everywhere: Material Symbols Rounded, filled. Each name maps
// to a glyph; `mirrors` marks the ones that point the way the text reads.
const icons = {
  settings: { glyph: 'settings', mirrors: false },
  search: { glyph: 'search', mirrors: false },
  forward: { glyph: 'chevron_right', mirrors: true },
  back: { glyph: 'chevron_left', mirrors: true },
  check: { glyph: 'check', mirrors: false },
  menu: { glyph: 'menu', mirrors: false },
  bookmark: { glyph: 'bookmark', mirrors: false },
  mushaf: { glyph: 'menu_book', mirrors: false },
  hifz: { glyph: 'bookmarks', mirrors: false },
  listen: { glyph: 'headphones', mirrors: false },
  progress: { glyph: 'bar_chart', mirrors: false },
  mic: { glyph: 'mic', mirrors: false },
  mistakes: { glyph: 'error', mirrors: false },
  view: { glyph: 'auto_stories', mirrors: false },
  hide: { glyph: 'visibility_off', mirrors: false },
  streak: { glyph: 'local_fire_department', mirrors: false },
  theme: { glyph: 'contrast', mirrors: false },
  tajweed: { glyph: 'palette', mirrors: false },
  fontSize: { glyph: 'format_size', mirrors: false },
  haptics: { glyph: 'vibration', mirrors: false },
  feedback: { glyph: 'graphic_eq', mirrors: false },
  speed: { glyph: 'speed', mirrors: false },
  repeat: { glyph: 'repeat', mirrors: true },
  download: { glyph: 'download', mirrors: false },
  translation: { glyph: 'translate', mirrors: false },
  reciter: { glyph: 'record_voice_over', mirrors: true },
  recitation: { glyph: 'mic', mirrors: false },
  language: { glyph: 'globe', mirrors: false },
  info: { glyph: 'info', mirrors: false },
  privacy: { glyph: 'lock', mirrors: false },
  licences: { glyph: 'description', mirrors: false },
  code: { glyph: 'code', mirrors: false },
  version: { glyph: 'tag', mirrors: false },
} as const satisfies Record<string, { glyph: Glyph; mirrors: boolean }>;

export type IconName = keyof typeof icons;

type Props = { name: IconName; size?: number; color: string };

export function Icon({ name, size = 24, color }: Props) {
  const rtl = useSettings((s) => isRTL(s.language));
  const { glyph, mirrors } = icons[name];
  return (
    <Text
      testID={`icon-${name}`}
      accessible={false}
      allowFontScaling={false}
      style={{
        fontFamily: 'AlloIcons',
        fontSize: size,
        lineHeight: size,
        width: size,
        height: size,
        textAlign: 'center',
        color,
        transform: mirrors && rtl ? [{ scaleX: -1 }] : undefined,
      }}
    >
      {String.fromCodePoint(codepoints[glyph])}
    </Text>
  );
}
