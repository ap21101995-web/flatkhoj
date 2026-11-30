// FlatKhoj Parking app shell (2026-11-30): no caching, so every open shows live spots and passes.
// The fetch handler only has to exist for the phone to offer "Install app".
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {});
