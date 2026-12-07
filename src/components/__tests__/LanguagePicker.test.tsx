import { fireEvent, render, screen } from '@testing-library/react-native';
import { I18nextProvider } from 'react-i18next';

import { initI18n } from '@/i18n';
import { useSettings } from '@/lib/settings';
import { LanguagePicker } from '../LanguagePicker';

jest.mock('@/lib/storage', () => ({
  kvStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
}));

it('lists Arabic, English and Hausa and switches language on tap', async () => {
  useSettings.setState({ language: 'ar' });
  await render(
    <I18nextProvider i18n={initI18n('ar')}>
      <LanguagePicker />
    </I18nextProvider>,
  );

  const radios = screen.getAllByRole('radio');
  expect(radios.map((r) => r.props.accessibilityLanguage)).toEqual(['ar', 'en', 'ha']);
  expect(screen.getByText('العربية')).toBeOnTheScreen();

  await fireEvent.press(screen.getByText('Hausa'));
  expect(useSettings.getState().language).toBe('ha');
});
