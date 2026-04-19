const CACHE = 'v1';
const FILES = ['./', './index.html', './manifest.json', './left_image.jpg', './right_image.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
