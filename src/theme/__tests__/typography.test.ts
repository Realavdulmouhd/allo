import { fontFamilies, scriptOf, typeScale } from '../typography';

it('detects Arabic script inside any string', () => {
  expect(scriptOf('العربية')).toBe('arabic');
  expect(scriptOf('Surah الفاتحة')).toBe('arabic');
  expect(scriptOf('Ɗan ƙasa')).toBe('latin');
});

it('uses IBM Plex Sans Arabic for Arabic and Inter for Latin', () => {
  expect(Object.values(fontFamilies.arabic).every((f) => f.startsWith('IBMPlexSansArabic'))).toBe(
    true,
  );
  expect(Object.values(fontFamilies.latin).every((f) => f.startsWith('Inter'))).toBe(true);
});

it('keeps rows at 17, screen titles at 32 or more and big numbers at 40 or more', () => {
  for (const scale of Object.values(typeScale)) {
    expect(scale.body.size).toBe(17);
    expect(scale.display.size).toBeGreaterThanOrEqual(32);
    expect(scale.numeral.size).toBeGreaterThanOrEqual(40);
  }
});
