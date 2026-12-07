import { formatNumber } from '../numbers';

it('uses Arabic-Indic digits in Arabic when asked', () => {
  expect(formatNumber(604, 'ar', true)).toBe('٦٠٤');
  expect(formatNumber(10, 'ar', true)).toBe('١٠');
});

it('keeps Western digits when the setting is off or the language is not Arabic', () => {
  expect(formatNumber(604, 'ar', false)).toBe('604');
  expect(formatNumber(604, 'en', true)).toBe('604');
  expect(formatNumber(604, 'ha', true)).toBe('604');
});
