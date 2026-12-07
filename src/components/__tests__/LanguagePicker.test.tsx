import { fireEvent, render, screen } from '@testing-library/react-native';

import { restartInDirectionOf } from '@/i18n/direction';
import { settingsStore } from '@/lib/settings';
import { LanguagePicker } from '../LanguagePicker';

jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));
jest.mock('@/i18n/direction', () => ({
  ...jest.requireActual('@/i18n/direction'),
  restartInDirectionOf: jest.fn(),
}));

beforeEach(() => jest.mocked(restartInDirectionOf).mockClear());

it('lists Arabic, English and Hausa in their own scripts', async () => {
  settingsStore.setState({ language: 'ar' });
  await render(<LanguagePicker />);
  expect(screen.getAllByRole('radio').map((r) => r.props.accessibilityLanguage)).toEqual([
    'ar',
    'en',
    'ha',
  ]);
});

it('asks before restarting into another direction', async () => {
  settingsStore.setState({ language: 'ar' });
  await render(<LanguagePicker />);

  await fireEvent.press(screen.getByText('English'));
  expect(screen.getByText('سيُعاد تشغيل التطبيق ليُعرض من اليسار إلى اليمين.')).toBeOnTheScreen();
  expect(settingsStore.getState().language).toBe('ar');
  expect(restartInDirectionOf).not.toHaveBeenCalled();

  await fireEvent.press(screen.getByText('إعادة التشغيل'));
  expect(settingsStore.getState().language).toBe('en');
  expect(restartInDirectionOf).toHaveBeenCalledWith('en');
});

it('keeps the language when the restart is cancelled', async () => {
  settingsStore.setState({ language: 'ar' });
  await render(<LanguagePicker />);
  await fireEvent.press(screen.getByText('Hausa'));
  await fireEvent.press(screen.getAllByText('إلغاء').at(-1)!);
  expect(settingsStore.getState().language).toBe('ar');
  expect(restartInDirectionOf).not.toHaveBeenCalled();
});

it('switches between English and Hausa without a restart', async () => {
  settingsStore.setState({ language: 'en' });
  await render(<LanguagePicker />);
  await fireEvent.press(screen.getByText('Hausa'));
  expect(settingsStore.getState().language).toBe('ha');
  expect(restartInDirectionOf).not.toHaveBeenCalled();
});
