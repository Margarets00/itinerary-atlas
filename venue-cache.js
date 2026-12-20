// Deployed beside index.html. No page, auth, location or API response caching.
const shelf = "atlas-venue-photos-v1";
self.addEventListener("install", (e) => e.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || r.destination !== "image" || r.mode !== "no-cors")
    return;
  const u = new URL(r.url);
  if (u.protocol !== "https:" && u.origin !== location.origin) return;
  if (
    u.origin === location.origin &&
    !u.href.startsWith(self.registration.scope + "assets/")
  )
    return;
  if (u.hostname === "img.wongnai.com")
    u.pathname = u.pathname.replace("/p/256x256/", "/p/800x0/");
  e.respondWith(
    caches
      .match(u.href, { cacheName: shelf, ignoreVary: true })
      .catch(() => undefined)
      .then((photo) => photo || fetch(r)),
  );
});
