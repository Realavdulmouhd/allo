import { readFileSync } from 'node:fs';
import { parse } from 'opentype.js';

const HAUSA = [...'ɓɗƙƴƁƊƘƳ'];

const latinUiFonts = [
  '@expo-google-fonts/noto-sans/400Regular/NotoSans_400Regular.ttf',
  '@expo-google-fonts/noto-sans/600SemiBold/NotoSans_600SemiBold.ttf',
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
