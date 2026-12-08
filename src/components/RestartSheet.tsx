import { Modal, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useT } from '@/i18n';
import { isRTL, type Language } from '@/i18n/languages';
import { radius, space, touchTarget, useTheme } from '@/theme';
import { Text } from './Text';

type Props = {
  target: Language | null;
  onConfirm: () => void;
  onCancel: () => void;
};

export function RestartSheet({ target, onConfirm, onCancel }: Props) {
  const { t } = useT();
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={target !== null} transparent animationType="slide" onRequestClose={onCancel}>
      <Pressable
        accessibilityLabel={t('restart.cancel')}
        onPress={onCancel}
        style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.32)' }}
      />
      <View
        accessibilityViewIsModal
        style={{
          backgroundColor: colors.surface,
          borderTopStartRadius: radius.card,
          borderTopEndRadius: radius.card,
          padding: space.lg,
          paddingBottom: space.lg + insets.bottom,
          gap: space.md,
        }}
      >
        <Text variant="title" weight="bold" accessibilityRole="header">
          {t('restart.title')}
        </Text>
        <Text tone="muted">{target && t(isRTL(target) ? 'restart.toRtl' : 'restart.toLtr')}</Text>
        <View style={{ flexDirection: 'row', gap: space.sm, marginTop: space.sm }}>
          <SheetButton label={t('restart.cancel')} onPress={onCancel} />
          <SheetButton label={t('restart.confirm')} onPress={onConfirm} primary />
        </View>
      </View>
    </Modal>
  );
}

function SheetButton({
  label,
  onPress,
  primary,
}: {
  label: string;
  onPress: () => void;
  primary?: boolean;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        minHeight: touchTarget + 4,
        borderRadius: radius.md,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: primary ? colors.accent : colors.raised,
        transform: [{ scale: pressed ? 0.97 : 1 }],
      })}
    >
      <Text weight="bold" tone={primary ? 'onAccent' : 'default'}>
        {label}
      </Text>
    </Pressable>
  );
}
