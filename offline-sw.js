const cache='materials-open-v1',root=self.registration.scope,main=root+'practice.html'
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await caches.delete('materials-gate-v1')
 await self.clients.claim()
 try{await refresh()}catch{}
})()))
async function refresh(){
 const r=await fetch(main+'?open=1',{cache:'no-store'})
 if(!r.ok||!(await r.clone().text()).includes('const bank='))throw Error()
 await (await caches.open(cache)).put(main,r.clone())
 return r
}
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.mode!=='navigate'||!r.url.startsWith(root)||!/^(?:(?:practice|unit|index|engineering|engineering-progress|knowledge|progress)\.html)?$/.test(r.url.slice(root.length).split('?')[0]))return
 const next=refresh()
 e.waitUntil(next.catch(()=>{}))
 e.respondWith((async()=>await caches.match(main,{cacheName:cache})||await next)())
})
