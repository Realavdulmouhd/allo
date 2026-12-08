import { View } from 'react-native';

import { Ornament } from '@/components/Ornament';
import { SubScreen } from '@/components/SubScreen';
import { Text } from '@/components/Text';
import { useT } from '@/i18n';
import { radius, space, useTheme } from '@/theme';

export default function Privacy() {
  const { t } = useT();
  const { colors } = useTheme();

  return (
    <SubScreen title={t('rows.privacy')}>
      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: radius.card,
          borderWidth: 1,
          borderColor: colors.border,
          padding: space.lg,
          gap: space.sm,
        }}
      >
        <Text variant="title" weight="bold">
          {t('about.privacy')}
        </Text>
        <Text tone="muted">{t('about.privacyBody')}</Text>
      </View>
      <Ornament width={96} />
      <Text tone="muted" variant="caption">
        {t('home.practiceNote')}
      </Text>
    </SubScreen>
  );
}
