import { fireEvent, render, screen } from '@testing-library/react-native';
import { settingsStore } from '@/lib/settings';
import { LanguagePicker } from '../LanguagePicker';

jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));

it('lists Arabic, English and Hausa and switches language on tap', async () => {
  settingsStore.setState({ language: 'ar' });
  await render(<LanguagePicker />);

  const radios = screen.getAllByRole('radio');
  expect(radios.map((r) => r.props.accessibilityLanguage)).toEqual(['ar', 'en', 'ha']);
  expect(screen.getByText('العربية')).toBeOnTheScreen();

  await fireEvent.press(screen.getByText('Hausa'));
  expect(settingsStore.getState().language).toBe('ha');
});
