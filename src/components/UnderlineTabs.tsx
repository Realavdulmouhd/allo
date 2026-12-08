import { Pressable, View } from 'react-native';

import { tick } from '@/lib/haptics';
import { space, touchTarget, useTheme } from '@/theme';
import { Text } from './Text';

type Option<T extends string> = { value: T; label: string };
type Props<T extends string> = {
  label: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
};

// Text tabs with an amber underline under the selected one. The row follows
// the reading direction, so the first option sits on the start side.
export function UnderlineTabs<T extends string>({ label, value, options, onChange }: Props<T>) {
  const { colors } = useTheme();
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={label}
      style={{ flexDirection: 'row', gap: space.lg }}
    >
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <Pressable
            key={o.value}
            testID={`index-${o.value}`}
            accessibilityRole="tab"
            aria-selected={selected}
            onPress={() => {
              if (selected) return;
              tick();
              onChange(o.value);
            }}
            style={{ minHeight: touchTarget, justifyContent: 'flex-end' }}
          >
            <Text
              variant="bodyLarge"
              weight="medium"
              tone={selected ? 'default' : 'muted'}
              maxFontSizeMultiplier={1.4}
              numberOfLines={1}
            >
              {o.label}
            </Text>
            <View
              style={{
                height: 3,
                borderRadius: 2,
                marginTop: space.xs,
                backgroundColor: selected ? colors.accent : 'transparent',
              }}
            />
          </Pressable>
        );
      })}
    </View>
  );
}
