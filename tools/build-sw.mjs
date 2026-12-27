// Génère sw.js : liste des fichiers à garder hors ligne et version calculée sur leur contenu.
// Usage : node tools/build-sw.mjs        (écrit sw.js)
//         node tools/build-sw.mjs --check (échoue si sw.js n'est plus à jour)
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const TEXT = /\.(html|js|css|json|webmanifest|svg)$/;

const list = (dir, re) => readdirSync(join(root, dir), { withFileTypes: true, recursive: true })
  .filter(e => e.isFile() && re.test(e.name))
  .map(e => join(e.parentPath ?? e.path, e.name).slice(root.length + 1).replaceAll('\\', '/'));

export function assets() {
  return [
    'index.html', 'Equi.html', 'manifest.webmanifest',
    ...list('css', /\.css$/), ...list('js', /\.js$/), ...list('content', /\.js$/),
    ...list('assets', /\.(webp|woff2|json)$/), ...list('icons', /\.(png|svg)$/),
  ].sort();
}

export function build() {
  const files = assets();
  const hash = createHash('sha256');
  for (const f of files) {
    const buf = readFileSync(join(root, f));
    hash.update(f);
    hash.update(TEXT.test(f) ? buf.toString('utf8').replace(/\r\n/g, '\n') : buf);
  }
  const version = hash.digest('hex').slice(0, 12);
  return `// Fichier généré par tools/build-sw.mjs : ne pas modifier à la main.
const CACHE = 'equi-v2-${version}';
const FILES = ${JSON.stringify(['./', ...files.map(f => './' + f)], null, 1)};

const scope = new URL('./', self.location.href);
const urls = FILES.map(f => new URL(f, scope).href);

self.addEventListener('install', event => event.waitUntil(
  caches.open(CACHE).then(cache => cache.addAll(urls.map(u => new Request(u, { cache: 'reload' })))),
));

self.addEventListener('activate', event => event.waitUntil((async () => {
  // L'origine github.io est partagée : on ne supprime que les caches d'Équi.
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith('equi') && k !== CACHE).map(k => caches.delete(k)));
  await self.clients.claim();
})()));

self.addEventListener('message', event => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
  if (event.data === 'STATUS') event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const found = await Promise.all(urls.map(u => cache.match(u)));
    event.ports[0]?.postMessage({ ready: found.every(Boolean), version: CACHE });
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    try {
      return await fetch(request);
    } catch (error) {
      if (request.mode === 'navigate') return (await cache.match(new URL('./index.html', scope).href)) || Response.error();
      throw error;
    }
  })());
});
`;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const out = build();
  const target = join(root, 'sw.js');
  if (process.argv.includes('--check')) {
    const now = readFileSync(target, 'utf8').replace(/\r\n/g, '\n');
    if (now !== out) { console.error('sw.js n’est pas à jour : lancez node tools/build-sw.mjs'); process.exit(1); }
    console.log('sw.js à jour');
  } else {
    writeFileSync(target, out);
    console.log('sw.js généré');
  }
}
