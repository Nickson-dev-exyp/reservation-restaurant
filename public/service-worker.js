const CACHE_NAME = "maison-lune-shell-v16";
const APP_SHELL = [
    "/",
    "/styles.css?v=16",
    "/app.js?v=16",
    "/manifest.webmanifest",
    "/icons/icon-192.png",
    "/icons/icon-512.png",
    "/assets/restaurant-neon.jpg",
    "/assets/fresh-produce.jpg",
    "/assets/dinner-spread.jpg",
    "/assets/cocktails.jpg",
    "/assets/shared-wrap.jpg",
    "/assets/fresh-drinks.jpg",
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys
                    .filter((key) => key.startsWith("maison-lune-") && key !== CACHE_NAME)
                    .map((key) => caches.delete(key)),
            ))
            .then(() => self.clients.claim()),
    );
});

self.addEventListener("fetch", (event) => {
    const requestUrl = new URL(event.request.url);
    if (event.request.method !== "GET" || requestUrl.origin !== self.location.origin) {
        return;
    }

    if (requestUrl.pathname.startsWith("/api/")) {
        event.respondWith(
            fetch(event.request).catch(() => new Response(
                JSON.stringify({ error: "You are offline. Reconnect to manage reservations." }),
                {
                    status: 503,
                    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
                },
            )),
        );
        return;
    }

    event.respondWith(
        caches.match(event.request)
            .then((cachedResponse) => cachedResponse || fetch(event.request)),
    );
});
