import { View } from 'react-native';

import { ComingNext } from '@/components/ComingNext';
import { MainTopBar } from '@/components/MainTopBar';
import { useT } from '@/i18n';

export default function Listen() {
  const { t } = useT();
  return (
    <View style={{ flex: 1 }}>
      <MainTopBar title={t('tabs.listen')} />
      <ComingNext
        eyebrow={t('coming.eyebrow')}
        title={t('tabs.listen')}
        body={t('coming.listen')}
      />
    </View>
  );
}
