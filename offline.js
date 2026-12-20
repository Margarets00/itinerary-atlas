// Build substitutes only public asset paths. No RPC, auth, query URLs or documents.
const cacheName = "atlas-static-" + "09fed2d2ef89fe67";
const root = self.registration.scope;
const assets = new Set(["assets/EmS0-C8zPF7Mi.webp","assets/EmS2-CpL8sp6r.webp","assets/Grand_Palace0-DJziGnAE.jpg","assets/Inc0-BFk_fU6U.webp","assets/Jom1-BA_r4aAy.webp","assets/Jom2-CIHErZDJ.webp","assets/Khl4-BNTpjIJC.webp","assets/Ko_0-CEUiOahH.webp","assets/Ko_1-BG3lqDam.webp","assets/Pad_thai0-B4ceA37f.jpg","assets/Pat0-DARoo94V.webp","assets/San1-DMzAY_Fc.webp","assets/San2-2mIw4XOX.webp","assets/Suv3-BgM-QrLy.webp","assets/Ter3-Dsdhbt1Y.webp","assets/Wat_Arun0-DApvpuY5.jpg","assets/Wat_Arun8-DB8GKTHq.jpg","assets/Wat_Pho4-D5dBMsVv.jpg","assets/bangkok-iryy3hE-.webp","assets/coast-BPH375xz.webp","assets/controller-Bc-byeR2.css","assets/controller-CRiZzgoZ.js","assets/drag-measure-CdODAdpH.js","assets/gulf-DLTNR0Fx.webp","assets/icn-CgIQUxUs.webp","assets/index-kMP_VFhb.js","assets/inter-cyrillic-ext-wght-normal-msQlbvh4.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-greek-ext-wght-normal-B3KD7d9_.woff2","assets/inter-greek-wght-normal-Cya7PFu9.woff2","assets/inter-latin-ext-wght-normal-D1UEuuI2.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/inter-vietnamese-wght-normal-DhWuCktV.woff2","assets/layout-fetched-CH2dpZw1.js","assets/measure-PVgsExk6.js","assets/oldtown-C4uyN5Wi.webp","assets/pattaya-CMrOVVQ2.webp","assets/pretendard-0-wght-normal-BHUkWNFR.woff2","assets/pretendard-1-wght-normal-C-__qv6_.woff2","assets/pretendard-10-wght-normal-DzSWztS8.woff2","assets/pretendard-11-wght-normal-CqVmlKJn.woff2","assets/pretendard-12-wght-normal-BHuZSgT0.woff2","assets/pretendard-13-wght-normal-C42mj_j2.woff2","assets/pretendard-14-wght-normal-Bl512uUX.woff2","assets/pretendard-15-wght-normal-D04iXIE3.woff2","assets/pretendard-16-wght-normal-BQUnS2GX.woff2","assets/pretendard-17-wght-normal-BfZSA-Xc.woff2","assets/pretendard-18-wght-normal-CwAxMC3C.woff2","assets/pretendard-19-wght-normal-CJu4Zcdo.woff2","assets/pretendard-2-wght-normal-dCZkyKLw.woff2","assets/pretendard-20-wght-normal-Ig1-z3n5.woff2","assets/pretendard-21-wght-normal-yKPEdLXC.woff2","assets/pretendard-22-wght-normal-CSqxKoOs.woff2","assets/pretendard-23-wght-normal-DK80wi0t.woff2","assets/pretendard-24-wght-normal-CmkE8Q8D.woff2","assets/pretendard-25-wght-normal-CsoWBIZB.woff2","assets/pretendard-26-wght-normal-Sozl8dw8.woff2","assets/pretendard-27-wght-normal-CT6nuW9L.woff2","assets/pretendard-28-wght-normal-CpO0Y96p.woff2","assets/pretendard-29-wght-normal-D6hjrUWm.woff2","assets/pretendard-3-wght-normal-Dqw33sf4.woff2","assets/pretendard-30-wght-normal-CWDM1c0J.woff2","assets/pretendard-31-wght-normal-CdmyZ5mm.woff2","assets/pretendard-32-wght-normal-CGnFWD2i.woff2","assets/pretendard-33-wght-normal--0OT__YQ.woff2","assets/pretendard-34-wght-normal-CaCS33Md.woff2","assets/pretendard-35-wght-normal-DWFYRGLp.woff2","assets/pretendard-36-wght-normal-Dn5IBRQB.woff2","assets/pretendard-37-wght-normal-BD6FyOtY.woff2","assets/pretendard-38-wght-normal-D4hu443z.woff2","assets/pretendard-39-wght-normal-B_7wfth9.woff2","assets/pretendard-4-wght-normal-Bvh2YGoc.woff2","assets/pretendard-40-wght-normal-BDaOfdUe.woff2","assets/pretendard-41-wght-normal-BUACvzZC.woff2","assets/pretendard-42-wght-normal-Dp-5mnyL.woff2","assets/pretendard-43-wght-normal-DHdpry7N.woff2","assets/pretendard-44-wght-normal-qHopVhdd.woff2","assets/pretendard-45-wght-normal-BniyRFfm.woff2","assets/pretendard-46-wght-normal-BMRq7xC-.woff2","assets/pretendard-47-wght-normal-B-cWO2pw.woff2","assets/pretendard-48-wght-normal-Ct-fWrPO.woff2","assets/pretendard-49-wght-normal-BblQVys9.woff2","assets/pretendard-5-wght-normal-K_MNGNCe.woff2","assets/pretendard-50-wght-normal-C8IyFH7L.woff2","assets/pretendard-51-wght-normal-Bxd0gTAs.woff2","assets/pretendard-52-wght-normal-CNgqKOOJ.woff2","assets/pretendard-53-wght-normal-BSRnyb-u.woff2","assets/pretendard-54-wght-normal-Dt2-cQkx.woff2","assets/pretendard-55-wght-normal-jFgflYjX.woff2","assets/pretendard-56-wght-normal-BwZdvJZQ.woff2","assets/pretendard-57-wght-normal-BwFDg-Fs.woff2","assets/pretendard-58-wght-normal-DlucQts_.woff2","assets/pretendard-59-wght-normal-CMkWjhdo.woff2","assets/pretendard-6-wght-normal-Bxhohlcm.woff2","assets/pretendard-60-wght-normal-CeHezjjf.woff2","assets/pretendard-61-wght-normal-PUuTnod4.woff2","assets/pretendard-62-wght-normal-DGSAWCfb.woff2","assets/pretendard-63-wght-normal-B35xsm4O.woff2","assets/pretendard-64-wght-normal-CTbrgYF9.woff2","assets/pretendard-65-wght-normal-B66rjuyf.woff2","assets/pretendard-66-wght-normal-C3HqaDeY.woff2","assets/pretendard-67-wght-normal-BmuXdlDy.woff2","assets/pretendard-68-wght-normal-DS9B48d0.woff2","assets/pretendard-69-wght-normal-YT16ymcp.woff2","assets/pretendard-7-wght-normal-E2HaA55t.woff2","assets/pretendard-70-wght-normal-BUXiAGMT.woff2","assets/pretendard-71-wght-normal-DuPZj8us.woff2","assets/pretendard-72-wght-normal-pYYGrEQR.woff2","assets/pretendard-73-wght-normal-DMrK970F.woff2","assets/pretendard-74-wght-normal-D4tQnymK.woff2","assets/pretendard-75-wght-normal-CxKdrRNf.woff2","assets/pretendard-76-wght-normal-DhPm2b_q.woff2","assets/pretendard-77-wght-normal-DwaxqOC8.woff2","assets/pretendard-78-wght-normal-DhqRbBzT.woff2","assets/pretendard-79-wght-normal-XpoyPP38.woff2","assets/pretendard-8-wght-normal-CRbJhhyA.woff2","assets/pretendard-80-wght-normal-DsV9Qp_h.woff2","assets/pretendard-81-wght-normal-BZzF9Hb3.woff2","assets/pretendard-82-wght-normal-BgAHe30u.woff2","assets/pretendard-83-wght-normal-DF-zBLLe.woff2","assets/pretendard-84-wght-normal-Brb8EsYQ.woff2","assets/pretendard-85-wght-normal-Byo_x2hf.woff2","assets/pretendard-86-wght-normal-XG7lTN_6.woff2","assets/pretendard-87-wght-normal-Lzui2vbK.woff2","assets/pretendard-88-wght-normal-CqX6JSgh.woff2","assets/pretendard-89-wght-normal-DOzqWPpX.woff2","assets/pretendard-9-wght-normal-Btb3bmS6.woff2","assets/pretendard-90-wght-normal-BF7RiZjm.woff2","assets/pretendard-91-wght-normal-Csm0YNoH.woff2","assets/resort-CfrhZHIr.webp","assets/road-worker-D0X7IywH.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/urban-CAudQhOY.webp","atlas-plane-v1-180.png","atlas-plane-v1-192.png","atlas-plane-v1-32.png","index.html","maps/10-797-472.bin","maps/10-797-473.bin","maps/10-797-474.bin","maps/10-797-475.bin","maps/10-798-472.bin","maps/10-798-473.bin","maps/10-798-474.bin","maps/10-798-475.bin","maps/10-799-472.bin","maps/10-799-473.bin","maps/10-799-474.bin","maps/10-799-475.bin","maps/11-1595-944.bin","maps/11-1595-945.bin","maps/11-1595-946.bin","maps/11-1595-947.bin","maps/11-1595-948.bin","maps/11-1595-949.bin","maps/11-1595-950.bin","maps/11-1595-951.bin","maps/11-1596-944.bin","maps/11-1596-945.bin","maps/11-1596-946.bin","maps/11-1596-947.bin","maps/11-1596-948.bin","maps/11-1596-949.bin","maps/11-1596-950.bin","maps/11-1596-951.bin","maps/11-1597-944.bin","maps/11-1597-945.bin","maps/11-1597-946.bin","maps/11-1597-947.bin","maps/11-1597-948.bin","maps/11-1597-949.bin","maps/11-1597-950.bin","maps/11-1597-951.bin","maps/11-1598-944.bin","maps/11-1598-945.bin","maps/11-1598-946.bin","maps/11-1598-947.bin","maps/11-1598-948.bin","maps/11-1598-949.bin","maps/11-1598-950.bin","maps/11-1598-951.bin","maps/11-1599-944.bin","maps/11-1599-945.bin","maps/11-1599-946.bin","maps/11-1599-947.bin","maps/11-1599-948.bin","maps/11-1599-949.bin","maps/11-1599-950.bin","maps/11-1599-951.bin","maps/12-3190-1888.bin","maps/12-3190-1889.bin","maps/12-3190-1890.bin","maps/12-3190-1891.bin","maps/12-3190-1892.bin","maps/12-3190-1893.bin","maps/12-3190-1894.bin","maps/12-3190-1895.bin","maps/12-3190-1896.bin","maps/12-3190-1897.bin","maps/12-3190-1898.bin","maps/12-3190-1899.bin","maps/12-3190-1900.bin","maps/12-3190-1901.bin","maps/12-3190-1902.bin","maps/12-3191-1888.bin","maps/12-3191-1889.bin","maps/12-3191-1890.bin","maps/12-3191-1891.bin","maps/12-3191-1892.bin","maps/12-3191-1893.bin","maps/12-3191-1894.bin","maps/12-3191-1895.bin","maps/12-3191-1896.bin","maps/12-3191-1897.bin","maps/12-3191-1898.bin","maps/12-3191-1899.bin","maps/12-3191-1900.bin","maps/12-3191-1901.bin","maps/12-3191-1902.bin","maps/12-3192-1888.bin","maps/12-3192-1889.bin","maps/12-3192-1890.bin","maps/12-3192-1891.bin","maps/12-3192-1892.bin","maps/12-3192-1893.bin","maps/12-3192-1894.bin","maps/12-3192-1895.bin","maps/12-3192-1896.bin","maps/12-3192-1897.bin","maps/12-3192-1898.bin","maps/12-3192-1899.bin","maps/12-3192-1900.bin","maps/12-3192-1901.bin","maps/12-3192-1902.bin","maps/12-3193-1888.bin","maps/12-3193-1889.bin","maps/12-3193-1890.bin","maps/12-3193-1891.bin","maps/12-3193-1892.bin","maps/12-3193-1893.bin","maps/12-3193-1894.bin","maps/12-3193-1895.bin","maps/12-3193-1896.bin","maps/12-3193-1897.bin","maps/12-3193-1898.bin","maps/12-3193-1899.bin","maps/12-3193-1900.bin","maps/12-3193-1901.bin","maps/12-3193-1902.bin","maps/12-3194-1888.bin","maps/12-3194-1889.bin","maps/12-3194-1890.bin","maps/12-3194-1891.bin","maps/12-3194-1892.bin","maps/12-3194-1893.bin","maps/12-3194-1894.bin","maps/12-3194-1895.bin","maps/12-3194-1896.bin","maps/12-3194-1897.bin","maps/12-3194-1898.bin","maps/12-3194-1899.bin","maps/12-3194-1900.bin","maps/12-3194-1901.bin","maps/12-3194-1902.bin","maps/12-3195-1888.bin","maps/12-3195-1889.bin","maps/12-3195-1890.bin","maps/12-3195-1891.bin","maps/12-3195-1892.bin","maps/12-3195-1893.bin","maps/12-3195-1894.bin","maps/12-3195-1895.bin","maps/12-3195-1896.bin","maps/12-3195-1897.bin","maps/12-3195-1898.bin","maps/12-3195-1899.bin","maps/12-3195-1900.bin","maps/12-3195-1901.bin","maps/12-3195-1902.bin","maps/12-3196-1888.bin","maps/12-3196-1889.bin","maps/12-3196-1890.bin","maps/12-3196-1891.bin","maps/12-3196-1892.bin","maps/12-3196-1893.bin","maps/12-3196-1894.bin","maps/12-3196-1895.bin","maps/12-3196-1896.bin","maps/12-3196-1897.bin","maps/12-3196-1898.bin","maps/12-3196-1899.bin","maps/12-3196-1900.bin","maps/12-3196-1901.bin","maps/12-3196-1902.bin","maps/12-3197-1888.bin","maps/12-3197-1889.bin","maps/12-3197-1890.bin","maps/12-3197-1891.bin","maps/12-3197-1892.bin","maps/12-3197-1893.bin","maps/12-3197-1894.bin","maps/12-3197-1895.bin","maps/12-3197-1896.bin","maps/12-3197-1897.bin","maps/12-3197-1898.bin","maps/12-3197-1899.bin","maps/12-3197-1900.bin","maps/12-3197-1901.bin","maps/12-3197-1902.bin","maps/12-3198-1888.bin","maps/12-3198-1889.bin","maps/12-3198-1890.bin","maps/12-3198-1891.bin","maps/12-3198-1892.bin","maps/12-3198-1893.bin","maps/12-3198-1894.bin","maps/12-3198-1895.bin","maps/12-3198-1896.bin","maps/12-3198-1897.bin","maps/12-3198-1898.bin","maps/12-3198-1899.bin","maps/12-3198-1900.bin","maps/12-3198-1901.bin","maps/12-3198-1902.bin","maps/12-3199-1888.bin","maps/12-3199-1889.bin","maps/12-3199-1890.bin","maps/12-3199-1891.bin","maps/12-3199-1892.bin","maps/12-3199-1893.bin","maps/12-3199-1894.bin","maps/12-3199-1895.bin","maps/12-3199-1896.bin","maps/12-3199-1897.bin","maps/12-3199-1898.bin","maps/12-3199-1899.bin","maps/12-3199-1900.bin","maps/12-3199-1901.bin","maps/12-3199-1902.bin","maps/8-199-118.bin","maps/9-398-236.bin","maps/9-398-237.bin","maps/9-399-236.bin","maps/9-399-237.bin","maps/moto-v1.bin","maps/names.bin","maps/roads.bin"].map((file) => new URL(file, root).href));
const index = new URL("index.html", root).href;
self.addEventListener("install", (e) =>
  e.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      const queue = [...assets];
      const prior = (await caches.keys()).filter(
        (n) => n.startsWith("atlas-static-") && n !== cacheName,
      );
      const existing = prior.length
        ? await caches.open(prior[prior.length - 1])
        : null;
      await Promise.all(
        Array.from({ length: 6 }, async () => {
          while (queue.length) {
            const url = queue.pop();
            const reused =
              existing &&
              url.startsWith(root + "assets/") &&
              (await existing.match(url, { ignoreVary: true }));
            const res =
              reused ||
              (await fetch(url, { credentials: "omit", cache: "no-cache" }));
            if (
              !res.ok ||
              res.redirected ||
              (url !== index &&
                res.headers.get("Content-Type")?.includes("text/html"))
            )
              throw Error("asset unavailable");
            await cache.put(url, res);
          }
        }),
      );
      await self.skipWaiting();
    })(),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      await self.clients.claim();
      for (const name of await caches.keys())
        if (name.startsWith("atlas-static-") && name !== cacheName)
          await caches.delete(name);
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (
    req.mode === "navigate" &&
    [root, index].includes(u.origin + u.pathname)
  ) {
    e.respondWith(
      fetch(req).catch(async () => {
        const html = await (
          await caches.open(cacheName)
        ).match(index, { ignoreVary: true });
        if (!html) throw Error("offline unavailable");
        return new Response(
          (await html.text()).replace("<html ", "<html data-offline "),
          { headers: { "Content-Type": "text/html;charset=utf-8" } },
        );
      }),
    );
  } else if (assets.has(req.url) && req.url !== index) {
    e.respondWith(
      caches
        .open(cacheName)
        .then(
          async (c) => (await c.match(req, { ignoreVary: true })) || fetch(req),
        ),
    );
  }
});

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
  const r = e.request; if(assets.has(r.url))return;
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
