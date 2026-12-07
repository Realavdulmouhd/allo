import { useRouter } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useT } from '@/i18n';
import { space, touchTarget, useTheme } from '@/theme';
import { Icon, type IconName } from './Icon';

type Props = { start?: ReactNode; title?: ReactNode; end?: ReactNode };

// A plain row, not the native header: the first child sits on the start
// side in both directions on every platform.
export function TopBar({ start, title, end }: Props) {
  const insets = useSafeAreaInsets();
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
      <View
        style={{
          flex: 1,
          minHeight: touchTarget,
          alignItems: 'flex-start',
          justifyContent: 'center',
        }}
      >
        {start}
      </View>
      <View style={{ flexShrink: 1, maxWidth: '60%', alignItems: 'center' }}>{title}</View>
      <View
        style={{
          flex: 1,
          minHeight: touchTarget,
          alignItems: 'flex-end',
          justifyContent: 'center',
        }}
      >
        {end}
      </View>
    </View>
  );
}

type IconButtonProps = { icon: IconName; label: string; onPress: () => void; testID?: string };

export function IconButton({ icon, label, onPress, testID }: IconButtonProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        width: touchTarget,
        height: touchTarget,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <Icon name={icon} color={colors.text} />
    </Pressable>
  );
}

export function GearButton() {
  const { t } = useT();
  const router = useRouter();
  return (
    <IconButton
      testID="open-settings"
      icon="settings"
      label={t('settings.open')}
      onPress={() => router.push('/settings')}
    />
  );
}

export function BackButton() {
  const { t } = useT();
  const router = useRouter();
  return (
    <IconButton
      testID="go-back"
      icon="back"
      label={t('nav.back')}
      onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
    />
  );
}
