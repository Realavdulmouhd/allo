import data from './index.json';

export type Surah = {
  id: number;
  arabic: string;
  latin: string;
  meaning: string;
  place: 'meccan' | 'medinan';
  ayahs: number;
  pages: [number, number];
};

export type Juz = { juz: number; surah: number; ayah: number; page: number };

// Chapter and juz facts from api.quran.com v4, for navigation only. The
// data pipeline replaces this with the QUL database.
export const SURAHS = data.surahs as Surah[];
export const JUZ = data.juz as Juz[];
export const PAGE_COUNT = 604;

export function juzOfPage(page: number): number {
  let juz = 1;
  for (const j of JUZ) if (j.page <= page) juz = j.juz;
  return juz;
}

export function surahOfPage(page: number): Surah {
  return SURAHS.find((s) => s.pages[0] <= page && page <= s.pages[1]) ?? SURAHS[0];
}
