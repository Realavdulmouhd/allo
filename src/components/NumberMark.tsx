import { View } from 'react-native';

import { useTheme } from '@/theme';
import { Text } from './Text';

// The list number sits inside the same eight-point star as the ornament.
export function NumberMark({ label }: { label: string }) {
  const { colors } = useTheme();
  const square = {
    position: 'absolute' as const,
    width: 26,
    height: 26,
    borderWidth: 1,
    borderColor: colors.textMuted,
    borderRadius: 3,
  };
  return (
    <View style={{ width: 40, height: 40, alignItems: 'center', justifyContent: 'center' }}>
      <View style={square} />
      <View style={[square, { transform: [{ rotate: '45deg' }] }]} />
      <Text
        variant="caption"
        weight="bold"
        maxFontSizeMultiplier={1.3}
        style={{ textAlign: 'center' }}
      >
        {label}
      </Text>
    </View>
  );
}
