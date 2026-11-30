self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open('aquazeno-static-v1').then(function(cache) {
      return cache.addAll([
        '/',
        '/index_aquazeno_connected.html',
        '/offline.html',
        // Add more assets if needed
      ]);
    })
  );
  self.skipWaiting();
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    fetch(event.request).catch(function() {
      // If offline, show offline page for navigation requests
      if (event.request.mode === 'navigate') {
        return caches.match('/offline.html');
      }
      return caches.match(event.request);
    })
  );
});
