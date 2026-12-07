import { View } from 'react-native';

import { ComingNext } from '@/components/ComingNext';
import { MainTopBar } from '@/components/MainTopBar';
import { useT } from '@/i18n';

export default function Progress() {
  const { t } = useT();
  return (
    <View style={{ flex: 1 }}>
      <MainTopBar title={t('tabs.progress')} />
      <ComingNext
        eyebrow={t('coming.eyebrow')}
        title={t('tabs.progress')}
        body={t('coming.progress')}
      />
    </View>
  );
}
