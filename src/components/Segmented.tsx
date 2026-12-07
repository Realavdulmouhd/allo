import { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { tick } from '@/lib/haptics';
import { radius, space, useTheme } from '@/theme';
import { Text } from './Text';

const SPRING = { duration: 300, dampingRatio: 0.8, reduceMotion: ReduceMotion.System };

type Props<T extends string> = {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

export function Segmented<T extends string>({ label, options, value, onChange }: Props<T>) {
  const { colors } = useTheme();
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={label}
      style={{
        flexDirection: 'row',
        backgroundColor: colors.sunken,
        borderRadius: radius.pill,
        padding: 3,
      }}
    >
      {options.map((o) => (
        <Segment
          key={o.value}
          label={o.label}
          selected={o.value === value}
          onPress={() => {
            if (o.value === value) return;
            tick();
            onChange(o.value);
          }}
        />
      ))}
    </View>
  );
}

function Segment({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  const on = useSharedValue(selected ? 1 : 0);
  useEffect(() => {
    on.set(withSpring(selected ? 1 : 0, SPRING));
  }, [selected, on]);
  const pill = useAnimatedStyle(() => ({
    opacity: on.get(),
    transform: [{ scale: 0.94 + 0.06 * on.get() }],
  }));
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={{
        flex: 1,
        minHeight: 40,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: space.sm,
      }}
    >
      <Animated.View
        style={[
          {
            position: 'absolute',
            inset: 0,
            borderRadius: radius.pill,
            backgroundColor: colors.surface,
            borderWidth: 1,
            borderColor: colors.border,
          },
          pill,
        ]}
      />
      <Text
        weight={selected ? 'bold' : 'regular'}
        tone={selected ? 'default' : 'muted'}
        numberOfLines={1}
      >
        {label}
      </Text>
    </Pressable>
  );
}
