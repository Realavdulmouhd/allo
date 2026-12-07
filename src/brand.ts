// The Arabic name is not decided yet (see docs/adr/0004-arabic-name.md).
// Until it is, every screen shows the Latin wordmark.
export const BRAND = {
  latin: 'Allo',
  arabic: null as string | null,
};

export function brandName(language: string): string {
  return language === 'ar' && BRAND.arabic ? BRAND.arabic : BRAND.latin;
}
