import { View } from 'react-native';

import { useTheme } from '@/theme';

// A hairline rule with an eight-point star at its centre, drawn from two
// squares. The only ornament in the app.
export function Ornament({ width = 120 }: { width?: number }) {
  const { colors } = useTheme();
  const line = { flex: 1, height: 1, backgroundColor: colors.border };
  const square = {
    position: 'absolute' as const,
    width: 8,
    height: 8,
    borderWidth: 1,
    borderColor: colors.textMuted,
  };
  return (
    <View
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      style={{ width, flexDirection: 'row', alignItems: 'center', alignSelf: 'center', gap: 8 }}
    >
      <View style={line} />
      <View style={{ width: 12, height: 12, alignItems: 'center', justifyContent: 'center' }}>
        <View style={square} />
        <View style={[square, { transform: [{ rotate: '45deg' }] }]} />
      </View>
      <View style={line} />
    </View>
  );
}
