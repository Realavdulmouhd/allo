import { fontFor, scriptOf } from '../typography';

it('detects Arabic script inside any string', () => {
  expect(scriptOf('العربية')).toBe('arabic');
  expect(scriptOf('Surah الفاتحة')).toBe('arabic');
  expect(scriptOf('Ɗan ƙasa')).toBe('latin');
});

it('uses the Arabic display face for large Arabic text only', () => {
  expect(fontFor('arabic', 'display', 'bold')).toMatch(/^Amiri/);
  expect(fontFor('arabic', 'body', 'regular')).toMatch(/^IBMPlexSansArabic/);
  expect(fontFor('latin', 'display', 'bold')).toMatch(/^NotoSans/);
});
