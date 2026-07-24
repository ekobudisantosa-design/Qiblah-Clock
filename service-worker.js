const CACHE_NAME = "qibla-prayer-v1";

const urlsToCache = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

// Install
self.addEventListener("install", event => {

  event.waitUntil(

    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))

  );

});

// Activate
self.addEventListener("activate", event => {

  event.waitUntil(

    caches.keys().then(keys =>

      Promise.all(

        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))

      )

    )

  );

});

// Fetch
self.addEventListener("fetch", event => {

  event.respondWith(

    caches.match(event.request)

      .then(response => {

        if (response) return response;

        return fetch(event.request)
          .then(networkResponse => {

            if (
              event.request.method === "GET" &&
              networkResponse.status === 200
            ) {
              const clone = networkResponse.clone();

              caches.open(CACHE_NAME)
                .then(cache => cache.put(event.request, clone));
            }

            return networkResponse;

          })

          .catch(() => {

            return new Response("Offline");

          });

      })

  );

});