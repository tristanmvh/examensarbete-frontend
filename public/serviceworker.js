importScripts("./data.js");


const CACHE_NAME = "v6";

//Puts requested resource in cache
const putInCache = async (request, response) => {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response);
};

const cacheFirst = async ({ request, fallbackUrl }) => {
    // First try to get the resource from the cache.
    const responseFromCache = await caches.match(request);
    if (responseFromCache) {
        return responseFromCache;
    }

    // If the response was not found in the cache,
    // try to get the resource from the network.
    try {
        const responseFromNetwork = await fetch(request);
        // If the network request succeeded, clone the response:
        // - put one copy in the cache, for the next time
        // - return the original to the app
        // Cloning is needed because a response can only be consumed once.
        putInCache(request, responseFromNetwork.clone());
        return responseFromNetwork;
    } catch (error) {
        // If the network request failed,
        // get the fallback response from the cache.
        const fallbackResponse = await caches.match(fallbackUrl);
        if (fallbackResponse) {
            return fallbackResponse;
        }
        // When even the fallback response is not available,
        // there is nothing we can do, but we must always
        // return a Response object.
        return new Response("Network error happened", {
            status: 408,
            headers: { "Content-Type": "text/plain" },
        });
    }
};

//Handler for POST requests to /api/notes/new.php
const noteHandler = async (request, clientId) => {
    const clone = request.clone();

    try {
        const res = await fetch(request);

        if (res.ok) {
            return res
        } else {
            const requestBody = new URLSearchParams(
                await clone.text()
            );

            idbSaveNote({
                content: requestBody.get("content"),
                userId: parseInt(requestBody.get("userId"))
            });

            return new Response("Saved in IndexedDB", { status: 201 });
        }
    } catch (error) {
        const requestBody = new URLSearchParams(
            await clone.text()
        );

        idbSaveNote({
            content: requestBody.get("content"),
            userId: parseInt(requestBody.get("userId"))
        });

        return new Response("Saved in IndexedDB", { status: 201 });
    }
}

//Upload local notes to server

const syncWithServer = async () => {
    const localNotes = await idbGetAll();

    if (localNotes.length > 0) {
        localNotes.forEach(async (note) => {

            const res = await fetch("/api/notes/new.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams({
                    content: note.content,
                    userId: note.userId,
                })
            });

            if (res.ok) {
                idbDelete(note.id);
            }
        });
    }
}

//EventListeners

//Upon installation, cache necessary resources before continuing
self.addEventListener("install", (event) => {
    self.skipWaiting(); //Forces a waiting SW to to become the active SW

    event.waitUntil((async () => {
        const cache = await caches.open(CACHE_NAME);
        return cache.addAll([
            "/",
            "/main.js",
            "index.html",
            "app.css"
        ]);
    }));
});

self.addEventListener("fetch", async (event) => {
    const request = event.request;
    const url = request.url;

    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request).catch(() => caches.match("/"))
        );
        return;
    }

    // If the request address is not the type of http(s), the execution of the function 
    // should not be proceeded.
    // This way, addresses like chrome-extension://... will be ignored.
    if (!(url.indexOf("http") === 0)) {
        return;
    }

    if (request.method !== "POST") {

        // When /api/notes/find.php is fetched, we first want to reach out to the server 
        // so that uncached notes gets discovered. 
        //  - If the request is successful, it will be stored in cache and returned.
        //  - if its unreachable (server down or user offline and so on), 
        //    the service worker should fall back and return the latest cached response.

        //We also want to do the same for /api/auth.php
        if (url.includes("/api/notes/find.php") || url.includes("/api/auth.php")) {
            event.respondWith(
                fetch(request)
                    .then(response => {
                        const clone = response.clone();
                        caches.open(CACHE_NAME).then(cache => {
                            cache.put(request, clone);
                        });
                        return response;
                    })
                    .catch(() => caches.match(request))
            );
            return;
        } else {
            event.respondWith(
                cacheFirst({
                    request: request,
                    fallbackUrl: "/not-found",
                }),
            );
        }


    } else if (request.method === "POST") {
        if (url.includes("/api/notes/new.php")) {
            event.respondWith(noteHandler(request, event.clientId));
        } else return;
    }
});


self.addEventListener("activate", (event) => {
    event.waitUntil(syncWithServer())
    event.waitUntil(
        Promise.all([
            caches.keys().then(keys =>
                Promise.all(
                    keys.map(key => {
                        if (key !== CACHE_NAME) {
                            return caches.delete(key);
                        }
                    })
                )
            )
        ])
    );
});