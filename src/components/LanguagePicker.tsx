import { useState } from 'react';
import { View } from 'react-native';

import { useT } from '@/i18n';
import { needsRestart, restartInDirectionOf } from '@/i18n/direction';
import { LANGUAGE_NAMES, LANGUAGES, type Language } from '@/i18n/languages';
import { useSettings } from '@/lib/settings';
import { space } from '@/theme';
import { ChoiceTile } from './ChoiceTile';
import { RestartSheet } from './RestartSheet';
import { Text } from './Text';

export function LanguagePicker() {
  const { t } = useT();
  const language = useSettings((s) => s.language);
  const setLanguage = useSettings((s) => s.setLanguage);
  const [pending, setPending] = useState<Language | null>(null);

  function choose(next: Language) {
    if (next === language) return;
    if (needsRestart(language, next)) setPending(next);
    else setLanguage(next);
  }

  function confirmRestart() {
    if (!pending) return;
    setLanguage(pending);
    void restartInDirectionOf(pending);
  }

  return (
    <>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={t('settings.language')}
        style={{ gap: space.sm }}
      >
        {LANGUAGES.map((code) => (
          <ChoiceTile
            key={code}
            testID={`language-${code}`}
            lang={code}
            label={LANGUAGE_NAMES[code]}
            selected={language === code}
            onPress={() => choose(code)}
          >
            <Text variant="title" weight="bold">
              {LANGUAGE_NAMES[code]}
            </Text>
          </ChoiceTile>
        ))}
      </View>
      <RestartSheet target={pending} onConfirm={confirmRestart} onCancel={() => setPending(null)} />
    </>
  );
}
