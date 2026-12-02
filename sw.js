/* Offline layer. Bump SHELL_VERSION when app code changes. Content and media refresh via "Reload content". */
const SHELL_VERSION = "shell-v30";
const MEDIA = "guide-media";
const TILES = "guide-tiles";
const MAX_TILES = 2500;

const SHELL = [
  "./", "index.html", "styles.css", "app.js", "manifest.webmanifest",
  "content/stops.json",
  "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css",
  "vendor/leaflet/images/marker-icon.png", "vendor/leaflet/images/marker-shadow.png",
  "fonts/atkinson-hyperlegible-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-latin-700-normal.woff2",
  "icons/icon-192.png", "icons/icon-512.png"
];

// Download every image listed in stops.json, plus the audio of one language (missing audio is skipped silently)
async function cacheMedia(fresh, lang, onProgress) {
  const cache = await caches.open(MEDIA);
  const res = await fetch("content/stops.json", { cache: "no-cache" });
  const data = await res.clone().json();
  await (await caches.open(SHELL_VERSION)).put("content/stops.json", res);
  const urls = [];
  for (const s of data.stops) {
    (s.images || []).forEach(u => urls.push(typeof u === "string" ? u : u.src));
    if (lang) {
      urls.push(`audio/${lang}/${s.id}.mp3`);
      if (s.more) urls.push(`audio/${lang}/${s.id}-more.mp3`);
    }
  }
  let done = 0;
  const tick = () => { done++; if (onProgress && (done % 5 === 0 || done === urls.length)) onProgress(done, urls.length); };
  if (onProgress) onProgress(0, urls.length);
  await Promise.all(urls.map(async u => {
    try {
      if (!fresh && await cache.match(u)) return;
      const r = await fetch(u, { cache: "no-cache" });
      if (r.ok) await cache.put(u, r); else if (fresh) await cache.delete(u);
    } catch { /* offline or missing: keep whatever is cached */ }
    tick();
  }));
}

async function notify(msg) {
  (await self.clients.matchAll()).forEach(c => c.postMessage(msg));
}

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    // cache: "reload" bypasses the browser's HTTP cache, so a new version never stores old files
    await (await caches.open(SHELL_VERSION)).addAll(SHELL.map(u => new Request(u, { cache: "reload" })));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keep = [SHELL_VERSION, MEDIA, TILES];
    await Promise.all((await caches.keys()).filter(k => !keep.includes(k)).map(k => caches.delete(k)));
    await self.clients.claim();
    cacheMedia(true, null).then(() => notify("media-cached")).catch(() => {});
  })());
});

self.addEventListener("message", e => {
  const m = typeof e.data === "string" ? { type: e.data } : (e.data || {});
  if (m.type === "refresh") {
    e.waitUntil(cacheMedia(true, m.lang, (done, total) => notify({ type: "progress", done, total }))
      .then(() => notify("content-updated")).catch(() => notify("refresh-failed")));
  }
  if (m.type === "cache-lang" && m.lang) {
    e.waitUntil(cacheMedia(false, m.lang).then(() => notify("media-cached")).catch(() => {}));
  }
});

async function rangeResponse(req, res) {
  const range = req.headers.get("range");
  if (!range) return res;
  const buf = await res.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  if (!m) return new Response(buf, { status: 200, headers: res.headers });
  const size = buf.byteLength;
  let start = m[1] === "" ? size - Number(m[2]) : Number(m[1]);
  let end = m[1] !== "" && m[2] !== "" ? Number(m[2]) : size - 1;
  start = Math.max(0, start); end = Math.min(size - 1, end);
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": res.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes"
    }
  });
}

async function trimTiles() {
  const c = await caches.open(TILES);
  const keys = await c.keys();
  for (let i = 0; i < keys.length - MAX_TILES; i++) await c.delete(keys[i]);
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  // Map tiles: only tiles you have actually viewed are kept (no bulk download)
  if (url.hostname.endsWith("tile.openstreetmap.org")) {
    e.respondWith((async () => {
      const c = await caches.open(TILES);
      const hit = await c.match(req);
      if (hit) return hit;
      try {
        const r = await fetch(req);
        if (r.ok || r.type === "opaque") { c.put(req, r.clone()); trimTiles(); }
        return r;
      } catch { return new Response("", { status: 504 }); }
    })());
    return;
  }
  if (url.origin !== self.location.origin) return;

  const path = url.pathname.replace(self.registration.scope.replace(self.location.origin, ""), "");

  // Audio and images: cache first. Safari asks for audio in byte ranges, so answer those with 206.
  if (/^(audio|images)\//.test(path)) {
    e.respondWith((async () => {
      const c = await caches.open(MEDIA);
      const hit = await c.match(path) || await c.match(req, { ignoreSearch: true });
      if (hit) return rangeResponse(req, hit);
      const r = await fetch(req);
      if (r.ok && r.status === 200) c.put(path, r.clone());
      return r;
    })());
    return;
  }

  // Content: network first, so edits show up; cache when offline
  if (path === "content/stops.json") {
    e.respondWith((async () => {
      const c = await caches.open(SHELL_VERSION);
      try { const r = await fetch(req, { cache: "no-cache" }); if (r.ok) c.put("content/stops.json", r.clone()); return r; }
      catch { return (await c.match("content/stops.json")) || Response.error(); }
    })());
    return;
  }

  // App shell: cache first
  e.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true }) || (path === "" ? await caches.match("index.html") : null);
    return hit || fetch(req);
  })());
});
