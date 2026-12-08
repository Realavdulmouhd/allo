import { fireEvent, render, screen } from '@testing-library/react-native';

import Settings from '../../../app/settings/index';
import About from '../../../app/settings/about';
import Feedback from '../../../app/settings/feedback';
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

  it('puts the groups in order, recitation first', async () => {
    await render(<Settings />);
    expect(headers()).toEqual([
      'الإعدادات',
      'التلاوة',
      'الاستماع',
      'عرض المصحف',
      'الواجهة',
      'التنزيلات',
      'الخصوصية وعن التطبيق',
    ]);
  });

  it('vibrates on a mistake until the reader picks another way', async () => {
    settingsStore.setState({ mistakeFeedback: 'vibration' });
    await render(<Settings />);
    expect(screen.getByRole('button', { name: 'التنبيه على الخطأ, اهتزاز' })).toBeOnTheScreen();
  });

  it('stores the mistake feedback the reader picks', async () => {
    await render(<Feedback />);
    expect(screen.getByRole('radio', { name: 'اهتزاز' })).toBeSelected();
    await fireEvent.press(screen.getByRole('radio', { name: 'صوت واهتزاز' }));
    expect(settingsStore.getState().mistakeFeedback).toBe('both');
  });

  it('shows Arabic-Indic digits as the digits icon', async () => {
    await render(<Settings />);
    expect(screen.getByText('١٢٣')).toBeOnTheScreen();
    expect(screen.queryByTestId('icon-digits')).toBeNull();
  });

  it('says the voice never leaves the phone', async () => {
    await render(<About />);
    expect(headers()).toEqual(['الخصوصية']);
    expect(screen.getByText('صوتك لا يغادر هاتفك.')).toBeOnTheScreen();
  });
});
