import ar from '../locales/ar.json';

// Interface Arabic is written without harakat. Two marks are allowed: tanween
// fath on words that always carry it in print (شكرًا) and a shadda where a word
// would be misread. Tatweel is never allowed. Quran text never passes through
// these files.
const FORBIDDEN = /[\u064C-\u0650\u0652-\u065F\u0670\u0640]/;

function entries(obj: object, prefix = ''): [string, string][] {
  return Object.entries(obj).flatMap(([k, v]) =>
    typeof v === 'object' && v !== null
      ? entries(v, `${prefix}${k}.`)
      : [[`${prefix}${k}`, String(v)]],
  );
}

describe('Arabic interface strings', () => {
  it.each(entries(ar))(
    '%s has no harakat beyond tanween fath and shadda, and no tatweel',
    (_, value) => {
      expect(value).not.toMatch(FORBIDDEN);
    },
  );

  it('allows tanween fath and shadda', () => {
    expect('شكرًا').not.toMatch(FORBIDDEN);
    expect('مدّ').not.toMatch(FORBIDDEN);
  });

  it('rejects other harakat and tatweel', () => {
    for (const word of ['لوحُك', 'شيخٍ', 'تخطَ', 'بـ', 'هٰذا']) expect(FORBIDDEN.test(word)).toBe(true);
  });
});
