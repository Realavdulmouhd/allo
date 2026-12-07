import type { BottomTabBarProps } from 'expo-router/tabs';
import { useEffect } from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { tick } from '@/lib/haptics';
import { radius, space, useTheme } from '@/theme';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

const ICONS: Record<string, IconName> = {
  index: 'mushaf',
  hifz: 'hifz',
  listen: 'listen',
  progress: 'progress',
};

const SPRING = { duration: 300, dampingRatio: 0.8, reduceMotion: ReduceMotion.System };

// A plain row: React Native reverses it in right-to-left layouts, so the
// first tab sits on the start side and the order follows the reading direction.
export function TabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: 'row',
        backgroundColor: colors.background,
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingTop: space.xs,
        paddingBottom: Math.max(insets.bottom, space.sm),
        paddingHorizontal: space.xs,
      }}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const focused = state.index === index;
        return (
          <Tab
            key={route.key}
            testID={`tab-${route.name}`}
            label={String(options.title ?? route.name)}
            icon={ICONS[route.name] ?? 'mushaf'}
            focused={focused}
            onPress={() => {
              const event = emitter.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented) {
                tick();
                navigateToTab(route.key);
              }
            }}
          />
        );
      })}
    </View>
  );
}

type TabProps = {
  label: string;
  icon: IconName;
  focused: boolean;
  onPress: () => void;
  testID: string;
};

function Tab({ label, icon, focused, onPress, testID }: TabProps) {
  const { colors } = useTheme();
  const on = useSharedValue(focused ? 1 : 0);
  useEffect(() => {
    on.set(withSpring(focused ? 1 : 0, SPRING));
  }, [focused, on]);
  const pill = useAnimatedStyle(() => ({
    opacity: on.get(),
    transform: [{ scaleX: 0.6 + 0.4 * on.get() }],
  }));

  return (
    <Pressable
      testID={testID}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={label}
      onPress={onPress}
      style={{ flex: 1, alignItems: 'center', gap: 2, minHeight: 52, justifyContent: 'center' }}
    >
      <View style={{ width: 56, height: 30, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View
          style={[
            {
              position: 'absolute',
              inset: 0,
              borderRadius: radius.pill,
              backgroundColor: colors.sunken,
            },
            pill,
          ]}
        />
        <Icon name={icon} size={22} color={focused ? colors.primary : colors.textMuted} />
      </View>
      <Text
        variant="caption"
        weight={focused ? 'bold' : 'regular'}
        numberOfLines={1}
        maxFontSizeMultiplier={1.3}
        style={{ color: focused ? colors.primary : colors.textMuted, textAlign: 'center' }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
