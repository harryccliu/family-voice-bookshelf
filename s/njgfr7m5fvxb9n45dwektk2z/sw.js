// Minimal pass-through Service Worker so Android Chrome enables full-screen PWA install
// without interfering with <audio> range streaming or fresh catalog.json updates.
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Always fetch fresh audio & catalog from network
  event.respondWith(fetch(event.request));
});
