const CACHE_NAME = 'jogo-memoria-cache-v1';
const urlsToCache = [
  './index.html',
  './jogo.html',
  './style.css',
  './jogo.js',
  './manifest.json',
  './imagens_mg/carta_a.jpg',
  './imagens_mg/Priestella.png',
  './imagens_mg/Priestella2.png',
  './imagens_mg/subaru.png',
  './imagens_mg/emilia.png',
  './imagens_mg/reinhard2.png',
  './imagens_mg/beatrice.png',
  './imagens_mg/otto.png',
  './imagens_mg/garfiel.png',
  './imagens_mg/regulus3.png',
  './imagens_mg/liliana.png',
  './imagens_mg/gula.png',
  './imagens_mg/sirius.png',
  './musica/Greatest Battle OST\'s of All Time Takt of Heroes - TheOSTMaestro (128k).mp3'
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(urlsToCache))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.filter(name => name !== CACHE_NAME)
                    .map(name => caches.delete(name))
            );
        })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => response || fetch(event.request))
            .catch(() => caches.match('./index.html'))
    );
});
