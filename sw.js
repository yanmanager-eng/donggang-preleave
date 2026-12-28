const CACHE_NAME='donggang-preleave-shell-v12';
const APP_SHELL='./';
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);try{await cache.add(APP_SHELL)}catch(e){};await self.skipWaiting()})());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('donggang-preleave-shell-')&&k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim()})());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 if(req.mode==='navigate'){
  event.respondWith((async()=>{try{const fresh=await fetch(req);if(fresh.ok){const cache=await caches.open(CACHE_NAME);cache.put(APP_SHELL,fresh.clone())}return fresh}catch(e){return (await caches.match(APP_SHELL))||Response.error()}})());
 }
});