import { Stack } from 'expo-router';
import { View } from 'react-native';

import { useT } from '@/i18n';

import { Chip } from '@/components/Chip';
import { LanguagePicker } from '@/components/LanguagePicker';
import { Screen } from '@/components/Screen';
import { Text } from '@/components/Text';
import { BackButton, TopBar } from '@/components/TopBar';
import { useSettings, type ThemeChoice } from '@/lib/settings';
import { space } from '@/theme';

const THEME_CHOICES: ThemeChoice[] = ['system', 'light', 'paper', 'dark', 'black'];

export default function Settings() {
  const { t } = useT();
  const theme = useSettings((s) => s.theme);
  const setTheme = useSettings((s) => s.setTheme);

  return (
    <>
      <Stack.Screen options={{ headerShown: false, title: t('settings.title') }} />
      <TopBar
        start={<BackButton />}
        title={
          <Text variant="bodyLarge" weight="bold" accessibilityRole="header">
            {t('settings.title')}
          </Text>
        }
      />
      <Screen>
        <View style={{ gap: space.md }}>
          <Text variant="title" weight="bold" accessibilityRole="header">
            {t('settings.language')}
          </Text>
          <LanguagePicker />
        </View>

        <View style={{ gap: space.md }}>
          <Text variant="title" weight="bold" accessibilityRole="header">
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
    </>
  );
}
