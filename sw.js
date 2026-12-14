// Erst Netz, dann Cache: neue Vokabeln kommen sofort an, offline geht es trotzdem.
const C = "latein-v4";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); return r;
  }).catch(() => caches.match(e.request)));
});
