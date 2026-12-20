/* PakGharTV service worker: network-first so content is always fresh; enables "Install app". */
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).catch(()=>caches.match(r).then(m=>m||new Response('<h2 style="font-family:sans-serif;color:#eee;background:#0f1016;padding:40px">You\'re offline</h2>',{headers:{'Content-Type':'text/html'}}))));
});
