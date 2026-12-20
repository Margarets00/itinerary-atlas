// Only public gallery image URLs sent by the active planner tab are eligible.
const shelf = "atlas-venue-photos-v1";
const galleries = new Map();
self.addEventListener("install", (e) => e.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("message", (e) => {
  if (
    e.data?.type !== "venue-photos" ||
    !e.source?.id ||
    !Array.isArray(e.data.urls)
  )
    return;
  if (galleries.size >= 12) galleries.delete(galleries.keys().next().value);
  galleries.set(e.source.id, new Set(e.data.urls));
});
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || r.destination !== "image" || r.mode !== "no-cors")
    return;
  const u = new URL(r.url);
  if (
    u.origin === location.origin
      ? !u.href.startsWith(self.registration.scope + "assets/")
      : u.protocol !== "https:"
  )
    return;
  if (u.hostname === "img.wongnai.com")
    u.pathname = u.pathname.replace("/p/256x256/", "/p/800x0/");
  const response = (async () => {
    const cache = await caches.open(shelf).catch(() => null);
    if (cache) {
      const hit = await cache
        .match(u.href, { ignoreVary: true })
        .catch(() => null);
      if (hit) return { image: hit };
      if (u.href !== r.url) {
        const thumb = await cache
          .match(r.url, { ignoreVary: true })
          .catch(() => null);
        if (thumb) return { image: thumb };
      }
    }
    const image = await fetch(r);
    if (!cache || !(image.ok || image.type === "opaque")) return { image };
    // Reuse the exact response, never fetch an extra image on mobile data.
    if (!galleries.has(e.clientId)) {
      const client = await self.clients.get(e.clientId).catch(() => null);
      client?.postMessage({ type: "request-venue-photos" });
    }
    if (!galleries.get(e.clientId)?.has(u.href)) return { image };
    const saved = cache.put(r.url, image.clone()).catch(() => {});
    return { image, saved };
  })();
  e.respondWith(response.then((x) => x.image));
  e.waitUntil(response.then((x) => x.saved).catch(() => {}));
});
