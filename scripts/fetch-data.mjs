// Downloads the data release named in data/manifest.json into assets/data
// and checks every file against the SHA-256 recorded there. Large files
// never live in git. Runs in CI and on EAS after npm install.
import { Buffer } from 'node:buffer';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(root, 'data/manifest.json'), 'utf8'));
const out = join(root, 'assets/data');
const base = `https://github.com/Realavdulmouhd/allo/releases/download/${manifest.release}`;

export function sha256(buffer) {
  return createHash('sha256').update(buffer).digest('hex');
}

async function fetchFile(name, expected) {
  const target = join(out, name);
  if (existsSync(target) && sha256(readFileSync(target)) === expected) {
    console.log(`ok      ${name} (cached)`);
    return;
  }
  const res = await fetch(`${base}/${name}`);
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`);
  const body = Buffer.from(await res.arrayBuffer());
  const actual = sha256(body);
  if (actual !== expected) throw new Error(`${name}: SHA-256 ${actual}, expected ${expected}`);
  writeFileSync(target, body);
  console.log(`fetched ${name} (${body.length} bytes)`);
}

async function main() {
  const files = Object.entries(manifest.files);
  if (files.length === 0) {
    console.log(`No files pinned for ${manifest.release} yet; nothing to fetch.`);
    return;
  }
  mkdirSync(out, { recursive: true });
  for (const [name, hash] of files) await fetchFile(name, hash);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
