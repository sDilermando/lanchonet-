const CACHE_NAME = 'comercio-pwa-cache-v1';

// Arquivos essenciais para funcionamento offline inicial
const urlsToCache = [
    './',
    './index.html',
    './manifest.json'
];

// Evento de Instalação: Salva no cache os arquivos críticos
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('[Service Worker] Fazendo cache dos arquivos');
                return cache.addAll(urlsToCache);
            })
    );
});

// Evento de Ativação: Limpa caches antigos quando há uma nova versão do CACHE_NAME
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheName !== CACHE_NAME) {
                        console.log('[Service Worker] Removendo cache antigo', cacheName);
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Evento Fetch: Intercepta as requisições e retorna do cache (offline) se disponível
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request).then(response => response || fetch(event.request))
    );
});