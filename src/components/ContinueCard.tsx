import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { surahOfPage } from '@/data/quranIndex';
import { useT } from '@/i18n';
import { useNumber } from '@/lib/numbers';
import { useSettings } from '@/lib/settings';
import { radius, space, touchTarget, useTheme } from '@/theme';
import { Text } from './Text';

// The last page read, or Al-Fatiha on first launch. `firstLine` is the
// page's real first line, drawn by the Mushaf renderer once the page data
// is on the phone.
export function ContinueCard({ firstLine }: { firstLine?: ReactNode }) {
  const { t, language } = useT();
  const { colors } = useTheme();
  const num = useNumber();
  const router = useRouter();
  const lastPage = useSettings((s) => s.lastPage);
  const page = lastPage ?? 1;
  const surah = surahOfPage(page);
  const action = t(lastPage ? 'home.continue' : 'home.start');
  const open = () => router.push(`/page/${page}`);

  return (
    <View
      testID="continue-card"
      style={{
        backgroundColor: colors.surface,
        borderRadius: radius.card,
        borderWidth: 1,
        borderColor: colors.border,
        padding: space.md,
        gap: space.sm,
      }}
    >
      <View
        style={{ flexDirection: 'row', alignItems: 'baseline', gap: space.sm, flexWrap: 'wrap' }}
      >
        <Text variant="title" weight="bold">
          {language === 'ar' ? surah.arabic : surah.latin}
        </Text>
        <Text tone="muted">{t('home.page', { n: num(page) })}</Text>
      </View>
      {firstLine}
      <Pressable
        testID="continue-button"
        accessibilityRole="button"
        accessibilityLabel={`${action}, ${language === 'ar' ? surah.arabic : surah.latin}`}
        onPress={open}
        style={({ pressed }) => ({
          marginTop: space.sm,
          minHeight: touchTarget,
          borderRadius: radius.pill,
          backgroundColor: colors.accent,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: space.md,
          transform: [{ scale: pressed ? 0.97 : 1 }],
        })}
      >
        <Text
          weight="bold"
          tone="onAccent"
          maxFontSizeMultiplier={1.5}
          style={{ textAlign: 'center' }}
        >
          {action}
        </Text>
      </Pressable>
    </View>
  );
}
