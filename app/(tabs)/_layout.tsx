import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/tabs';

import { TabBar } from '@/components/TabBar';
import { useT } from '@/i18n';
import { useSettings } from '@/lib/settings';
import { useTheme } from '@/theme';

export default function TabsLayout() {
  const { t } = useT();
  const { colors } = useTheme();
  const onboarded = useSettings((s) => s.onboarded);
  if (!onboarded) return <Redirect href="/onboarding" />;

  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: colors.background } }}
    >
      <Tabs.Screen name="index" options={{ title: t('tabs.mushaf') }} />
      <Tabs.Screen name="hifz" options={{ title: t('tabs.hifz') }} />
      <Tabs.Screen name="listen" options={{ title: t('tabs.listen') }} />
      <Tabs.Screen name="progress" options={{ title: t('tabs.progress') }} />
    </Tabs>
  );
}
