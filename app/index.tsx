import { Link, Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

import { LanguagePicker } from '@/components/LanguagePicker';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { radius, space, useTheme } from '@/theme';

export default function Home() {
  const { t } = useTranslation();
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
          size="display"
          weight="bold"
          accessibilityRole="header"
          style={{ color: colors.primary }}
        >
          {t('app.name')}
        </Text>
        <Text size="lg" muted>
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
        <Text muted size="sm">
          {t('home.readerSoon')}
        </Text>
      </View>

      <View style={{ flex: 1 }} />
      <Text muted size="sm" style={{ textAlign: 'center' }}>
        {t('home.practiceNote')}
      </Text>
    </Screen>
  );
}
