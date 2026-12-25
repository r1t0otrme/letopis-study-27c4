const prefix='letopis:'+self.registration.scope+':',name=prefix+'24cbbcd3933d0d';
const assets=['./','index.html','app.webmanifest','180.png','192.png','512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(assets.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
const old=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==name);
await Promise.all(old.map(k=>caches.delete(k)));await self.clients.claim();
if(old.length)for(const c of await self.clients.matchAll({type:'window'})){
 if(c.url.startsWith(self.registration.scope)&&new URL(c.url).hash.length===65)await c.navigate(c.url).catch(()=>{});
}
})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(caches.open(name).then(async c=>{let hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;
try{return await fetch(e.request)}catch(err){if(e.request.mode==='navigate')return c.match('./');throw err}}))});