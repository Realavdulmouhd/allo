import { View } from 'react-native';

import { radius, space, useTheme } from '@/theme';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';

type Props = { icon: IconName; label: string; body: string };

// A feature that is on its way. It says what it will do and offers nothing
// to press.
export function SoonCard({ icon, label, body }: Props) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderRadius: radius.card,
        borderWidth: 1,
        borderColor: colors.border,
        padding: space.md,
        gap: space.md,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View
          style={{
            width: 48,
            height: 48,
            borderRadius: radius.pill,
            backgroundColor: colors.raised,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name={icon} size={26} color={colors.accent} />
        </View>
        <View
          style={{
            borderRadius: radius.pill,
            borderWidth: 1,
            borderColor: colors.border,
            paddingHorizontal: space.sm + 2,
            paddingVertical: 2,
          }}
        >
          <Text variant="caption" weight="medium" tone="muted">
            {label}
          </Text>
        </View>
      </View>
      <Text variant="bodyLarge">{body}</Text>
    </View>
  );
}
