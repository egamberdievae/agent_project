// SaleTrack Service Worker v2
const CACHE = "saletrack-v2"
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/manifest.json",
]

// Install
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then(cache => {
      return cache.addAll(STATIC_ASSETS).catch(() => {})
    })
  )
  self.skipWaiting()
})

// Activate - clean old caches
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  )
  self.clients.claim()
})

// Fetch - network first, then cache
self.addEventListener("fetch", (e) => {
  // Skip API requests
  if (e.request.url.includes("/api/")) return

  e.respondWith(
    fetch(e.request)
      .then(res => {
        // Cache successful GET requests
        if (e.request.method === "GET" && res.status === 200) {
          const clone = res.clone()
          caches.open(CACHE).then(c => c.put(e.request, clone))
        }
        return res
      })
      .catch(() => caches.match(e.request))
  )
})
