import { readFileSync } from 'fs';
import { join } from 'path';

import { FONT_ATTRIBUTIONS } from '../attributions';

it('lists every in-app attribution in LICENSES.md', () => {
  const doc = readFileSync(join(__dirname, '../../../LICENSES.md'), 'utf8');
  for (const a of FONT_ATTRIBUTIONS) {
    expect(doc).toContain(a.name);
    expect(doc).toContain(a.url);
  }
});
