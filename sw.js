(function () {
  'use strict';

  const CACHE_NAME = 'portal-ti1a-v3.3.10-smooth-nav';
  const PRECACHE_URLS = [
    './',
    './index.html',
    './privacy.html',
    './manifest.json',
    './assets/app.css',
    './assets/theme-init.js',
    './assets/security.js',
    './assets/storage.js',
    './assets/sync.js',
    './assets/cloud-config.js',
    './assets/supabase-sync.js',
    './assets/labs/lab-registry.js',
    './assets/labs/lab-pti.js',
    './assets/labs/lab-k3.js',
    './assets/labs/lab-so.js',
    './assets/labs/lab-algopro.js',
    './assets/labs/lab-arkom.js',
    './assets/labs/lab-matdis.js',
    './assets/labs/lab-dgm.js',
    './assets/labs/lab-bindo.js',
    './assets/erd-lab.js',
    './assets/app.js',
    './assets/icon.svg',
    './assets/icon-192.png',
    './assets/icon-512.png',
    './data/courses.js',
    './data/sources.js',
    './data/pti.js',
    './data/k3.js',
    './data/sbd.js',
    './data/algopro.js',
    './data/so.js',
    './data/arkom.js',
    './data/matdis.js',
    './data/desain.js',
    './data/bindo.js'
  ];

  async function sanitizeForCache(res) {
    if (!res || !res.redirected) return res;
    const buf = await res.arrayBuffer();
    return new Response(buf, {
      status: res.status,
      statusText: res.statusText,
      headers: res.headers
    });
  }

  async function installCompleteCache() {
    const isNew = !(await caches.keys()).includes(CACHE_NAME);
    const cache = await caches.open(CACHE_NAME);
    try {
      // Consume bodies immediately. Unread no-store streams can occupy every HTTP connection.
      const batchSize = 4;
      for (let i = 0; i < PRECACHE_URLS.length; i += batchSize) {
        const batch = PRECACHE_URLS.slice(i, i + batchSize);
        const results = await Promise.allSettled(batch.map(async url => {
          const res = await fetch(new Request(url, { cache: 'reload' }));
          if (!isCacheableResponse(res, url)) throw new Error('Precache gagal: ' + url);
          await cache.put(url, await sanitizeForCache(res));
        }));
        // Finish all writes in this batch before removing an incomplete cache.
        const failure = results.find(result => result.status === 'rejected');
        if (failure) throw failure.reason;
      }
    } catch (error) {
      if (isNew) await caches.delete(CACHE_NAME);
      throw error;
    }
    // Existing pages keep their own complete asset set until they close.
    if (!self.registration?.active) await self.skipWaiting();
  }

  self.addEventListener('install', event => event.waitUntil(installCompleteCache()));

  self.addEventListener('message', event => {
    if (event.data && event.data.type === 'SKIP_WAITING') {
      self.skipWaiting();
    }
  });

  self.addEventListener('activate', event => {
    event.waitUntil(
      caches.keys()
        .then(keys => Promise.all(
          keys.filter(k => k.startsWith('portal-ti1a-') && k !== CACHE_NAME).map(k => caches.delete(k))
        ))
        .then(() => self.clients.claim())
    );
  });

  function isDocument(path) {
    return path.endsWith('/') || path.endsWith('.html') || path.endsWith('/privacy');
  }

  function isCacheableResponse(res, path) {
    // Redirects rebuilt by sanitizeForCache have the synthetic "default" type.
    if (!res?.ok || !['basic', 'default'].includes(res.type) || res.status === 204 || res.status === 206) return false;
    const type = res.headers?.get('content-type') || '';
    if (type && isDocument(path)) return /^text\/html\b/i.test(type);
    if (type && path.endsWith('.js')) return /^(text|application)\/(javascript|ecmascript)\b/i.test(type);
    if (type && path.endsWith('.css')) return /^text\/css\b/i.test(type);
    return !/^text\/html\b/i.test(type);
  }

  function lookup(key) {
    return caches.match(key, { cacheName: CACHE_NAME }).catch(() => undefined);
  }

  async function update(request, path) {
    const res = await fetch(request);
    if (!isCacheableResponse(res, path)) throw new Error('Respons aset tidak valid');
    try {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, await sanitizeForCache(res.clone()));
    } catch {
      // A quota error should not hide the valid network response.
    }
    return res;
  }

  async function fallback(request, path) {
    const hit = await lookup(request);
    if (hit && isCacheableResponse(hit, path)) return hit;
    if (request.mode === 'navigate' && /\/privacy(?:\.html)?$/.test(path)) {
      const privacy = await lookup('./privacy.html');
      if (privacy) return privacy;
    } else if (request.mode === 'navigate' && isDocument(path)) {
      const shell = await lookup('./') || await lookup('./index.html');
      if (shell) return shell;
    }
    return new Response('Aset tidak tersedia', {
      status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }

  self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;
    if (req.headers && req.headers.has('authorization')) return;

    let url;
    try {
      url = new URL(req.url);
    } catch {
      return;
    }
    if (url.origin !== self.location.origin) return;
    if (url.searchParams.has('code') || url.searchParams.has('error')) return;

    const path = url.pathname;
    // Restrict storage to the versioned static manifest. Never overwrite a live
    // release in the background while a replacement is still being installed.
    const scope = new URL(self.registration.scope).pathname;
    const relative = url.pathname.slice(scope.length);
    const key = relative === 'privacy' ? './privacy.html' : './' + relative;
    if (!path.startsWith(scope) || !PRECACHE_URLS.includes(key)) return;
    event.respondWith(lookup(key).then(hit => {
      if (isCacheableResponse(hit, path)) return hit;
      return update(req, path).catch(() => fallback(req, path));
    }));
  });
})();
