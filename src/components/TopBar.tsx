import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useT } from '@/i18n';
import { space, touchTarget, useTheme } from '@/theme';
import { Icon } from './Icon';

type Props = { title?: ReactNode; end?: ReactNode };

// A plain row, not the native header: the gear is the first child, so it
// sits on the start side in both directions on every platform.
export function TopBar({ title, end }: Props) {
  const { t } = useT();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View
      testID="top-bar"
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: insets.top,
        paddingHorizontal: space.sm,
        minHeight: touchTarget + insets.top,
      }}
    >
      <Pressable
        testID="open-settings"
        accessibilityRole="button"
        accessibilityLabel={t('settings.open')}
        onPress={() => router.push('/settings')}
        style={({ pressed }) => ({
          width: touchTarget,
          height: touchTarget,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: pressed ? 0.6 : 1,
        })}
      >
        <Icon name="settings" color={colors.text} />
      </Pressable>
      <View style={{ flex: 1, alignItems: 'center' }}>{title}</View>
      <View style={{ width: touchTarget, height: touchTarget }}>{end}</View>
    </View>
  );
}
