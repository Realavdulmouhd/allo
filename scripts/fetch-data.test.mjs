import assert from 'node:assert/strict';
import { Buffer } from 'node:buffer';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { sha256 } from './fetch-data.mjs';

const manifest = JSON.parse(
  readFileSync(new URL('../data/manifest.json', import.meta.url), 'utf8'),
);

test('hashes the way sha256sum does', () => {
  assert.equal(
    sha256(Buffer.from('abc')),
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
  );
});

test('pins plain file names to full SHA-256 hashes', () => {
  assert.match(manifest.release, /^data-v\d+$/);
  for (const [name, hash] of Object.entries(manifest.files)) {
    assert.match(name, /^[\w.-]+$/);
    assert.match(hash, /^[0-9a-f]{64}$/);
  }
});
