// Garde le livre sur la tablette pour qu'il s'ouvre même sans Internet (les vidéos, elles, ont besoin d'Internet)
const C="livre-v29";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.json","icon-192.png","page-flip.browser.js","dessins.json","videos.csv","fiches.csv","defis.csv"])));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(u.origin!==location.origin)return;// cache:"no-cache" : on redemande toujours au serveur s'il y a du nouveau (sinon le navigateur garde l'ancienne version 10 minutes)
  e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
