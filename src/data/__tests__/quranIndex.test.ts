import { JUZ, SURAHS, juzOfPage, surahOfPage } from '../quranIndex';

it('has every surah and ayah', () => {
  expect(SURAHS).toHaveLength(114);
  expect(SURAHS.reduce((n, s) => n + s.ayahs, 0)).toBe(6236);
});

it('has thirty juz in page order', () => {
  expect(JUZ).toHaveLength(30);
  expect(JUZ.map((j) => j.page)).toEqual([...JUZ.map((j) => j.page)].sort((a, b) => a - b));
});

it('finds the juz of a page', () => {
  expect(juzOfPage(1)).toBe(1);
  expect(juzOfPage(21)).toBe(1);
  expect(juzOfPage(22)).toBe(2);
  expect(juzOfPage(582)).toBe(30);
  expect(juzOfPage(604)).toBe(30);
});

it('finds the surah a page opens with', () => {
  expect(surahOfPage(1).id).toBe(1);
  expect(surahOfPage(2).id).toBe(2);
  expect(surahOfPage(604).id).toBe(112);
});
