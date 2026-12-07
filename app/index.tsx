import { Link, Stack } from 'expo-router';
import { BRAND } from '@/brand';
import { useT } from '@/i18n';
import { Pressable, View } from 'react-native';

import { LanguagePicker } from '@/components/LanguagePicker';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { radius, space, useTheme } from '@/theme';

export default function Home() {
  const { t } = useT();
  const { colors } = useTheme();

  return (
    <Screen>
      <Stack.Screen
        options={{
          title: '',
          headerRight: () => (
            <Link href="/settings" asChild>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t('settings.open')}
                hitSlop={12}
                style={{ paddingHorizontal: space.md }}
              >
                <Text weight="bold" style={{ color: colors.primary }}>
                  {t('settings.title')}
                </Text>
              </Pressable>
            </Link>
          ),
        }}
      />
      <View style={{ alignItems: 'center', gap: space.sm, marginTop: space.xxl }}>
        <Text
          variant="display"
          weight="bold"
          accessibilityRole="header"
          style={{ color: colors.primary }}
        >
          {BRAND.latin}
        </Text>
        <Text variant="title" tone="muted">
          {t('app.tagline')}
        </Text>
      </View>

      <LanguagePicker />

      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: radius.lg,
          padding: space.lg,
          gap: space.md,
        }}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: true }}
          disabled
          style={{
            backgroundColor: colors.primary,
            borderRadius: radius.md,
            paddingVertical: space.md,
            alignItems: 'center',
            opacity: 0.6,
            minHeight: 48,
          }}
        >
          <Text weight="bold" style={{ color: colors.onPrimary }}>
            {t('home.startReading')}
          </Text>
        </Pressable>
        <Text tone="muted" variant="caption">
          {t('home.readerSoon')}
        </Text>
      </View>

      <View style={{ flex: 1 }} />
      <Text tone="muted" variant="caption" style={{ textAlign: 'center' }}>
        {t('home.practiceNote')}
      </Text>
    </Screen>
  );
}
