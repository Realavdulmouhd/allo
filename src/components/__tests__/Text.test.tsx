import { render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { settingsStore } from '@/lib/settings';

import { startAlign, Text } from '../Text';

jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));

async function styleOf(label: string, language: 'ar' | 'en') {
  settingsStore.setState({ language });
  await render(<Text testID="t">{label}</Text>);
  return StyleSheet.flatten(screen.getByTestId('t').props.style);
}

it('keeps a Latin word left to right inside the Arabic interface', async () => {
  const style = await styleOf('Allo.', 'ar');
  expect(style.writingDirection).toBe('ltr');
});

it('keeps Arabic right to left inside the English interface', async () => {
  const style = await styleOf('العربية', 'en');
  expect(style.writingDirection).toBe('rtl');
});

it('aligns to the start of the interface, not of the string', async () => {
  // React Native swaps left and right when the app runs right to left.
  expect((await styleOf('Allo', 'ar')).textAlign).toBe('left');
  expect((await styleOf('العربية', 'en')).textAlign).toBe('left');
});

it('joins nested strings and numbers to find the script', async () => {
  settingsStore.setState({ language: 'en' });
  await render(
    <Text testID="t">
      {'سورة '}
      {2}
    </Text>,
  );
  expect(StyleSheet.flatten(screen.getByTestId('t').props.style).writingDirection).toBe('rtl');
});

it('uses the real side on the web', () => {
  expect(startAlign('web', true)).toBe('right');
  expect(startAlign('web', false)).toBe('left');
  expect(startAlign('android', true)).toBe('left');
});
