import { Stack } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { contentMaxWidth, space } from '@/theme';
import { Text } from './Text';
import { BackButton, TopBar } from './TopBar';

type Props = { title: string; large?: boolean; children: ReactNode };

// A pushed screen: back chevron on the start side, title in the middle or,
// when large, under the bar. Content stays in a comfortable reading width.
export function SubScreen({ title, large = false, children }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ headerShown: false, title }} />
      <TopBar
        start={<BackButton />}
        title={
          large ? undefined : (
            <Text variant="bodyLarge" weight="bold" accessibilityRole="header" numberOfLines={1}>
              {title}
            </Text>
          )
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
        {large ? (
          <Text variant="display" weight="bold" accessibilityRole="header">
            {title}
          </Text>
        ) : null}
        {children}
      </ScrollView>
    </View>
  );
}
