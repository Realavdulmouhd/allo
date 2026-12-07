import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { space, touchTarget, useTheme } from '@/theme';
import { Icon, type IconName } from './Icon';
import { Text } from './Text';
import { Toggle } from './Toggle';

// A glyph stands in for an icon where no symbol fits, such as ١٢٣ for
// Arabic-Indic digits.
type RowIcon = IconName | { glyph: string };
type Base = { icon: RowIcon; label: string; testID?: string };
type Props = Base &
  (
    | { value?: string; onPress: () => void }
    | { toggle: boolean; onToggle: (on: boolean) => void }
    | { value: string; static: true }
  );

// Icon, label, value on the end side, then a chevron that points the way
// the interface reads. Rows that only state a fact carry no chevron.
export function ListRow(props: Props) {
  const { colors } = useTheme();
  const body = (end: ReactNode) => (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: space.md,
        paddingHorizontal: space.md,
        paddingVertical: space.sm + 2,
        minHeight: touchTarget + space.sm,
      }}
    >
      {typeof props.icon === 'string' ? (
        <Icon name={props.icon} size={22} color={colors.accent} />
      ) : (
        <Text
          tone="accent"
          weight="bold"
          maxFontSizeMultiplier={1.3}
          style={{ minWidth: 24, textAlign: 'center' }}
        >
          {props.icon.glyph}
        </Text>
      )}
      <Text style={{ flex: 1 }}>{props.label}</Text>
      {end}
    </View>
  );

  if ('toggle' in props) {
    return (
      <View testID={props.testID}>
        {body(<Toggle label={props.label} value={props.toggle} onChange={props.onToggle} />)}
      </View>
    );
  }

  const value = props.value ? (
    <Text tone="muted" numberOfLines={1} style={{ flexShrink: 1, maxWidth: '50%' }}>
      {props.value}
    </Text>
  ) : null;

  if ('static' in props) return <View testID={props.testID}>{body(value)}</View>;

  return (
    <Pressable
      testID={props.testID}
      accessibilityRole="button"
      accessibilityLabel={props.value ? `${props.label}, ${props.value}` : props.label}
      onPress={props.onPress}
      style={({ pressed }) => ({ backgroundColor: pressed ? colors.sunken : 'transparent' })}
    >
      {body(
        <>
          {value}
          <Icon name="forward" size={18} color={colors.textMuted} />
        </>,
      )}
    </Pressable>
  );
}
