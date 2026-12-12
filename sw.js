// Service Worker — حزمة PWA محلية (مسودة، لم تُنشر ولم تُختبر في متصفح)
// المشروع: tank-war-3d | الكاش مُصدَّر: tank-war-3d-pwa-v2-ef9d498b
// الدمج: انسخ ملفات pwa/ إلى جذر المستودع بجوار index.html ثم سجّل sw.js (انظر install.js)
// إصلاح 2026-12-06: توليد أيقونات PNG حقيقية في icons/ (كانت مفقودة ففشل addAll ولم يُثبَّت الـSW) + إضافة icon.svg/install.js للـCORE
const CACHE = 'tank-war-3d-pwa-v10-embeddedmodels';
const PREFIX = 'tank-war-3d-';
function isOwnCache(k) { return k.startsWith(PREFIX) && k !== CACHE; }
const CORE = ["./", "./index.html", "./offline.html", "./manifest.json", "./icon.svg", "./install.js", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./models/tank2.glb", "./models/tank3.glb", "./models/index.js"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) =>
    Promise.all(CORE.map((u) => c.add(u).catch(() => null)))
  ));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter(isOwnCache).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).catch(() => caches.match('./offline.html').then((r) => r || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(req, copy));
      return res;
    }).catch(() => hit))
  );
});


/* update: activate the new SW immediately so fixes reach installed clients */
self.addEventListener("install", function () { self.skipWaiting(); });
