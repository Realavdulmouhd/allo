import { View } from 'react-native';

import { space } from '@/theme';
import { Ornament } from './Ornament';
import { Text } from './Text';

type Props = { eyebrow: string; title: string; body: string };

// A section that exists in the tab bar but is not built yet. It says what is
// coming and offers nothing to press.
export function ComingNext({ eyebrow, title, body }: Props) {
  return (
    <View style={{ paddingHorizontal: space.lg, paddingTop: space.xxl, gap: space.md }}>
      <Ornament width={96} />
      <Text variant="caption" tone="accent" weight="bold" style={{ marginTop: space.md }}>
        {eyebrow}
      </Text>
      <Text variant="headline" weight="bold" accessibilityRole="header">
        {title}
      </Text>
      <Text tone="muted" variant="bodyLarge">
        {body}
      </Text>
    </View>
  );
}
