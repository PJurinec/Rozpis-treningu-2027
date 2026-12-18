const CACHE = "trening-2026-2027-v2";

const ASSETS = [
    "./",
    "./index.html",
    "./manifest.webmanifest",
    "./icon.svg",
    "./apple-touch-icon.png",
    "./icon-192.png",
    "./icon-512.png"
];

self.addEventListener("install", event => {
    event.waitUntil(
        caches.open(CACHE).then(cache => cache.addAll(ASSETS))
    );
    self.skipWaiting();
});

self.addEventListener("activate", event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(key => key.startsWith("trening-") && key !== CACHE)
                    .map(key => caches.delete(key))
            )
        ).then(() => self.clients.claim())
    );
});

self.addEventListener("fetch", event => {
    if (
        event.request.method !== "GET" ||
        new URL(event.request.url).origin !== location.origin
    ) return;

    event.respondWith(
        fetch(event.request).catch(() => caches.match(event.request))
    );
});
