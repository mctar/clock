/* Time by numbers: keeps the clock loading when the network is gone.
   Network first, so a new version arrives whenever there is one; the saved copy otherwise.
   Only used when the clock is served over https. It does nothing when the file is opened directly. */
var CACHE = 'time-by-numbers-1';

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(['./', './index.html'].map(function (u) { return c.add(u).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function fromCache(req) {
  var opt = { ignoreSearch: true };
  return caches.match(req, opt)
    .then(function (m) { return m || caches.match('./', opt); })
    .then(function (m) { return m || caches.match('./index.html', opt); });
}

self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;
  e.respondWith(new Promise(function (resolve) {
    var settled = false;
    function useCache(orElse) {
      if (settled) return;
      settled = true;
      fromCache(req).then(function (m) { resolve(m || orElse || Response.error()); }, function () { resolve(orElse || Response.error()); });
    }
    var slow = setTimeout(function () { useCache(null); }, 6000);   // a hanging network must not hold the clock up
    fetch(req).then(function (res) {
      clearTimeout(slow);
      if (res && res.ok && res.type === 'basic') {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { return c.put(url.origin + url.pathname, copy); }).catch(function () {});
        if (!settled) { settled = true; resolve(res); }
      } else {
        useCache(res);   // a server error page never replaces the clock
      }
    }, function () { clearTimeout(slow); useCache(null); });
  }));
});
