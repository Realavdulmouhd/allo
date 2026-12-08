import { readFileSync } from 'node:fs';
import { parse } from 'opentype.js';

const HAUSA = [...'ɓɗƙƴƁƊƘƳ'];

const latinUiFonts = [
  '@expo-google-fonts/inter/400Regular/Inter_400Regular.ttf',
  '@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf',
  '@expo-google-fonts/inter/700Bold/Inter_700Bold.ttf',
];

function load(path: string) {
  const b = readFileSync(require.resolve(path));
  return parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer);
}

describe.each(latinUiFonts)('%s', (path) => {
  it('has every Hausa letter', () => {
    const font = load(path);
    expect(HAUSA.filter((c) => font.charToGlyphIndex(c) === 0)).toEqual([]);
  });
});
