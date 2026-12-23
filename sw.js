// Minimal Service Worker required for Chrome PWA "Install app" support
self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(clients.claim());
});

self.addEventListener('fetch', (event) => {
    // Pass all requests directly to the network so Firebase cloud sync stays live
    event.respondWith(fetch(event.request));
});
