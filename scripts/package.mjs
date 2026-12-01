import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { zipSync } from 'fflate';

const output = {};
for (const entry of await readdir('dist', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = entry.parentPath.replaceAll('\\', '/') + '/' + entry.name;
  output[path.slice(5)] = new Uint8Array(await readFile(path));
}
await mkdir('release', { recursive: true });
const file = 'release/ellas-kpop-kitty-world.zip';
await writeFile(file, zipSync(output));
console.log('Paikallinen julkaisupaketti: ' + file);
