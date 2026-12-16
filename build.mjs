import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const output = path.join(root, 'dist');

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const entry of [
  'index.html',
  'contact.html',
  'privacy-policy.html',
  'service.html',
  'terms-and-conditions.html',
  'style.css',
  'language.js',
  'assets',
]) {
  await cp(path.join(root, entry), path.join(output, entry), {
    recursive: true,
  });
}

const rootEntries = await readdir(root, { withFileTypes: true });
for (const entry of rootEntries) {
  if (!entry.isFile()) continue;
  if (/\.(?:mp3|mp4|png|jpg|jpeg|webp)$/i.test(entry.name)) {
    await cp(path.join(root, entry.name), path.join(output, entry.name));
  }
}
