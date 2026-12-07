import { Pressable } from 'react-native';

import { radius, space, useTheme } from '@/theme';
import { Text } from './Text';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
  lang?: string;
};

export function Chip({ label, selected, onPress, lang }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLanguage={lang}
      hitSlop={6}
      style={({ pressed }) => ({
        paddingVertical: space.sm,
        paddingHorizontal: space.md,
        borderRadius: radius.pill,
        borderWidth: 1,
        borderColor: selected ? colors.primary : colors.border,
        backgroundColor: selected ? colors.primary : 'transparent',
        opacity: pressed ? 0.8 : 1,
        minHeight: 44,
        justifyContent: 'center',
      })}
    >
      <Text
        weight={selected ? 'bold' : 'regular'}
        style={{ color: selected ? colors.onPrimary : colors.text }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
