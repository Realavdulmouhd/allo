import { SoonCard } from '@/components/SoonCard';
import { StreakCard } from '@/components/StreakCard';
import { TabScreen } from '@/components/TabScreen';
import { useT } from '@/i18n';

export default function Progress() {
  const { t } = useT();
  return (
    <TabScreen title={t('tabs.progress')}>
      <StreakCard />
      <SoonCard icon="progress" label={t('coming.eyebrow')} body={t('coming.progress')} />
    </TabScreen>
  );
}
