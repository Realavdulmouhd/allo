import { Text as RNText, type TextProps } from 'react-native';

import { fontSize, useTheme } from '@/theme';

type Props = TextProps & {
  size?: keyof typeof fontSize;
  weight?: 'regular' | 'bold';
  muted?: boolean;
};

export function Text({ size = 'md', weight = 'regular', muted, style, ...rest }: Props) {
  const { colors, fonts } = useTheme();
  return (
    <RNText
      {...rest}
      maxFontSizeMultiplier={2}
      style={[
        {
          color: muted ? colors.textMuted : colors.text,
          fontFamily: fonts[weight],
          fontSize: fontSize[size],
          // Arabic script needs extra line height so harakat are not clipped.
          lineHeight: Math.round(fontSize[size] * 1.6),
          textAlign: 'auto',
          writingDirection: 'auto',
        },
        style,
      ]}
    />
  );
}
