/* 오프라인 캐시: 앱 파일을 저장해 두고, 네트워크가 되면 새 버전으로 갱신 (stale-while-revalidate) */
var CACHE = 'opic-study-v11';
var FILES = [
  './', './index.html', './manifest.webmanifest', './css/styles.css',
  './js/opic-data.js', './js/opic-killer-data.js', './js/speech-engine.js',
  './js/views-guide.js', './js/views-practice.js', './js/views-killer.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // 구글 폰트 등 외부 요청은 그대로
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(e.request).then(function (res) {
        if (res && res.ok) c.put(e.request, res.clone());
        return res;
      }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});
