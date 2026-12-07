import * as Device from 'expo-device';
import { Image, Platform, StyleSheet } from 'react-native';

import { useSettings } from '@/lib/settings';
import { useTheme } from '@/theme';

const tile = require('../../assets/images/grain.png');

// Phones with under 3 GB of memory skip the texture.
const LOW_END = Platform.OS === 'android' && (Device.totalMemory ?? Infinity) < 3 * 1024 ** 3;

export function grainVisible(theme: string, enabled: boolean, lowEnd: boolean): boolean {
  return enabled && !lowEnd && (theme === 'paper' || theme === 'light');
}

// A faint paper texture over the light themes. It never takes touches.
export function Grain() {
  const { name } = useTheme();
  const enabled = useSettings((s) => s.grain);
  if (!grainVisible(name, enabled, LOW_END)) return null;
  return (
    <Image
      source={tile}
      resizeMode="repeat"
      pointerEvents="none"
      accessible={false}
      style={[
        StyleSheet.absoluteFill,
        { opacity: name === 'paper' ? 0.6 : 0.35, width: '100%', height: '100%' },
      ]}
    />
  );
}
