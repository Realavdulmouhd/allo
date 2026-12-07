import { Stack, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import Animated, { FadeIn, ReduceMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LanguagePicker } from '@/components/LanguagePicker';
import { ReciterList } from '@/components/ReciterList';
import { Text } from '@/components/Text';
import { ThemeSwatches } from '@/components/ThemeSwatches';
import { TopBar } from '@/components/TopBar';
import { useT } from '@/i18n';
import { useNumber } from '@/lib/numbers';
import { settingsStore } from '@/lib/settings';
import { contentMaxWidth, radius, space, touchTarget, useTheme } from '@/theme';

const STEPS = ['language', 'look', 'reciter'] as const;

export default function Onboarding() {
  const { t } = useT();
  const { colors } = useTheme();
  const num = useNumber();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [step, setStep] = useState(0);
  const last = step === STEPS.length - 1;

  function finish() {
    settingsStore.getState().set({ onboarded: true });
    router.replace('/');
  }

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />
      <TopBar
        start={
          <Pressable
            testID="onboarding-skip"
            accessibilityRole="button"
            onPress={finish}
            hitSlop={8}
            style={{ height: touchTarget, justifyContent: 'center', paddingHorizontal: space.sm }}
          >
            <Text tone="muted" numberOfLines={1}>
              {t('onboarding.skip')}
            </Text>
          </Pressable>
        }
        title={<Dots step={step} />}
      />
      <ScrollView
        contentContainerStyle={{
          padding: space.lg,
          gap: space.lg,
          width: '100%',
          maxWidth: contentMaxWidth,
          alignSelf: 'center',
        }}
      >
        <Animated.View
          key={step}
          entering={FadeIn.duration(200).reduceMotion(ReduceMotion.Never)}
          style={{ gap: space.lg }}
        >
          <View style={{ gap: space.xs }}>
            <Text variant="caption" tone="accent" weight="bold">
              {t('onboarding.step', { n: num(step + 1), total: num(STEPS.length) })}
            </Text>
            <Text variant="headline" weight="bold" accessibilityRole="header">
              {t(`onboarding.${STEPS[step]}`)}
            </Text>
          </View>
          {STEPS[step] === 'language' && <LanguagePicker />}
          {STEPS[step] === 'look' && <ThemeSwatches />}
          {STEPS[step] === 'reciter' && <ReciterList limit={5} />}
        </Animated.View>
      </ScrollView>
      <View
        style={{
          padding: space.lg,
          paddingBottom: space.lg + insets.bottom,
          width: '100%',
          maxWidth: contentMaxWidth,
          alignSelf: 'center',
        }}
      >
        <Pressable
          testID="onboarding-next"
          accessibilityRole="button"
          onPress={() => (last ? finish() : setStep(step + 1))}
          style={({ pressed }) => ({
            minHeight: touchTarget + space.sm,
            borderRadius: radius.pill,
            backgroundColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
            transform: [{ scale: pressed ? 0.97 : 1 }],
          })}
        >
          <Text tone="onPrimary" weight="bold">
            {t(last ? 'onboarding.start' : 'onboarding.next')}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

function Dots({ step }: { step: number }) {
  const { colors } = useTheme();
  return (
    <View accessible={false} style={{ flexDirection: 'row', gap: space.sm }}>
      {STEPS.map((s, i) => (
        <View
          key={s}
          style={{
            width: i === step ? 20 : 6,
            height: 6,
            borderRadius: 3,
            backgroundColor: i <= step ? colors.primary : colors.border,
          }}
        />
      ))}
    </View>
  );
}
