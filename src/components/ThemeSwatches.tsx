import { Pressable, useColorScheme, View } from 'react-native';

import { useT } from '@/i18n';
import { tick } from '@/lib/haptics';
import { useSettings, type ThemeChoice } from '@/lib/settings';
import { fontFor, radius, space, themes, useTheme, type ThemeName } from '@/theme';
import { Icon } from './Icon';
import { Text } from './Text';

const CHOICES: ThemeChoice[] = ['paper', 'light', 'dark', 'black', 'system'];

// Each swatch is a small page in that theme, showing the app's tagline.
export function ThemeSwatches() {
  const { t } = useT();
  const theme = useSettings((s) => s.theme);
  const setTheme = useSettings((s) => s.setTheme);
  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={t('rows.theme')}
      style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}
    >
      {CHOICES.map((choice) => (
        <Swatch
          key={choice}
          choice={choice}
          label={t(`theme.${choice}`)}
          selected={theme === choice}
          onPress={() => {
            if (theme !== choice) tick();
            setTheme(choice);
          }}
        />
      ))}
    </View>
  );
}

type SwatchProps = { choice: ThemeChoice; label: string; selected: boolean; onPress: () => void };

function Swatch({ choice, label, selected, onPress }: SwatchProps) {
  const { t } = useT();
  const { colors } = useTheme();
  const system = useColorScheme();
  const name: ThemeName = choice === 'system' ? (system === 'dark' ? 'dark' : 'paper') : choice;
  const page = themes[name];
  return (
    <Pressable
      testID={`theme-${choice}`}
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        flexGrow: 1,
        flexBasis: 140,
        maxWidth: 220,
        gap: space.sm,
        transform: [{ scale: pressed ? 0.97 : 1 }],
      })}
    >
      <View
        style={{
          height: 96,
          borderRadius: radius.md,
          borderWidth: selected ? 2 : 1,
          borderColor: selected ? colors.primary : colors.border,
          backgroundColor: page.background,
          padding: space.sm + 4,
          justifyContent: 'center',
          gap: space.sm,
          overflow: 'hidden',
        }}
      >
        <Text
          script="arabic"
          numberOfLines={1}
          maxFontSizeMultiplier={1.2}
          style={{
            color: page.text,
            fontFamily: fontFor('arabic', 'title', 'bold'),
            fontSize: 18,
            lineHeight: 30,
            textAlign: 'center',
          }}
        >
          {t('app.tagline', { lng: 'ar' })}
        </Text>
        <View style={{ height: 1, marginHorizontal: space.lg, backgroundColor: page.border }} />
        {selected ? (
          <View
            style={{
              position: 'absolute',
              top: space.xs + 2,
              end: space.xs + 2,
              width: 22,
              height: 22,
              borderRadius: 11,
              backgroundColor: colors.primary,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="check" size={14} color={colors.onPrimary} />
          </View>
        ) : null}
      </View>
      <Text weight={selected ? 'bold' : 'regular'} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}
