const CACHE='609-okinawa-v4-2';
const ASSETS=['./','./index.html','./v4.css','./manifest.json','./icon-192.png','./icon-512.png','./img/group.jpg','./img/shuri.jpg','./img/day3-shureimon-clean.webp','./img/kouri.jpg','./img/aqua.jpg','./img/hero.jpg','./img/hero2.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('609-okinawa-v4-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!r.url.startsWith(self.registration.scope))return;if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match('./index.html')));return;}if(ASSETS.some(p=>new URL(p,self.registration.scope).href===u.href))e.respondWith(fetch(r).catch(()=>caches.match(r)));});
