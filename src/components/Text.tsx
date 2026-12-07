import { Children, isValidElement, type ReactNode } from 'react';
import { Text as RNText, type TextProps } from 'react-native';

import { fontFor, scriptOf, typeScale, useTheme, type Script, type TextVariant } from '@/theme';

type Props = TextProps & {
  variant?: TextVariant;
  weight?: 'regular' | 'bold';
  tone?: 'default' | 'muted' | 'primary' | 'accent' | 'onPrimary';
  // Override when the string itself does not tell, e.g. an empty label.
  script?: Script;
};

function plainText(children: ReactNode): string {
  return Children.toArray(children)
    .map((c) =>
      typeof c === 'string' || typeof c === 'number' ? String(c) : isValidElement(c) ? '' : '',
    )
    .join('');
}

// The font follows the script of the string, not the UI language: "العربية"
// in the English language list still gets the Arabic face.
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
  const s = script ?? scriptOf(plainText(children));
  const { size, lineHeight } = typeScale[s][variant];
  const color = {
    default: colors.text,
    muted: colors.textMuted,
    primary: colors.primary,
    accent: colors.accent,
    onPrimary: colors.onPrimary,
  }[tone];

  return (
    <RNText
      {...rest}
      maxFontSizeMultiplier={2}
      style={[
        { color, fontFamily: fontFor(s, variant, weight), fontSize: size, lineHeight },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}
