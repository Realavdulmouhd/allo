import { useLocalSearchParams } from 'expo-router';

import { ComingNext } from '@/components/ComingNext';
import { SubScreen } from '@/components/SubScreen';
import { PAGE_COUNT } from '@/data/quranIndex';
import { useT } from '@/i18n';
import { useNumber } from '@/lib/numbers';

export default function Page() {
  const { t } = useT();
  const num = useNumber();
  const { n } = useLocalSearchParams<{ n: string }>();
  const page = Math.min(PAGE_COUNT, Math.max(1, Number(n) || 1));
  return (
    <SubScreen title={t('home.page', { n: num(page) })}>
      <ComingNext
        eyebrow={t('coming.eyebrow')}
        title={t('home.page', { n: num(page) })}
        body={t('coming.page')}
      />
    </SubScreen>
  );
}
