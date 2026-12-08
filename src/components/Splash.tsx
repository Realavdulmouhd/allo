import { useEffect, useState } from 'react';
import { Image, StyleSheet, View, useWindowDimensions } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { useT } from '@/i18n';
import { splashTiming } from '@/lib/splash';
import { space, useTheme } from '@/theme';
import { Text } from './Text';

const BASMALA = require('../../assets/images/basmala.png');
const RATIO = 1133 / 273;
const EASE = Easing.out(Easing.cubic);

// Takes over from the native splash, which shows only the page colour, so
// the hand-over has no flash. It sits above the app and lets touches through
// once it starts to leave.
export function Splash() {
  const { t } = useT();
  const { colors } = useTheme();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const timing = splashTiming(useReducedMotion());
  const [gone, setGone] = useState(false);
  const shown = useSharedValue(0);
  const layer = useSharedValue(1);

  useEffect(() => {
    shown.set(withTiming(1, { duration: timing.fadeIn, easing: EASE }));
    layer.set(
      withDelay(
        timing.fadeIn + timing.hold,
        withTiming(0, { duration: timing.fadeOut }, (done) => {
          if (done) scheduleOnRN(setGone, true);
        }),
      ),
    );
  }, [shown, layer, timing.fadeIn, timing.hold, timing.fadeOut]);

  const basmala = useAnimatedStyle(() => ({
    opacity: shown.get(),
    transform: [{ scale: timing.fromScale + (1 - timing.fromScale) * shown.get() }],
  }));
  const fade = useAnimatedStyle(() => ({ opacity: layer.get() }));

  if (gone) return null;
  const basmalaWidth = Math.min(width * 0.6, 420);

  return (
    <Animated.View
      testID="splash"
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[StyleSheet.absoluteFill, { backgroundColor: colors.background }, fade]}
    >
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View style={basmala}>
          <Image
            source={BASMALA}
            resizeMode="contain"
            style={{ width: basmalaWidth, height: basmalaWidth / RATIO, tintColor: colors.text }}
          />
        </Animated.View>
      </View>
      <View
        style={{ alignItems: 'center', gap: space.xs, paddingBottom: insets.bottom + space.xl }}
      >
        <Text variant="title" weight="bold">
          Allo
        </Text>
        <Text tone="muted">{t('app.tagline')}</Text>
      </View>
    </Animated.View>
  );
}
