import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { juzOfPage, surahOfPage } from '@/data/quranIndex';
import { useT } from '@/i18n';
import { useNumber } from '@/lib/numbers';
import { useSettings } from '@/lib/settings';
import { radius, space, useTheme } from '@/theme';
import { Icon } from './Icon';
import { Text } from './Text';

// First launch opens Al-Fatiha. `preview` takes the first line of the page
// once the Mushaf text ships.
export function ContinueCard({ preview }: { preview?: string }) {
  const { t, language } = useT();
  const { colors } = useTheme();
  const num = useNumber();
  const router = useRouter();
  const lastPage = useSettings((s) => s.lastPage);
  const page = lastPage ?? 1;
  const surah = surahOfPage(page);
  const meta = t('home.meta', { juz: num(juzOfPage(page)), page: num(page) });

  return (
    <Pressable
      testID="continue-card"
      accessibilityRole="button"
      accessibilityLabel={`${t(lastPage ? 'home.continue' : 'home.start')}, ${surah.arabic}, ${meta}`}
      onPress={() => router.push(`/page/${page}`)}
      style={({ pressed }) => ({
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        // The wood edge of the board.
        borderStartWidth: 4,
        borderStartColor: colors.accent,
        padding: space.md,
        gap: space.sm,
        transform: [{ scale: pressed ? 0.98 : 1 }],
      })}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
        <Text variant="caption" tone="accent" weight="bold" style={{ flex: 1 }}>
          {t(lastPage ? 'home.continue' : 'home.start')}
        </Text>
        <Icon name="forward" size={18} color={colors.accent} />
      </View>
      <Text variant="headline" weight="bold" script="arabic">
        {surah.arabic}
      </Text>
      {language !== 'ar' && <Text tone="muted">{surah.latin}</Text>}
      {preview ? (
        <Text script="arabic" variant="bodyLarge" numberOfLines={1}>
          {preview}
        </Text>
      ) : null}
      <View style={{ height: 1, backgroundColor: colors.border, marginVertical: space.xs }} />
      <Text variant="caption" tone="muted">
        {meta}
      </Text>
    </Pressable>
  );
}
