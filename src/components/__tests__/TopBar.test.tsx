import { render, screen, within } from '@testing-library/react-native';

import { settingsStore } from '@/lib/settings';
import { TopBar } from '../TopBar';

jest.mock('expo-router', () => ({ useRouter: () => ({ push: jest.fn() }) }));
jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));

const labels = { ar: 'فتح الإعدادات', en: 'Open settings', ha: 'Buɗe saituna' } as const;

describe.each(Object.entries(labels))('in %s', (language, label) => {
  beforeEach(() => settingsStore.setState({ language: language as keyof typeof labels }));

  // The row is never reversed, so its first child sits on the start side:
  // the right in Arabic, the left in English and Hausa.
  it('puts the settings gear first in a plain row', async () => {
    await render(<TopBar title={null} />);
    const bar = screen.getByTestId('top-bar');
    expect(bar).toHaveStyle({ flexDirection: 'row' });
    expect(within(bar).getAllByRole('button')[0]).toBe(screen.getByTestId('open-settings'));
  });

  it('labels the gear in the UI language', async () => {
    await render(<TopBar />);
    expect(screen.getByRole('button', { name: label })).toBeOnTheScreen();
  });
});
