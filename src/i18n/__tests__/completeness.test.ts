import ar from '../locales/ar.json';
import en from '../locales/en.json';
import ha from '../locales/ha.json';

function keys(obj: object, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([k, v]) =>
    typeof v === 'object' && v !== null ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );
}

function values(obj: object): string[] {
  return Object.values(obj).flatMap((v) => (typeof v === 'object' && v !== null ? values(v) : [v]));
}

const locales = { ar, en, ha };
const reference = keys(en).sort();

describe.each(Object.entries(locales))('locale %s', (_, strings) => {
  it('has exactly the same keys as English', () => {
    expect(keys(strings).sort()).toEqual(reference);
  });

  it('has no empty strings', () => {
    for (const v of values(strings)) expect(String(v).trim()).not.toBe('');
  });

  // House style: the em dash is not used anywhere in UI copy.
  it('contains no em dash', () => {
    for (const v of values(strings)) expect(String(v)).not.toContain(String.fromCharCode(0x2014));
  });
});
