// Made by Tools/web_app.py.
const PREFIX = 'game:' + self.registration.scope + ':';
const KEEP = PREFIX + '7371097829331623';
const FILES = ["./", "app.webmanifest", "icon.png", "editor.html"];
self.addEventListener('install', (event) => event.waitUntil(
  caches.open(KEEP).then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
    .then(() => self.skipWaiting())));
self.addEventListener('activate', (event) => event.waitUntil(
  caches.keys().then((names) => Promise.all(names.filter((name) => name.startsWith(PREFIX) && name !== KEEP).map((name) => caches.delete(name))))));
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.open(KEEP).then((cache) => cache.match(event.request, { ignoreSearch: true })).then((kept) => kept || fetch(event.request)));
});
