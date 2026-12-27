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
async function mediaRange(response, range) {
  const bounds = /^bytes=([0-9]*)-([0-9]*)$/.exec(range);
  if (!bounds || (!bounds[1] && !bounds[2])) return response;
  const file = await response.blob();
  const start = bounds[1] ? Number(bounds[1]) : Math.max(0, file.size - Number(bounds[2]));
  const end = bounds[1] && bounds[2] ? Math.min(Number(bounds[2]), file.size - 1) : file.size - 1;
  if (start >= file.size || start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + file.size } });
  }
  return new Response(file.slice(start, end + 1), { status: 206, headers: {
    'Accept-Ranges': 'bytes',
    'Content-Range': 'bytes ' + start + '-' + end + '/' + file.size,
    'Content-Length': String(end - start + 1),
    'Content-Type': 'audio/mpeg',
  } });
}
self.addEventListener('install', event => {
  event.waitUntil(caches.open(NAME).then(cache => cache.addAll(
    FILES.map(path => new Request(scoped(path), { cache: 'reload' }))
  )).then(() => self.skipWaiting()));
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
    const cached = await cache.match(event.request, { ignoreVary: true });
    if (!cached) return fetch(event.request);
    const range = event.request.headers.get('Range');
    if (range && event.request.url.startsWith(scoped('./assets/music/'))) return mediaRange(cached, range);
    return cached;
  }));
});
`;
await writeFile(join(dist, 'sw.js'), code);
console.log('Offline-versio ' + name + ': ' + paths.length + ' tiedostoa.');
