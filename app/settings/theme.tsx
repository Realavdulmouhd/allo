import { SubScreen } from '@/components/SubScreen';
import { ThemeSwatches } from '@/components/ThemeSwatches';
import { useT } from '@/i18n';

export default function ThemeSettings() {
  const { t } = useT();
  return (
    <SubScreen title={t('rows.theme')}>
      <ThemeSwatches />
    </SubScreen>
  );
}
