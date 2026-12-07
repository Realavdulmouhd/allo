import { Stack } from 'expo-router';
import { View } from 'react-native';

import { BRAND } from '@/brand';
import { Text } from '@/components/Text';
import { GearButton, TopBar } from '@/components/TopBar';
import { useT } from '@/i18n';
import { space } from '@/theme';

export default function Home() {
  const { t } = useT();

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ headerShown: false }} />
      <TopBar start={<GearButton />} />
      <View style={{ flex: 1, padding: space.lg, justifyContent: 'center', gap: space.sm }}>
        <Text variant="display" weight="bold" tone="primary" accessibilityRole="header">
          {BRAND.latin}
        </Text>
        <Text variant="title" tone="muted">
          {t('app.tagline')}
        </Text>
      </View>
      <Text tone="muted" variant="caption" style={{ padding: space.lg }}>
        {t('home.practiceNote')}
      </Text>
    </View>
  );
}
