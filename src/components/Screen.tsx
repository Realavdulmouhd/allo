import { useEffect, type ReactNode } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { hydrateWebSettings } from '@/lib/settings';
import { space } from '@/theme';

export function Screen({ children }: { children: ReactNode }) {
  useEffect(() => {
    void hydrateWebSettings();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['bottom', 'left', 'right']}>
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: space.lg, gap: space.xl }}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
