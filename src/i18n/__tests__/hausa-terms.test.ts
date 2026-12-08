import { readFileSync } from 'fs';
import { join } from 'path';

import ha from '../locales/ha.json';

const HOOKED: Record<string, string> = {
  ɓ: 'b',
  ɗ: 'd',
  ƙ: 'k',
  ƴ: 'y',
  Ɓ: 'B',
  Ɗ: 'D',
  Ƙ: 'K',
  Ƴ: 'Y',
};

// The Hausa column of every table in docs/glossary.md.
function glossaryHausa(markdown: string): string[] {
  const terms: string[] = [];
  let column = -1;
  for (const line of markdown.split('\n')) {
    if (!line.startsWith('|')) {
      column = -1;
      continue;
    }
    const cells = line
      .split('|')
      .slice(1, -1)
      .map((c) => c.trim());
    if (column === -1) column = cells.indexOf('Hausa');
    else if (!/^-+$/.test(cells[0]) && cells[column]) terms.push(...cells[column].split(','));
  }
  return terms.map((t) => t.trim().replace(/[.?]$/, '')).filter(Boolean);
}

function unhook(word: string): string {
  return [...word].map((c) => HOOKED[c] ?? c).join('');
}

function strings(obj: object): string[] {
  return Object.values(obj).flatMap((v) =>
    typeof v === 'object' && v !== null ? strings(v) : [String(v)],
  );
}

const glossary = readFileSync(join(__dirname, '../../../docs/glossary.md'), 'utf8');
const hooked = glossaryHausa(glossary).filter((t) => unhook(t) !== t);

describe('Hausa glossary terms', () => {
  it('reads the Hausa column of the glossary', () => {
    expect(hooked).toEqual(expect.arrayContaining(['Buɗe saituna', 'Baƙi ƙirin']));
  });

  it.each(hooked)('"%s" keeps its hooked letters in every Hausa string', (term) => {
    const plain = new RegExp(`(^|[^\\p{L}])${unhook(term)}($|[^\\p{L}])`, 'iu');
    for (const s of strings(ha)) expect(s).not.toMatch(plain);
  });

  it('catches a term written without its hook', () => {
    const plain = new RegExp(`(^|[^\\p{L}])${unhook('Buɗe saituna')}($|[^\\p{L}])`, 'iu');
    expect('Bude saituna').toMatch(plain);
  });
});
