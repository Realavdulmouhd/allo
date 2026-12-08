import { SoonCard } from '@/components/SoonCard';
import { TabScreen } from '@/components/TabScreen';
import { useT } from '@/i18n';

export default function Hifz() {
  const { t } = useT();
  return (
    <TabScreen title={t('tabs.hifz')}>
      <SoonCard icon="hifz" label={t('coming.eyebrow')} body={t('coming.hifz')} />
    </TabScreen>
  );
}
