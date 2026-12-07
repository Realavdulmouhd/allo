import ar from '../locales/ar.json';

// House style for interface Arabic: no harakat (fatha to sukun, tanween,
// shadda, dagger alif) and no tatweel. Quran text is not interface copy and
// never passes through these files.
const MARKS = /[\u064B-\u065F\u0670\u0640]/;

function entries(obj: object, prefix = ''): [string, string][] {
  return Object.entries(obj).flatMap(([k, v]) =>
    typeof v === 'object' && v !== null
      ? entries(v, `${prefix}${k}.`)
      : [[`${prefix}${k}`, String(v)]],
  );
}

describe('Arabic interface strings', () => {
  it.each(entries(ar))('%s has no harakat or tatweel', (_, value) => {
    expect(value).not.toMatch(MARKS);
  });
});
