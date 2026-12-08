import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { contentMaxWidth, space } from '@/theme';
import { MainTopBar } from './MainTopBar';
import { Text } from './Text';

// A main tab: the gear and search bar, then a large title and the content.
export function TabScreen({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={{ flex: 1 }}>
      <MainTopBar />
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: space.md,
          paddingBottom: space.xl,
          gap: space.md,
          width: '100%',
          maxWidth: contentMaxWidth,
          alignSelf: 'center',
        }}
      >
        <Text variant="display" weight="bold" accessibilityRole="header">
          {title}
        </Text>
        {children}
      </ScrollView>
    </View>
  );
}
