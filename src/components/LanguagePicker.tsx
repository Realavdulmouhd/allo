import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { LANGUAGE_NAMES, LANGUAGES } from '@/i18n/languages';
import { useSettings } from '@/lib/settings';
import { space } from '@/theme';
import { Chip } from './Chip';

export function LanguagePicker() {
  const { t } = useTranslation();
  const language = useSettings((s) => s.language);
  const setLanguage = useSettings((s) => s.setLanguage);
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={t('settings.language')}
      style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}
    >
      {LANGUAGES.map((code) => (
        <Chip
          key={code}
          lang={code}
          label={LANGUAGE_NAMES[code]}
          selected={language === code}
          onPress={() => setLanguage(code)}
        />
      ))}
    </View>
  );
}
