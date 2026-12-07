import { Stack } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { contentMaxWidth, space } from '@/theme';
import { Text } from './Text';
import { BackButton, TopBar } from './TopBar';

// A pushed screen: back chevron on the start side, title in the middle,
// content in a column no wider than a comfortable reading width.
export function SubScreen({ title, children }: { title: string; children: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ headerShown: false, title }} />
      <TopBar
        start={<BackButton />}
        title={
          <Text variant="bodyLarge" weight="bold" accessibilityRole="header" numberOfLines={1}>
            {title}
          </Text>
        }
      />
      <ScrollView
        contentContainerStyle={{
          padding: space.md,
          paddingBottom: space.xl + insets.bottom,
          gap: space.lg,
          width: '100%',
          maxWidth: contentMaxWidth,
          alignSelf: 'center',
        }}
      >
        {children}
      </ScrollView>
    </View>
  );
}
