import { fireEvent, render, screen, within } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { settingsStore } from '@/lib/settings';
import { BackButton, GearButton, TopBar } from '../TopBar';

const mockBack = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: jest.fn(), back: mockBack, canGoBack: () => true }),
}));
jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));

const labels = {
  ar: { gear: 'فتح الإعدادات', back: 'رجوع' },
  en: { gear: 'Open settings', back: 'Back' },
  ha: { gear: 'Buɗe saituna', back: 'Koma baya' },
} as const;

describe.each(Object.entries(labels))('in %s', (language, label) => {
  beforeEach(() => settingsStore.setState({ language: language as keyof typeof labels }));

  // The row is never reversed, so its first child sits on the start side:
  // the right in Arabic, the left in English and Hausa.
  it('puts the start button first in a plain row', async () => {
    await render(<TopBar start={<GearButton />} />);
    const bar = screen.getByTestId('top-bar');
    expect(bar).toHaveStyle({ flexDirection: 'row' });
    expect(within(bar).getAllByRole('button')[0]).toBe(screen.getByTestId('open-settings'));
  });

  it('labels the buttons in the interface language', async () => {
    await render(<TopBar start={<GearButton />} />);
    expect(screen.getByRole('button', { name: label.gear })).toBeOnTheScreen();
    await render(<TopBar start={<BackButton />} />);
    expect(screen.getByRole('button', { name: label.back })).toBeOnTheScreen();
  });
});

it('goes back from the back button', async () => {
  settingsStore.setState({ language: 'en' });
  await render(<TopBar start={<BackButton />} />);
  await fireEvent.press(screen.getByRole('button', { name: 'Back' }));
  expect(mockBack).toHaveBeenCalled();
});

it('mirrors the back chevron in Arabic only', async () => {
  const flipped = () =>
    StyleSheet.flatten(screen.getByTestId('icon-back').props.style)?.transform?.[0]?.scaleX === -1;
  settingsStore.setState({ language: 'ar' });
  await render(<BackButton />);
  expect(flipped()).toBe(true);
  settingsStore.setState({ language: 'en' });
  await render(<BackButton />);
  expect(flipped()).toBe(false);
});
