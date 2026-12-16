const CACHE_NAME = 'sueldo-sv-v1';

const CORE_ASSETS = [
    '/',
    '/index.html',
    '/style.css',
    '/script.js',
    '/manifest.json',
    '/ico.png',
    '/icon-192.png',
    '/icon-512.png'
];

const STATIC_CDN_ORIGINS = [
    'https://cdn.tailwindcss.com',
    'https://fonts.googleapis.com',
    'https://fonts.gstatic.com',
    'https://cdn.jsdelivr.net',
    'https://flagcdn.com'
];

// Cambia este número cada vez que subas una actualización a Netlify (v1 -> v2 -> v3...)
const CACHE_NAME = 'sueldo-sv-v1.1';

// 1. Instalación: precargar archivos base y quedar en espera si ya existe una versión activa
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
    );
});

// 1.5 Escuchar la confirmación del usuario desde script.js para activar la nueva versión
self.addEventListener('message', (event) => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
});

// 2. Activación: limpiar cachés de versiones anteriores
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys
                    .filter((key) => key !== CACHE_NAME)
                    .map((key) => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

// 3. Intercepción de peticiones
self.addEventListener('fetch', (event) => {
    const { request } = event;

    // Nunca interceptar envíos de formularios (POST) ni peticiones ajenas a HTTP/HTTPS
    if (request.method !== 'GET' || !request.url.startsWith('http')) {
        return;
    }

    const url = new URL(request.url);

    // Archivos propios del sitio: Network First con respaldo en caché
    if (url.origin === self.location.origin) {
        event.respondWith(
            fetch(request)
                .then((networkResponse) => {
                    if (networkResponse && networkResponse.status === 200) {
                        const clone = networkResponse.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
                    }
                    return networkResponse;
                })
                .catch(() =>
                    caches.match(request).then((cached) => {
                        if (cached) return cached;
                        if (request.mode === 'navigate') {
                            return caches.match('/index.html');
                        }
                    })
                )
        );
        return;
    }

    // Recursos estáticos de diseño (Tailwind, Fonts, Bootstrap Icons, FlagCDN): Stale-While-Revalidate
    if (STATIC_CDN_ORIGINS.includes(url.origin)) {
        event.respondWith(
            caches.match(request).then((cached) => {
                const fetchPromise = fetch(request)
                    .then((networkResponse) => {
                        if (networkResponse && (networkResponse.status === 200 || networkResponse.type === 'opaque')) {
                            const clone = networkResponse.clone();
                            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
                        }
                        return networkResponse;
                    })
                    .catch(() => cached);

                return cached || fetchPromise;
            })
        );
    }
    // Google AdSense y otros terceros pasan directo a la red sin cachearse
});