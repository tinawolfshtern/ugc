const prefix='tina-images-'+self.registration.scope+'-';
const cacheName=prefix+'2';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope+'assets/')||!(req.url.endsWith('.webp')||req.url.endsWith('.jpg')))return;
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName).catch(()=>null);
 const hit=await cache?.match(req);
 if(hit)return hit;
 const response=await fetch(req);
 if(cache&&response.ok){
 try{
 await cache.put(req,response.clone());
 const keys=await cache.keys();
 await Promise.all(keys.slice(0,Math.max(0,keys.length-60)).map(key=>cache.delete(key)));
 }catch{}
 }
 return response;
 })());
});
