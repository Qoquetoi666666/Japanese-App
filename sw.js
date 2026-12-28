const CACHE_NAME = "japanese-app-offline-v6";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icon.svg",
  "./data/bunpou_part1.js",
  "./data/bunpou_part2.js",
  "./data/bunpou_part3.js",
  "./data/bunpou_quiz1.js",
  "./data/bunpou_quiz2.js",
  "./data/bunpou_quiz3.js",
  "./data/somatome_kanji_part1.js",
  "./data/somatome_kanji_part2.js",
  "./data/somatome_kanji_part3.js",
  "./data/somatome_kanji_quiz1.js",
  "./data/somatome_kanji_quiz2.js",
  "./data/somatome_kanji_quiz3.js",
  "./data/unit01_part1.js",
  "./data/unit01_part2.js",
  "./data/unit01_quiz1.js",
  "./data/unit01_quiz2.js",
  "./data/unit02a.js",
  "./data/unit02a_quiz.js",
  "./data/unit02b.js",
  "./data/unit02b_quiz.js",
  "./data/unit03.js",
  "./data/unit03_quiz.js",
  "./data/unit04_part1.js",
  "./data/unit04_part2.js",
  "./data/unit04_quiz.js",
  "./data/unit05_part1.js",
  "./data/unit05_part2.js",
  "./data/unit05_quiz.js",
  "./data/unit05_quiz_extra.js",
  "./data/registry.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((res) => {
          if (res && res.status === 200 && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
