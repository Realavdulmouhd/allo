import { ComingNext } from '@/components/ComingNext';
import { SubScreen } from '@/components/SubScreen';
import { useT } from '@/i18n';

export default function Search() {
  const { t } = useT();
  return (
    <SubScreen title={t('search.title')}>
      <ComingNext eyebrow={t('coming.eyebrow')} title={t('search.title')} body={t('search.body')} />
    </SubScreen>
  );
}
