import { View } from 'react-native';

import { ComingNext } from '@/components/ComingNext';
import { MainTopBar } from '@/components/MainTopBar';
import { useT } from '@/i18n';

export default function Hifz() {
  const { t } = useT();
  return (
    <View style={{ flex: 1 }}>
      <MainTopBar title={t('tabs.hifz')} />
      <ComingNext eyebrow={t('coming.eyebrow')} title={t('tabs.hifz')} body={t('coming.hifz')} />
    </View>
  );
}
