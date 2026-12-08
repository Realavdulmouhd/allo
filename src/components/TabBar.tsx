import type { BottomTabBarProps } from 'expo-router/tabs';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { tick } from '@/lib/haptics';
import { space, useTheme } from '@/theme';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

const ICONS: Record<string, IconName> = {
  index: 'mushaf',
  hifz: 'hifz',
  listen: 'listen',
  progress: 'progress',
};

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
        backgroundColor: colors.surface,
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
  const color = focused ? colors.accent : colors.textMuted;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="tab"
      aria-selected={focused}
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        alignItems: 'center',
        gap: 2,
        minHeight: 52,
        justifyContent: 'center',
        opacity: pressed ? 0.7 : 1,
      })}
    >
      <Icon name={icon} size={26} color={color} />
      <Text
        variant="caption"
        weight={focused ? 'bold' : 'regular'}
        numberOfLines={1}
        maxFontSizeMultiplier={1.3}
        style={{ color, textAlign: 'center' }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
