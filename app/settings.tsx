import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import { Chip } from '@/components/Chip';
import { LanguagePicker } from '@/components/LanguagePicker';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { useSettings, type ThemeChoice } from '@/lib/settings';
import { space } from '@/theme';

const THEME_CHOICES: ThemeChoice[] = ['system', 'light', 'sepia', 'dark', 'black'];

export default function Settings() {
  const { t } = useTranslation();
  const theme = useSettings((s) => s.theme);
  const setTheme = useSettings((s) => s.setTheme);

  return (
    <Screen>
      <Stack.Screen options={{ title: t('settings.title') }} />

      <View style={{ gap: space.md }}>
        <Text size="lg" weight="bold" accessibilityRole="header">
          {t('settings.language')}
        </Text>
        <LanguagePicker />
        <Text muted size="sm">
          {t('settings.restartNote')}
        </Text>
      </View>

      <View style={{ gap: space.md }}>
        <Text size="lg" weight="bold" accessibilityRole="header">
          {t('settings.theme')}
        </Text>
        <View
          accessibilityRole="radiogroup"
          accessibilityLabel={t('settings.theme')}
          style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}
        >
          {THEME_CHOICES.map((choice) => (
            <Chip
              key={choice}
              label={t(`theme.${choice}`)}
              selected={theme === choice}
              onPress={() => setTheme(choice)}
            />
          ))}
        </View>
      </View>
    </Screen>
  );
}
