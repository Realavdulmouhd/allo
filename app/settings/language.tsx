import { LanguagePicker } from '@/components/LanguagePicker';
import { SubScreen } from '@/components/SubScreen';
import { useT } from '@/i18n';

export default function LanguageSettings() {
  const { t } = useT();
  return (
    <SubScreen title={t('settings.language')}>
      <LanguagePicker />
    </SubScreen>
  );
}
