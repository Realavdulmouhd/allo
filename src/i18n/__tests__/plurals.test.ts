import i18n from '../index';
import { formatNumber } from '@/lib/numbers';

function count(language: 'ar' | 'en' | 'ha', key: string, n: number) {
  return i18n.getFixedT(language)(key, { count: n, n: formatNumber(n, language, true) });
}

describe('Arabic counts', () => {
  it.each([
    [1, 'آية'],
    [2, 'آيتان'],
    [3, '٣ آيات'],
    [10, '١٠ آيات'],
    [11, '١١ آية'],
    [99, '٩٩ آية'],
    [100, '١٠٠ آية'],
    [102, '١٠٢ آية'],
    [286, '٢٨٦ آية'],
  ])('%i ayahs reads %s', (n, expected) => {
    expect(count('ar', 'count.ayahs', n)).toBe(expected);
  });

  it.each([
    [1, 'صفحة'],
    [2, 'صفحتان'],
    [3, '٣ صفحات'],
    [11, '١١ صفحة'],
    [604, '٦٠٤ صفحات'],
  ])('%i pages reads %s', (n, expected) => {
    expect(count('ar', 'count.pages', n)).toBe(expected);
  });

  it.each([
    [1, 'جزء'],
    [2, 'جزءان'],
    [3, '٣ أجزاء'],
    [30, '٣٠ جزءًا'],
  ])('%i juz reads %s', (n, expected) => {
    expect(count('ar', 'count.juzs', n)).toBe(expected);
  });
});

it('counts in English and Hausa', () => {
  expect(count('en', 'count.ayahs', 1)).toBe('1 ayah');
  expect(count('en', 'count.ayahs', 7)).toBe('7 ayahs');
  expect(count('ha', 'count.ayahs', 7)).toBe('Ayoyi 7');
});
