const CACHE='materials-gate-v1',root=self.registration.scope
const page=new URL('practice.html',root).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE)
 const r=await fetch(page+'?offline=1',{cache:'no-store'})
 if(!r.ok||!(await r.clone().text()).includes('id="offline"'))throw Error('Missing activation page')
 await c.put(page,r);await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.mode!=='navigate'||!req.url.startsWith(root))return
 const path=req.url.slice(root.length).split('?')[0]
 if(!/^(?:(?:practice|unit|index|engineering|engineering-progress|knowledge|progress)\.html)?$/.test(path))return
 e.respondWith((async()=>{
  const signal=new AbortController(),timer=setTimeout(()=>signal.abort(),5500)
  try{
   const r=await fetch(req,{signal:signal.signal})
   if(r.ok)return r
   return await caches.match(page,{cacheName:CACHE})||r
  }catch(err){
   const cached=await caches.match(page,{cacheName:CACHE})
   if(cached)return cached
   throw err
  }finally{clearTimeout(timer)}
 })())
})
