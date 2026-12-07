import { getLocales } from 'expo-localization';

import { detectLanguage, isRTL } from '../languages';

jest.mock('expo-localization', () => ({ getLocales: jest.fn() }));
const mocked = getLocales as jest.Mock;

describe('detectLanguage', () => {
  it('picks Arabic on an Arabic phone', () => {
    mocked.mockReturnValue([{ languageCode: 'ar' }]);
    expect(detectLanguage()).toBe('ar');
  });

  it('picks Hausa when Hausa is preferred', () => {
    mocked.mockReturnValue([{ languageCode: 'ha' }, { languageCode: 'en' }]);
    expect(detectLanguage()).toBe('ha');
  });

  it('uses the first supported language in the list', () => {
    mocked.mockReturnValue([{ languageCode: 'kk' }, { languageCode: 'ar' }]);
    expect(detectLanguage()).toBe('ar');
  });

  it('falls back to English', () => {
    mocked.mockReturnValue([{ languageCode: 'ru' }]);
    expect(detectLanguage()).toBe('en');
  });
});

it('marks only Arabic as RTL among v1 languages', () => {
  expect(isRTL('ar')).toBe(true);
  expect(isRTL('en')).toBe(false);
  expect(isRTL('ha')).toBe(false);
});
