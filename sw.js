/* 語擊高塔：離線快取（只在一般網址打開時生效） */
const CACHE = "lingo-spire-v12c";
const FILES = ["./", "index.html", "manifest.webmanifest", "data.js", "data4.js", "data5.js", "data6.js", "data7.js", "data8.js", "data9.js", "scenes.js", "art.js", "skin.js", "game.js", "img/battle-hall-near.webp", "img/battle-hall.jpg", "img/boss-deadline-king.webp", "img/foe-boss.webp", "img/foe-clock.webp", "img/foe-golem.webp", "img/foe-hero.webp", "img/foe-inbox.webp", "img/foe-jam.webp", "img/foe-phone.webp", "img/foe-projector.webp", "img/foe-shredder.webp", "img/foe-stamp.webp", "img/foe-sticky.webp", "img/foe-wraith.webp", "img/hall.jpg", "img/title-clocktower.jpg", "img/title.jpg", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache:"reload"})))).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
/* 先上網拿最新版，沒網路時才用快取，這樣更新後不會卡在舊版本 */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url), same = url.origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com/.test(url.host);
  if (!same && !font) return;
  e.respondWith(fetch(same ? new Request(e.request.url, {cache:"no-cache", credentials:"same-origin"}) : e.request).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
    return res;
  }).catch(() => caches.match(e.request, {ignoreSearch:true}).then(hit => hit || (e.request.mode === "navigate" ? caches.match("index.html") : undefined))));
});
