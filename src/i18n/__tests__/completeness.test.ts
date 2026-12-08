import { readdirSync, readFileSync, statSync } from 'fs';
import { join } from 'path';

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

const PLURAL = /_(zero|one|two|few|many|other)$/;

// Plural keys differ by language (Arabic has six forms, English two), so
// keys are compared without their plural suffix.
function baseKeys(obj: object): string[] {
  return [...new Set(keys(obj).map((k) => k.replace(PLURAL, '')))].sort();
}

const locales = { ar, en, ha };
const reference = baseKeys(en);

describe.each(Object.entries(locales))('locale %s', (_, strings) => {
  it('has exactly the same keys as English', () => {
    expect(baseKeys(strings)).toEqual(reference);
  });

  it('has every plural form the language needs', () => {
    const language = Object.keys(locales).find(
      (l) => locales[l as keyof typeof locales] === strings,
    )!;
    const forms = new Intl.PluralRules(language).resolvedOptions().pluralCategories;
    const plural = keys(strings).filter((k) => PLURAL.test(k));
    for (const base of new Set(plural.map((k) => k.replace(PLURAL, '')))) {
      for (const form of forms) expect(plural).toContain(`${base}_${form}`);
    }
  });

  it('has no empty strings', () => {
    for (const v of values(strings)) expect(String(v).trim()).not.toBe('');
  });

  // House style: the em dash is not used anywhere in UI copy.
  it('contains no em dash', () => {
    for (const v of values(strings)) expect(String(v)).not.toContain(String.fromCharCode(0x2014));
  });
});

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (name === '__tests__' || name === 'node_modules') return [];
    if (statSync(path).isDirectory()) return sources(path);
    return /\.tsx?$/.test(name) ? [path] : [];
  });
}

it('has a string for every literal key the code asks for', () => {
  const root = join(__dirname, '../../..');
  const known = new Set([...keys(en), ...baseKeys(en)]);
  const missing = [...sources(join(root, 'app')), ...sources(join(root, 'src'))].flatMap((file) =>
    [...readFileSync(file, 'utf8').matchAll(/\bt\('([a-zA-Z]+\.[a-zA-Z.]+)'/g)]
      .map((m) => m[1])
      .filter((key) => !known.has(key))
      .map((key) => `${key} in ${file}`),
  );
  expect(missing).toEqual([]);
});
