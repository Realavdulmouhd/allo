import { View } from 'react-native';

import { RECITERS } from '@/data/reciters';
import { useT } from '@/i18n';
import { useSettings } from '@/lib/settings';
import { space } from '@/theme';
import { ChoiceTile } from './ChoiceTile';
import { Text } from './Text';

export function ReciterList({ limit }: { limit?: number }) {
  const { t, language } = useT();
  const reciter = useSettings((s) => s.reciter);
  const set = useSettings((s) => s.set);
  const list = limit ? RECITERS.slice(0, limit) : RECITERS;
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={t('rows.reciter')}
      style={{ gap: space.sm }}
    >
      {list.map((r) => {
        const name = language === 'ar' ? r.ar : r.latin;
        const style = r.style ? t(`reciter.${r.style}`) : null;
        return (
          <ChoiceTile
            key={r.id}
            testID={`reciter-${r.id}`}
            label={style ? `${name}, ${style}` : name}
            selected={reciter === r.id}
            onPress={() => set({ reciter: r.id })}
          >
            <Text weight="bold">{name}</Text>
            {style ? (
              <Text variant="caption" tone="muted">
                {style}
              </Text>
            ) : null}
          </ChoiceTile>
        );
      })}
    </View>
  );
}
