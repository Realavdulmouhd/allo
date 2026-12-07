import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { tick } from '@/lib/haptics';
import { radius, space, touchTarget, useTheme } from '@/theme';
import { Icon } from './Icon';

type Props = {
  selected: boolean;
  onPress: () => void;
  label: string;
  lang?: string;
  children: ReactNode;
  testID?: string;
};

// A radio choice drawn as a card: the selected one gets a green edge and a check.
export function ChoiceTile({ selected, onPress, label, lang, children, testID }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      accessibilityLanguage={lang}
      onPress={() => {
        if (!selected) tick();
        onPress();
      }}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.md,
        minHeight: touchTarget + space.md,
        paddingHorizontal: space.md,
        paddingVertical: space.sm,
        borderRadius: radius.md,
        borderWidth: selected ? 2 : 1,
        borderColor: selected ? colors.primary : colors.border,
        backgroundColor: colors.surface,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
    >
      <View style={{ flex: 1 }}>{children}</View>
      <View style={{ width: 24, alignItems: 'center' }}>
        {selected ? <Icon name="check" size={22} color={colors.primary} /> : null}
      </View>
    </Pressable>
  );
}
