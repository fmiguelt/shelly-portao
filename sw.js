// Service worker: permite abrir a app sem internet.
'use strict';

// A origem fmiguelt.github.io é partilhada com outras páginas: só se mexe em caches com este prefixo.
const PREFIX = 'shelly-portao-';
// Mudar a versão apenas quando a lista de ficheiros mudar; o conteúdo atualiza-se sozinho.
const CACHE = `${PREFIX}v1`;
const FILES = [
    './',
    './manifest.webmanifest',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/icon-maskable-512.png'
];
const URLS = new Set(FILES.map((file) => new URL(file, self.location).href));

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE)
            .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'no-cache' }))))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    if (event.request.method !== 'GET') return;
    const url = new URL(event.request.url);
    url.search = '';
    url.hash = '';
    if (url.pathname.endsWith('/index.html')) url.pathname = url.pathname.slice(0, -'index.html'.length);
    // Só os ficheiros da app. Os pedidos ao Shelly e à tomada seguem diretamente para a rede.
    if (!URLS.has(url.href)) return;

    // Responde com a cópia guardada (imediato, mesmo num Wi-Fi sem internet) e atualiza-a em
    // segundo plano: uma versão nova aparece na abertura seguinte.
    const update = fetch(url.href, { cache: 'no-cache' }).then(async (response) => {
        if (response.ok) {
            const cache = await caches.open(CACHE);
            await cache.put(url.href, response.clone());
        }
        return response;
    });
    event.waitUntil(update.catch(() => {}));
    event.respondWith(
        caches.open(CACHE)
            .then((cache) => cache.match(url.href))
            .then((cached) => cached || update)
    );
});
