const CACHE = "keuangan-v1";

// saat dipasang: simpan halaman utama dan langsung aktif
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(["./"]))
      .then(() => self.skipWaiting()),
  );
});

// saat aktif: hapus cache versi lama
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((nama) =>
        Promise.all(
          nama.filter((n) => n !== CACHE).map((n) => caches.delete(n)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// network-first: online = ambil terbaru (dan simpan salinannya), offline = pakai salinan
self.addEventListener("fetch", (e) => {
  const req = e.request;

  if (
    req.method !== "GET" ||
    new URL(req.url).origin !== self.location.origin
  ) {
    return;
  }

  e.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok && res.type === "basic") {
          const salinan = res.clone();
          caches.open(CACHE).then((c) => c.put(req, salinan));
        }
        return res;
      })
      .catch(async () => {
        const hit = await caches.match(req);
        if (hit) return hit;
        if (req.mode === "navigate") return caches.match("./");
        return Response.error();
      }),
  );
});
