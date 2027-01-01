// The publishing step supplies a release ID and the versioned static URLs.
const release = 'local';
const core = [];
const scope = self.registration.scope;
const prefix = 'tina-static:' + scope;
const cacheName = prefix + release;
const absolute = path => new URL(path, scope).href;
const shell = core.map(absolute);
const root = absolute('./');

self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const key of await caches.keys()) {
    if ((key.startsWith(prefix) && key !== cacheName) ||
        key.startsWith('tina-images-' + scope + '-')) await caches.delete(key);
  }
  await self.clients.claim();
})()));

async function save(key, response) {
  if (response.status !== 200 || response.redirected) return;
  const cache = await caches.open(cacheName);
  await cache.put(key, response);
}

async function match(key) {
  return caches.match(key, {cacheName}).catch(() => undefined);
}

// Populate only first-screen files after load. Reuse the browser HTTP cache.
self.addEventListener('message', event => {
  if (event.data?.type !== 'warm') return;
  const urls = [...shell];
  const hero = event.data.hero;
  if (hero?.startsWith(scope) && /\/68-(480|1060)\.webp(\?v=[a-f0-9]{16})?$/.test(hero)) urls.push(hero);
  event.waitUntil(Promise.allSettled([...urls, root].map(async url => {
    if (!await match(url)) await save(url, await fetch(url, {cache:'force-cache'}));
  })));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope) || request.headers.has('range')) return;
  const relative = request.url.slice(scope.length);
  const page = request.mode === 'navigate' && /^(index\.html)?(\?|$)/.test(relative);
  if (!page && !shell.includes(request.url) &&
      !/^assets\/[\w.-]+\.(webp|jpg|svg)(\?v=[a-f0-9]{16})?$/.test(relative)) return;

  // Return the network stream immediately, keeping the worker alive for writes.
  let write;
  const result = (async () => {
    if (!page) {
      const hit = await match(request);
      if (hit) return hit;
    }
    try {
      const response = await fetch(request, page ? {cache:'no-cache'} : {});
      write = save(page ? root : request, response.clone()).catch(() => {});
      return response;
    } catch (error) {
      const fallback = page && await match(root);
      if (fallback) return fallback;
      throw error;
    }
  })();
  event.respondWith(result);
  event.waitUntil(result.then(() => write, () => {}));
});
