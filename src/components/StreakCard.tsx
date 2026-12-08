import { View } from 'react-native';

import { useT } from '@/i18n';
import { WEEK, weekIndex } from '@/lib/week';
import { radius, space, useTheme } from '@/theme';
import { Icon } from './Icon';
import { Text } from './Text';

type Props = { days?: number; readOn?: readonly boolean[]; today?: Date };

// The week from Saturday, today marked in amber. Until the reader has read a
// page, the card asks them to start instead of showing a zero.
export function StreakCard({ days = 0, readOn = [], today = new Date() }: Props) {
  const { t } = useT();
  const { colors } = useTheme();
  const todayIndex = weekIndex(today);

  return (
    <View
      testID="streak-card"
      style={{
        backgroundColor: colors.surface,
        borderRadius: radius.card,
        borderWidth: 1,
        borderColor: colors.border,
        padding: space.md,
        gap: space.md,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
        <Icon name="streak" size={28} color={colors.accent} />
        <View style={{ flex: 1 }}>
          <Text weight="bold">{t('home.streak')}</Text>
          {days === 0 ? (
            <Text variant="caption" tone="muted">
              {t('home.streakStart')}
            </Text>
          ) : null}
        </View>
      </View>
      <View style={{ flexDirection: 'row', marginHorizontal: -space.sm }}>
        {WEEK.map((day, i) => {
          const isToday = i === todayIndex;
          const read = readOn[i] === true;
          return (
            <View key={day} style={{ alignItems: 'center', gap: space.sm, flex: 1 }}>
              <Text
                variant="caption"
                weight={isToday ? 'bold' : 'regular'}
                tone={isToday ? 'accent' : 'muted'}
                numberOfLines={1}
                maxFontSizeMultiplier={1.3}
                adjustsFontSizeToFit
                style={{ textAlign: 'center', fontSize: 12 }}
              >
                {t(`week.${day}`)}
              </Text>
              <View
                testID={isToday ? 'streak-today' : undefined}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 5,
                  transform: [{ rotate: '45deg' }],
                  borderWidth: 1.5,
                  borderColor: isToday || read ? colors.accent : colors.border,
                  backgroundColor: read ? colors.accent : 'transparent',
                }}
              />
            </View>
          );
        })}
      </View>
    </View>
  );
}
