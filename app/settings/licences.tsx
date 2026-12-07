import { Linking } from 'react-native';

import { Group } from '@/components/Group';
import { ListRow } from '@/components/ListRow';
import { SubScreen } from '@/components/SubScreen';
import { Text } from '@/components/Text';
import { FONT_ATTRIBUTIONS } from '@/data/attributions';
import { useT } from '@/i18n';
import { space } from '@/theme';

export default function Licences() {
  const { t } = useT();
  return (
    <SubScreen title={t('about.licences')}>
      <Text tone="muted">{t('licences.intro')}</Text>
      <Group title={t('licences.fonts')}>
        {FONT_ATTRIBUTIONS.map((a) => (
          <ListRow
            key={a.name}
            icon="licences"
            label={a.name}
            value={a.licence}
            onPress={() => void Linking.openURL(a.url)}
          />
        ))}
      </Group>
      <Group title={t('licences.data')}>
        <Text style={{ padding: space.md }}>{t('licences.dataBody')}</Text>
      </Group>
    </SubScreen>
  );
}
