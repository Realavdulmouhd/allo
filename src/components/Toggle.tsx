import { Pressable, View } from 'react-native';

import { tick } from '@/lib/haptics';
import { useTheme } from '@/theme';

type Props = { value: boolean; onChange: (on: boolean) => void; label: string };

// The same switch on every platform. The thumb sits on the end side when on,
// so it follows the reading direction. It does not animate: settings toggles
// are flipped often and the colour change says enough.
export function Toggle({ value, onChange, label }: Props) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      hitSlop={8}
      onPress={() => {
        tick();
        onChange(!value);
      }}
      style={{
        width: 48,
        height: 28,
        borderRadius: 14,
        padding: 3,
        backgroundColor: value ? colors.primary : colors.sunken,
        borderWidth: 1,
        borderColor: value ? colors.primary : colors.border,
        alignItems: value ? 'flex-end' : 'flex-start',
        justifyContent: 'center',
      }}
    >
      <View
        style={{
          width: 20,
          height: 20,
          borderRadius: 10,
          backgroundColor: value ? colors.onPrimary : colors.surface,
          borderWidth: value ? 0 : 1,
          borderColor: colors.border,
        }}
      />
    </Pressable>
  );
}
