// Keeps Toverschool Sterrenlicht working without internet.
// Change VERSION whenever a file changes, so tablets pick up the new version.
const VERSION = 'toverschool-v31';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-180.png', './css/app.css',
  './css/modern.css',
  './css/animatie.css', './css/wereld.css',
  './css/duel.css',
  './css/leerschool.css', './css/avontuur.css', './css/ploeg.css',
  './js/av-kunst.js', './js/av-dingen.js', './js/avontuur.js', './js/av-breuken.js', './js/wereld.js', './js/av-dingen2.js', './js/av-tafels.js', './js/av-getallen.js', './js/av-meten.js', './js/av-verhaal.js', './js/av-taal.js', './js/av-woorden.js', './js/av-pap.js', './js/av-baas.js', './js/ouder.js', './js/nies.js',
  './js/leerschool.js', './js/trucs.js', './js/verbindingen.js',
  './js/les-getallen.js', './js/les-keerdeel.js', './js/les-breuken.js', './js/les-meten.js', './js/les-spelling.js', './js/les-taal.js', './js/les-papiamentu.js', './js/les-jong-rekenen.js', './js/les-jong-taal.js',
  './fonts/fredoka-latin-wght-normal.woff2',
  './fonts/nunito-latin-wght-normal.woff2',
  './js/util.js', './js/i18n.js', './js/visuals.js', './js/art.js', './js/ploeg-motor.js', './js/ploeg-figuren.js', './js/ploeg-bijrollen.js',
  './js/kleren.js',
  './js/animatie.js',
  './js/duel.js', './js/fun.js', './js/rekenen.js', './js/taal.js', './js/papiamentu.js', './js/engine.js', './js/cast.js', './js/groepen.js', './js/leerhulp.js', './js/inhoud.js', './js/motoren.js', './js/taalmotoren.js', './js/leven.js', './js/eiland.js', './js/gezin.js', './js/vriendjes.js', './js/diepte.js', './js/editor2.js', './js/strip.js', './js/app.js',
  './js/review.js', './js/voice.js', './js/extra.js', './js/sw-register.js', './js/start.js', './js/theme.js', './js/motion.js', './js/garden.js', './js/delight.js', './js/collect.js', './js/games2.js',
  ...['sky-day', 'sky-night', 'clouds', 'sea-day', 'sea-night', 'houses', 'bridge', 'lights'].map(f => `./img/scene/${f}.svg`)];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Try the network first (so updates arrive), fall back to the saved copy when offline.
// 'no-cache' = always ask the server if the file is still current, so old and new files never get mixed after an update.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
