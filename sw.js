const CACHE = "hoc-anh-vui-v16";
const FILES = [
  "./", "index.html", "manifest.webmanifest", "css/style.css", "css/quest.css", "css/games.css", "css/fun.css", "css/board.css", "css/social.css", "css/extra.css",
  "js/data-grade1.js", "js/data-grade2.js", "js/data-grade3.js", "js/data-grade4.js", "js/data-grade5.js", "js/data-adult.js", "js/data-extra.js",
  "js/math-util.js", "js/math-g1.js", "js/math-g2.js", "js/math-g3.js", "js/math-g4.js", "js/math-g5.js", "js/math-hints.js",
  "js/vi-g1.js", "js/vi-g2.js", "js/vi-g3.js", "js/vi-g4.js", "js/vi-g5.js",
  "js/qb-tnxh-g1.js", "js/qb-tnxh-g2.js", "js/qb-tnxh-g3.js", "js/qb-kh-g4.js", "js/qb-kh-g5.js",
  "js/qb-lsdl-g4.js", "js/qb-lsdl-g5.js", "js/qb-tin-g3.js", "js/qb-tin-g4.js", "js/qb-tin-g5.js",
  "js/util.js", "js/practice.js", "js/study.js", "js/quest.js", "js/games.js", "js/fun.js", "js/chess-engine.js", "js/chess-ui.js", "js/blocks.js", "js/robot.js", "js/sentence.js", "js/social.js", "js/app.js",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"
];

self.addEventListener("install", (e) => {
  // cache: "reload" để lấy bản mới nhất từ máy chủ, bỏ qua bộ nhớ đệm HTTP
  e.waitUntil(caches.open(CACHE)
    .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// Dùng ngay bản đã lưu cho nhanh, đồng thời cập nhật ngầm cho lần mở sau
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const update = fetch(e.request).then((res) => {
      if (res.ok) cache.put(e.request, res.clone());
      return res;
    }).catch(() => cached || cache.match("index.html"));
    return cached || update;
  }));
});
