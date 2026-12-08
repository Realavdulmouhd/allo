import { SoonCard } from '@/components/SoonCard';
import { TabScreen } from '@/components/TabScreen';
import { useT } from '@/i18n';

export default function Listen() {
  const { t } = useT();
  return (
    <TabScreen title={t('tabs.listen')}>
      <SoonCard icon="listen" label={t('coming.eyebrow')} body={t('coming.listen')} />
    </TabScreen>
  );
}
