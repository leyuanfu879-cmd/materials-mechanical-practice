const scope=self.registration.scope
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all(['materials-gate-v1','materials-open-v1','materials-pages-v3'].map(key=>caches.delete(key)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.mode!=='navigate'||!r.url.startsWith(scope))return
 const path=r.url.slice(scope.length).split('?')[0]
 if(!/^(?:(?:practice|unit|index|engineering|engineering-progress|knowledge|progress)\.html)?$/.test(path))return
 event.respondWith(fetch(r,{cache:'no-store'}))
})
