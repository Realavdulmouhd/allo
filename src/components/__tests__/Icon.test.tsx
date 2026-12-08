import { render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { settingsStore } from '@/lib/settings';
import { Icon } from '../Icon';
import codepoints from '../icon-codepoints.json';

jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));

const flipped = (id: string) =>
  JSON.stringify(StyleSheet.flatten(screen.getByTestId(id).props.style).transform ?? []).includes(
    '-1',
  );

it('draws the glyph from the icon font', async () => {
  await render(<Icon name="search" color="#fff" />);
  const icon = screen.getByTestId('icon-search');
  expect(icon).toHaveStyle({ fontFamily: 'AlloIcons' });
  expect(icon.props.children).toBe(String.fromCodePoint(codepoints.search));
});

it('mirrors directional icons in Arabic only', async () => {
  settingsStore.setState({ language: 'ar' });
  await render(
    <>
      <Icon name="forward" color="#fff" />
      <Icon name="search" color="#fff" />
    </>,
  );
  expect(flipped('icon-forward')).toBe(true);
  expect(flipped('icon-search')).toBe(false);

  settingsStore.setState({ language: 'en' });
  await render(<Icon name="forward" color="#fff" />);
  expect(flipped('icon-forward')).toBe(false);
});
