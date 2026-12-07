import { ReciterList } from '@/components/ReciterList';
import { SubScreen } from '@/components/SubScreen';
import { useT } from '@/i18n';

export default function ReciterSettings() {
  const { t } = useT();
  return (
    <SubScreen title={t('rows.reciter')}>
      <ReciterList />
    </SubScreen>
  );
}
