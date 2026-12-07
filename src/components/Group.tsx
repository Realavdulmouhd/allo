import { Children, Fragment, type ReactNode } from 'react';
import { View } from 'react-native';

import { radius, space, useTheme } from '@/theme';
import { Text } from './Text';

export function Group({ title, children }: { title: string; children: ReactNode }) {
  const { colors } = useTheme();
  const rows = Children.toArray(children);
  return (
    <View style={{ gap: space.sm }}>
      <Text
        variant="caption"
        tone="muted"
        accessibilityRole="header"
        style={{ paddingHorizontal: space.md }}
      >
        {title}
      </Text>
      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: radius.md,
          borderWidth: 1,
          borderColor: colors.border,
          overflow: 'hidden',
        }}
      >
        {rows.map((row, i) => (
          <Fragment key={i}>
            {i > 0 && (
              <View
                style={{
                  height: 1,
                  backgroundColor: colors.border,
                  marginStart: space.md + 24 + space.md,
                }}
              />
            )}
            {row}
          </Fragment>
        ))}
      </View>
    </View>
  );
}
