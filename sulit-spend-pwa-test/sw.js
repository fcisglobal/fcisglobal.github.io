// Sulit Spend PWA TEST service worker — offline app shell cache. Separate test copy; master/live untouched.
const CACHE='sulit-spend-pwa-test-hosted-v1';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/icon-144.svg','./icons/icon-192.svg','./icons/icon-512.svg','./icons/maskable-192.svg','./icons/maskable-512.svg','./icons/apple-touch-icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));return res;}).catch(()=>hit||caches.match('./index.html'));
    return hit||net;
  }));
});
