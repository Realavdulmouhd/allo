import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';

import { ContinueCard } from '@/components/ContinueCard';
import { Icon } from '@/components/Icon';
import { MainTopBar } from '@/components/MainTopBar';
import { NumberMark } from '@/components/NumberMark';
import { StreakCard } from '@/components/StreakCard';
import { Text } from '@/components/Text';
import { UnderlineTabs } from '@/components/UnderlineTabs';
import { JUZ, PAGE_COUNT, SURAHS, surahOfPage, type Surah } from '@/data/quranIndex';
import { useT } from '@/i18n';
import { useCount, useNumber } from '@/lib/numbers';
import { contentMaxWidth, space, useTheme } from '@/theme';

type View_ = 'surah' | 'juz' | 'page';
type Row = {
  key: string;
  mark: number;
  title: string;
  titleArabic: boolean;
  sub: string;
  end?: string;
  page: number;
};

const PAGES = Array.from({ length: PAGE_COUNT }, (_, i) => i + 1);

export default function Mushaf() {
  const { t, language } = useT();
  const num = useNumber();
  const count = useCount();
  const router = useRouter();
  const [view, setView] = useState<View_>('surah');

  const surahSub = (s: Surah) =>
    [language === 'en' ? s.meaning : null, t(`home.${s.place}`), count('ayahs', s.ayahs)]
      .filter(Boolean)
      .join(' · ');

  const rows: Row[] =
    view === 'surah'
      ? SURAHS.map((s) => ({
          key: `s${s.id}`,
          mark: s.id,
          title: language === 'ar' ? s.arabic : s.latin,
          titleArabic: language === 'ar',
          sub: surahSub(s),
          end: language === 'ar' ? undefined : s.arabic,
          page: s.pages[0],
        }))
      : view === 'juz'
        ? JUZ.map((j) => {
            const s = SURAHS[j.surah - 1];
            return {
              key: `j${j.juz}`,
              mark: j.juz,
              title: t('home.juz', { n: num(j.juz) }),
              titleArabic: false,
              sub: `${language === 'ar' ? s.arabic : s.latin} ${num(j.surah)}:${num(j.ayah)}`,
              end: num(j.page),
              page: j.page,
            };
          })
        : PAGES.map((p) => {
            const s = surahOfPage(p);
            return {
              key: `p${p}`,
              mark: p,
              title: t('home.page', { n: num(p) }),
              titleArabic: false,
              sub: language === 'ar' ? s.arabic : s.latin,
              page: p,
            };
          });

  return (
    <View style={{ flex: 1 }}>
      <MainTopBar />
      <FlatList
        data={rows}
        keyExtractor={(r) => r.key}
        initialNumToRender={14}
        contentContainerStyle={{
          paddingHorizontal: space.md,
          paddingBottom: space.xl,
          width: '100%',
          maxWidth: contentMaxWidth,
          alignSelf: 'center',
        }}
        ListHeaderComponent={
          <View style={{ gap: space.md, paddingBottom: space.sm }}>
            <Text variant="display" weight="bold" accessibilityRole="header">
              {t('home.greeting')}
            </Text>
            <ContinueCard />
            <StreakCard />
            <View style={{ paddingTop: space.md }}>
              <UnderlineTabs
                label={t('home.index')}
                value={view}
                onChange={setView}
                options={[
                  { value: 'surah', label: t('home.surahs') },
                  { value: 'juz', label: t('home.juzs') },
                  { value: 'page', label: t('home.pages') },
                ]}
              />
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <IndexRow row={item} onPress={() => router.push(`/page/${item.page}`)} />
        )}
        ListFooterComponent={
          <Text tone="muted" variant="caption" style={{ paddingTop: space.lg }}>
            {t('home.practiceNote')}
          </Text>
        }
      />
    </View>
  );
}

function IndexRow({ row, onPress }: { row: Row; onPress: () => void }) {
  const { colors } = useTheme();
  const num = useNumber();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.sm,
        paddingVertical: space.sm,
        minHeight: 64,
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        backgroundColor: pressed ? colors.raised : 'transparent',
      })}
    >
      <NumberMark label={num(row.mark)} />
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant={row.titleArabic ? 'title' : 'bodyLarge'} weight="bold" numberOfLines={1}>
          {row.title}
        </Text>
        <Text variant="caption" tone="muted" numberOfLines={2}>
          {row.sub}
        </Text>
      </View>
      {row.end ? (
        <Text variant="bodyLarge" tone="muted" numberOfLines={1}>
          {row.end}
        </Text>
      ) : null}
      <Icon name="forward" size={20} color={colors.textMuted} />
    </Pressable>
  );
}
