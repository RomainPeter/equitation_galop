// Fichier généré par tools/build-sw.mjs : ne pas modifier à la main.
const CACHE = 'equi-v2-12719e773f5c';
const FILES = [
 "./",
 "./Equi.html",
 "./assets/fonts/andika-latin-400-normal.woff2",
 "./assets/fonts/andika-latin-700-normal.woff2",
 "./assets/fonts/andika-latin-ext-400-normal.woff2",
 "./assets/fonts/andika-latin-ext-700-normal.woff2",
 "./assets/fonts/fredoka-latin-600-normal.woff2",
 "./assets/fonts/fredoka-latin-ext-600-normal.woff2",
 "./assets/photos/beh/beh-flehmen.webp",
 "./assets/photos/beh/beh-toilettage.webp",
 "./assets/photos/breed/breed-arabe.webp",
 "./assets/photos/breed/breed-camargue.webp",
 "./assets/photos/breed/breed-connemara.webp",
 "./assets/photos/breed/breed-fjord.webp",
 "./assets/photos/breed/breed-haflinger.webp",
 "./assets/photos/breed/breed-percheron.webp",
 "./assets/photos/breed/breed-pottok.webp",
 "./assets/photos/breed/breed-shetland.webp",
 "./assets/photos/coat/coat-brule.webp",
 "./assets/photos/coat/coat-gris.webp",
 "./assets/photos/coat/coat-isabelle.webp",
 "./assets/photos/coat/coat-palomino.webp",
 "./assets/photos/coat/coat-pie.webp",
 "./assets/photos/coat/coat-souris.webp",
 "./assets/photos/coat/coat-tachete.webp",
 "./assets/photos/credits.json",
 "./assets/photos/disc/disc-attelage.webp",
 "./assets/photos/disc/disc-cross.webp",
 "./assets/photos/disc/disc-cso.webp",
 "./assets/photos/disc/disc-dressage.webp",
 "./assets/photos/disc/disc-endurance.webp",
 "./assets/photos/disc/disc-horseball.webp",
 "./assets/photos/food/food-carrot.webp",
 "./assets/photos/food/food-grain.webp",
 "./assets/photos/food/food-grass.webp",
 "./assets/photos/food/food-hay.webp",
 "./assets/photos/food/food-pellets.webp",
 "./assets/photos/food/food-straw.webp",
 "./assets/photos/house/house-box.webp",
 "./assets/photos/house/house-paddock.webp",
 "./assets/photos/house/house-pre.webp",
 "./assets/photos/job/job-farrier.webp",
 "./assets/photos/mark/mark-balzane.webp",
 "./assets/photos/mark/mark-entete.webp",
 "./assets/photos/mark/mark-liste.webp",
 "./assets/photos/obj/obj-mors.webp",
 "./assets/photos/pansage/o1.webp",
 "./assets/photos/pansage/o2.webp",
 "./assets/photos/pansage/o3.webp",
 "./assets/photos/pansage/o4.webp",
 "./assets/photos/robes/a1.webp",
 "./assets/photos/robes/a2.webp",
 "./assets/photos/robes/a3.webp",
 "./assets/photos/robes/b1.webp",
 "./assets/photos/robes/b2.webp",
 "./assets/photos/robes/b3.webp",
 "./assets/photos/robes/n1.webp",
 "./assets/photos/robes/n2.webp",
 "./assets/photos/robes/n3.webp",
 "./assets/photos/scene/scene-bridle.webp",
 "./assets/photos/scene/scene-halter.webp",
 "./assets/photos/scene/scene-hoof.webp",
 "./assets/photos/scene/scene-horse.webp",
 "./assets/photos/scene/scene-reins.webp",
 "./assets/photos/scene/scene-saddle-horse.webp",
 "./assets/photos/scene/scene-saddle.webp",
 "./content/activities.js",
 "./content/galop1.js",
 "./content/galop2.js",
 "./content/galop3.js",
 "./content/scenes.js",
 "./content/skills.js",
 "./content/sources.js",
 "./css/app.css",
 "./icons/app.svg",
 "./icons/icon-180.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/maskable-512.png",
 "./index.html",
 "./js/arena.js",
 "./js/audio.js",
 "./js/badges.js",
 "./js/content.js",
 "./js/games.js",
 "./js/main.js",
 "./js/media.js",
 "./js/quiz.js",
 "./js/srs.js",
 "./js/store.js",
 "./js/ui.js",
 "./js/views.js",
 "./manifest.webmanifest"
];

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
