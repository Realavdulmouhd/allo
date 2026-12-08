import { Children, type ReactNode } from 'react';
import { Platform, Text as RNText, type TextProps } from 'react-native';

import { isRTL } from '@/i18n/languages';
import { useSettings } from '@/lib/settings';
import {
  fontFamilies,
  scriptOf,
  typeScale,
  useTheme,
  type Script,
  type TextVariant,
  type Weight,
} from '@/theme';

type Props = TextProps & {
  variant?: TextVariant;
  weight?: Weight;
  tone?: 'default' | 'muted' | 'accent' | 'onAccent';
  // Override when the string itself does not tell, e.g. an empty label.
  script?: Script;
};

function plainText(children: ReactNode): string {
  return Children.toArray(children)
    .map((c) => (typeof c === 'string' || typeof c === 'number' ? String(c) : ''))
    .join('');
}

// Native swaps left and right when the app runs right to left, so 'left'
// already means the start side there. The web does not swap.
export function startAlign(os: typeof Platform.OS, rtl: boolean): 'left' | 'right' {
  return os === 'web' && rtl ? 'right' : 'left';
}

// Font and base direction follow the script of the string: "العربية" in the
// English language list gets the Arabic face and reads right to left, and
// "Allo." in the Arabic interface keeps its full stop on the right. Alignment
// follows the interface, so both still start on the interface's start side.
export function Text({
  variant = 'body',
  weight = 'regular',
  tone = 'default',
  script,
  style,
  children,
  ...rest
}: Props) {
  const { colors } = useTheme();
  const rtl = useSettings((st) => isRTL(st.language));
  const s = script ?? scriptOf(plainText(children));
  const { size, lineHeight, tracking } = typeScale[s][variant];
  const color = {
    default: colors.text,
    muted: colors.textMuted,
    accent: colors.icon,
    onAccent: colors.onAccent,
  }[tone];

  return (
    <RNText
      {...rest}
      maxFontSizeMultiplier={2}
      style={[
        {
          color,
          fontFamily: fontFamilies[s][weight],
          fontSize: size,
          lineHeight,
          letterSpacing: tracking,
          writingDirection: s === 'arabic' ? 'rtl' : 'ltr',
          textAlign: startAlign(Platform.OS, rtl),
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}
