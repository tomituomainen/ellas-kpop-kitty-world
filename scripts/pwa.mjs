import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dist = 'dist';
const paths = (await readdir(dist, { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name !== 'sw.js')
  .map(entry => join(entry.parentPath, entry.name).slice(dist.length + 1).replaceAll('\\', '/')).sort();
const hash = createHash('sha256');
hash.update(await readFile(new URL(import.meta.url)));
for (const path of paths) {
  hash.update(path);
  hash.update(await readFile(join(dist, path)));
}
const name = 'ellas-kitty-' + hash.digest('hex').slice(0, 20);
const code = `
const PREFIX = 'ellas-kitty-' + self.registration.scope + '-';
const NAME = PREFIX + ${JSON.stringify(name.slice('ellas-kitty-'.length))};
const FILES = ${JSON.stringify(paths.map(path => './' + path))};
const scoped = path => new URL(path, self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(NAME).then(cache => cache.addAll(
    FILES.map(path => new Request(scoped(path), { cache: 'reload' }))
  )));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith(PREFIX) && key !== NAME)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith(caches.open(NAME).then(async cache => {
    if (event.request.mode === 'navigate') return (await cache.match(scoped('./index.html'))) || fetch(event.request);
    return (await cache.match(event.request, { ignoreVary: true })) || fetch(event.request);
  }));
});
`;
await writeFile(join(dist, 'sw.js'), code);
console.log('Offline-versio ' + name + ': ' + paths.length + ' tiedostoa.');
