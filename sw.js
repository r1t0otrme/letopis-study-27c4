const prefix='letopis:'+self.registration.scope+':',name=prefix+'11225fc2d8ea41';
const assets=['./','index.html','app.webmanifest','180.png','192.png','512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(caches.open(name).then(async c=>{let hit=await c.match(e.request,{ignoreSearch:true});if(hit)return hit;
try{return await fetch(e.request)}catch(err){if(e.request.mode==='navigate')return c.match('./');throw err}}))});