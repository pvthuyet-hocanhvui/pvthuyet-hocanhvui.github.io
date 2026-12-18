const CACHE = "hoc-anh-vui-v23";
const FILES = [
  "./", "index.html", "manifest.webmanifest", "css/style.css", "css/quest.css", "css/games.css", "css/fun.css", "css/board.css", "css/social.css", "css/extra.css",
  "js/data-grade1.js", "js/data-grade2.js", "js/data-grade3.js", "js/data-grade4.js", "js/data-grade5.js", "js/data-adult.js", "js/data-extra.js", "js/data-it1.js", "js/data-it2.js",
  "js/math-util.js", "js/math-g1.js", "js/math-g2.js", "js/math-g3.js", "js/math-g4.js", "js/math-g5.js", "js/math-hints.js", "js/math-tips-g1.js", "js/math-tips-g2.js", "js/math-tips-g3.js", "js/math-tips-g3b.js", "js/math-tips-g3c.js", "js/math-tips-g4a.js", "js/math-tips-g4b.js", "js/math-tips-g4c.js", "js/math-tips-g4d.js", "js/math-tips-g5.js",
  "js/vi-g1.js", "js/vi-g2.js", "js/vi-g3.js", "js/vi-g4.js", "js/vi-g5.js",
  "js/qb-tnxh-g1.js", "js/qb-tnxh-g2.js", "js/qb-tnxh-g3.js", "js/qb-kh-g4.js", "js/qb-kh-g5.js",
  "js/qb-lsdl-g4.js", "js/qb-lsdl-g5.js", "js/qb-tin-g3.js", "js/qb-tin-g4.js", "js/qb-tin-g5.js",
  "js/ext-util.js", "js/ext-vi-g1.js", "js/ext-vi-g2.js", "js/ext-vi-g2b.js", "js/ext-vi-g2c.js", "js/ext-vi-g2d.js", "js/ext-vi-g3.js", "js/ext-vi-g4.js", "js/ext-vi-g5.js",
  "js/ext-tnxh-g1.js", "js/ext-tnxh-g2.js", "js/ext-tnxh-g3.js", "js/ext-kh-g4.js", "js/ext-kh-g5.js", "js/ext-kh-g5b.js", "js/ext-kh-g5c.js",
  "js/ext-lsdl-g4.js", "js/ext-lsdl-g4b.js", "js/ext-lsdl-g4c.js", "js/ext-lsdl-g5.js", "js/ext-lsdl-g5b.js", "js/ext-lsdl-g5c.js",
  "js/ext-tin-g3.js", "js/ext-tin-g3b.js", "js/ext-tin-g4.js", "js/ext-tin-g4b.js", "js/ext-tin-g5.js", "js/folk-data.js", "js/vi-story.js",
  "js/util.js", "js/practice.js", "js/study.js", "js/quest.js", "js/games.js", "js/fun.js", "js/chess-engine.js", "js/chess-ui.js", "js/blocks.js", "js/robot.js", "js/sentence.js", "js/smart.js", "js/folk.js", "js/social.js", "js/guide.js", "js/homework-parse.js", "js/homework.js", "js/app.js",
  "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"
];

self.addEventListener("install", (e) => {
  // cache: "reload" để lấy bản mới nhất từ máy chủ; một tệp lỗi không làm hỏng cả lần cài đặt
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.all(FILES.map((f) => c.add(new Request(f, { cache: "reload" })).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

// Chỉ xoá các bản lưu cũ của chính ứng dụng này (origin github.io có thể còn chứa dự án khác)
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith("hoc-anh-vui-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// Chỉ xử lý các tệp của ứng dụng; trang của dự án khác trên cùng origin đi thẳng ra mạng
const OWN = /^\/(?:$|index\.html$|manifest\.webmanifest$|sw\.js$|(?:js|css|icons|vendor)\/)/;

// Dùng ngay bản đã lưu cho nhanh, đồng thời cập nhật ngầm cho lần mở sau
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin || !OWN.test(url.pathname)) return;
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const cached = await cache.match(e.request, { ignoreSearch: true });
    const update = fetch(e.request).then((res) => {
      if (res.ok) cache.put(e.request, res.clone());
      return res;
    }).catch(() => cached || cache.match("index.html"));
    return cached || update;
  }));
});
