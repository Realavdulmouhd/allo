import { render, screen } from '@testing-library/react-native';

import Settings from '../../../app/settings/index';
import About from '../../../app/settings/about';
import { settingsStore } from '@/lib/settings';

jest.mock('expo-router', () => ({
  useRouter: () => ({ push: jest.fn(), back: jest.fn(), canGoBack: () => true }),
  Stack: { Screen: () => null },
}));
jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));

function headers() {
  return screen.getAllByRole('header').map((h) => h.props.children);
}

describe('settings in Arabic', () => {
  beforeEach(() => settingsStore.setState({ language: 'ar' }));

  // A header over a single row only repeats the row's label.
  it('heads only the groups that hold several rows or a different word', async () => {
    await render(<Settings />);
    expect(headers()).toEqual(['الإعدادات', 'القراءة', 'الصوت', 'التلاوة']);
  });

  it('shows Arabic-Indic digits as the digits icon', async () => {
    await render(<Settings />);
    expect(screen.getByText('١٢٣')).toBeOnTheScreen();
    expect(screen.queryByTestId('icon-digits')).toBeNull();
  });

  it('does not repeat the screen title over the About rows', async () => {
    await render(<About />);
    expect(headers().filter((h) => h === 'عن التطبيق')).toHaveLength(1);
  });
});
