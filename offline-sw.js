const name='materials-pages-v3',root=self.registration.scope,main=root+'practice.html'
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const r=await fetch(main+'?pages=3')
 if(!r.ok||!(await r.clone().text()).includes('id="startup"'))throw Error('page not ready')
 await (await caches.open(name)).put(main,r)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 await Promise.all(['materials-gate-v1','materials-open-v1'].map(n=>caches.delete(n)))
})()))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(root))return
 const path=r.url.slice(root.length).split('?')[0]
 if(r.mode==='navigate'&&/^(?:(?:practice|unit|index|engineering|engineering-progress|knowledge|progress)\.html)?$/.test(path)){
  e.respondWith(caches.match(main,{cacheName:name}).then(v=>v||fetch(r)));return
 }
 if(!/^(?:pages\/\d+\.webp|app-v3\.js)$/.test(path))return
 e.respondWith((async()=>{
 const c=await caches.open(name),hit=await c.match(r)
 if(hit)return hit
 const v=await fetch(r)
 if(v.ok)await c.put(r,v.clone()).catch(()=>{})
 return v
 })())
})
